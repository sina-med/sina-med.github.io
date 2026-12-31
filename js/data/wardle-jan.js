/* More Clinidle cases (15 December 2026): daily cases to mid-February for both years. Same format as js/data/wardle.js. */
(function (W) {
  W.lists["rdrug"] = []; W.attr["rdrug"] = { cols: ["Class","Acts on","Use"], near: [["Bronchodilator","Anti-inflammatory"]], v: {} };
  W.lists["ctx"] = []; W.attr["ctx"] = { cols: ["Class","Main effect","Route"], near: [["Diuretic","Vasodilator"],["Rate control","Rhythm control"]], v: {} };
  W.lists["lesion"] = []; W.attr["lesion"] = { cols: ["Where","Side of signs","Kind"], near: [["Brainstem","Cranial nerve"],["Spinal cord","Peripheral nerve"]], v: {} };
  W.lists["para"] = []; W.attr["para"] = { cols: ["Kind","Lives in","Caught from"], near: [["Protozoan","Fungus"],["Helminth","Protozoan"]], v: {} };
  W.lists["hart"] = []; W.attr["hart"] = { cols: ["Comes from","Where","Bleeds into"], near: [["Maxillary artery","External carotid artery"]], v: {} };
  W.lists["target"] = []; W.attr["target"] = { cols: ["Where","Kind","Blocked by"], near: [["Synapse","Enzyme"]], v: {} };
  W.lists["cn"] = []; W.attr["cn"] = { cols: ["Type","Leaves the skull through","Main job"], near: [["Motor","Mixed"]], v: {} };
  W.lists["tract"] = []; W.attr["tract"] = { cols: ["Carries","Crosses at","Below a one-sided cord lesion, loss is"], near: [["Pain and temperature","Touch and vibration"]], v: {} };
  W.lists["spe"] = []; W.attr["spe"] = { cols: ["Albumin","Gamma","Other"], near: [["Low","Normal"]], v: {} };
  W.lists["virus"] = []; W.attr["virus"] = { cols: ["Genome","Envelope","Spread"], near: [["DNA","RNA"]], v: {} };
  W.lists["necro"] = []; W.attr["necro"] = { cols: ["Architecture","Typical site","Looks like"], near: [["Coagulative","Gangrenous"]], v: {} };
  W.lists["adapt"] = []; W.attr["adapt"] = { cols: ["Cells","Basement membrane","Reversible"], near: [["Hyperplasia","Hypertrophy"],["Dysplasia","Carcinoma in situ"]], v: {} };
  W.lists["abo"] = []; W.attr["abo"] = { cols: ["Antigens on red cells","Antibodies in plasma","Can receive red cells from"], near: [["A","B"]], v: {} };
  W.lists["hyper"] = []; W.attr["hyper"] = { cols: ["Mediated by","Timing","Example"], near: [["Type II","Type III"]], v: {} };
  W.lists["avir"] = []; W.attr["avir"] = { cols: ["Used for","Acts on","Route"], near: [["Herpesviruses","Influenza"]], v: {} };
  W.lists["enz"] = []; W.attr["enz"] = { cols: ["Pathway","Where","If missing"], near: [["Glycolysis","Pentose phosphate"]], v: {} };
  W.lists["cell"] = []; W.attr["cell"] = { cols: ["Tissue","Makes","Shape"], near: [["Stomach","Connective tissue"]], v: {} };
  W.lists["lipo"] = []; W.attr["lipo"] = { cols: ["Main cargo","Made in","Density"], near: [["Lipoproteins"]], v: {} };
  W.lists["origin"] = []; W.attr["origin"] = { cols: ["Germ layer","Forms","Migrates"], near: [["Ectoderm","Endoderm","Mesoderm"]], v: {} };
  W.lists["cond"] = []; W.attr["cond"] = { cols: ["Location","Rate alone","Role"], near: [["Conduction system"]], v: {} };
  W.lists["hernia"] = []; W.attr["hernia"] = { cols: ["Passes through","Relation to inferior epigastric vessels","Typical patient"], near: [["Groin","Umbilicus"]], v: {} };
  W.lists["tvessel"] = []; W.attr["tvessel"] = { cols: ["Arises from","Runs","Clinical point"], near: [["Trunk vessels"]], v: {} };
  W.lists["node"] = []; W.attr["node"] = { cols: ["Drains","Group","Where to feel"], near: [["Lymph nodes"]], v: {} };
  W.lists["impl"] = []; W.attr["impl"] = { cols: ["Where","Normal","Risk"], near: [["Female genital tract","Abdomen"]], v: {} };
  W.lists["law"] = []; W.attr["law"] = { cols: ["Topic","Formula","Example"], near: [["Gases","Circulation","Membranes"]], v: {} };
  W.lists["gutpart"] = []; W.attr["gutpart"] = { cols: ["Region","Artery","Becomes"], near: [["Primitive gut","Small intestine","Large intestine"]], v: {} };
  W.lists["vit"] = []; W.attr["vit"] = { cols: ["Soluble in","Needed for","Deficiency"], near: [["Fat-soluble","Water-soluble"]], v: {} };
  W.lists["hormone"] = []; W.attr["hormone"] = { cols: ["Made in","Type","Main action"], near: [["Hypothalamus and pituitary","Gut","Liver and kidney"]], v: {} };
  W.lists["cerr"] = []; W.attr["cerr"] = { cols: ["When","Result","Linked to maternal age"], near: [["Meiosis","After fertilisation","Structural"]], v: {} };
  W.lists["cload"] = []; W.attr["cload"] = { cols: ["Phase","Raised by","Effect"], near: [["Stroke volume factors"]], v: {} };
  W.lists["visc"] = []; W.attr["visc"] = { cols: ["Effect on viscosity","Example","Formula part"], near: [["Blood"]], v: {} };
  W.lists["valve"] = []; W.attr["valve"] = { cols: ["Murmur timing","Side","Type"], near: [["Systolic","Diastolic"]], v: {} };
  W.lists["path"] = []; W.attr["path"] = { cols: ["Where","Input","Output"], near: [["Metabolic pathways"]], v: {} };
  W.lists["rdrug"].push(["Inhaled SABA",["salbutamol","terbutaline","short-acting beta-2 agonist","SABA","reliever"],"Bronchodilator"]); W.attr["rdrug"].v["Inhaled SABA"] = ["Bronchodilator","β₂ receptor","Relief"]; W.inCourse.y2["Inhaled SABA"] = "pharma-asthma";
  W.lists["rdrug"].push(["LABA",["salmeterol","formoterol","long-acting beta-2 agonist"],"Bronchodilator"]); W.attr["rdrug"].v["LABA"] = ["Bronchodilator","β₂ receptor","Maintenance"]; W.inCourse.y2["LABA"] = "pharma-asthma";
  W.lists["rdrug"].push(["LAMA",["tiotropium","long-acting muscarinic antagonist","long-acting anticholinergic"],"Bronchodilator"]); W.attr["rdrug"].v["LAMA"] = ["Bronchodilator","M3 receptor","Maintenance"]; W.inCourse.y2["LAMA"] = "pharma-asthma";
  W.lists["rdrug"].push(["Inhaled corticosteroid",["ICS","budesonide","beclometasone","fluticasone","inhaled steroid"],"Anti-inflammatory"]); W.attr["rdrug"].v["Inhaled corticosteroid"] = ["Anti-inflammatory","Airway inflammation","Maintenance"]; W.inCourse.y2["Inhaled corticosteroid"] = "pharma-asthma";
  W.lists["rdrug"].push(["Montelukast",["leukotriene receptor antagonist","LTRA","antileukotriene"],"Anti-inflammatory"]); W.attr["rdrug"].v["Montelukast"] = ["Anti-inflammatory","Leukotriene receptor","Add-on"]; W.inCourse.y2["Montelukast"] = "pharma-asthma";
  W.lists["rdrug"].push(["Theophylline",["methylxanthine","aminophylline"],"Bronchodilator"]); W.attr["rdrug"].v["Theophylline"] = ["Bronchodilator","Phosphodiesterase","Add-on"]; W.inCourse.y2["Theophylline"] = "pharma-asthma";
  W.lists["rdrug"].push(["Omalizumab",["anti-IgE","anti-IgE antibody","biologic"],"Anti-inflammatory"]); W.attr["rdrug"].v["Omalizumab"] = ["Biologic","IgE","Severe asthma"]; W.inCourse.y2["Omalizumab"] = "pharma-asthma";
  W.lists["rdrug"].push(["Ipratropium",["short-acting muscarinic antagonist","SAMA","Atrovent"],"Bronchodilator"]); W.attr["rdrug"].v["Ipratropium"] = ["Bronchodilator","M3 receptor","Relief"]; W.inCourse.y2["Ipratropium"] = "pharma-asthma";
  W.lists["ctx"].push(["IV furosemide",["furosemide","loop diuretic","Lasix"],"Diuretic"]); W.attr["ctx"].v["IV furosemide"] = ["Diuretic","Removes fluid","IV"]; W.inCourse.y2["IV furosemide"] = "semio-cv-lhf";
  W.lists["ctx"].push(["IV nitrates",["nitroglycerin infusion","isosorbide dinitrate","nitrate infusion","glyceryl trinitrate"],"Vasodilator"]); W.attr["ctx"].v["IV nitrates"] = ["Vasodilator","Lowers preload","IV"];
  W.lists["ctx"].push(["ACE inhibitor",["ramipril","enalapril","captopril","ACEi"],"Vasodilator"]); W.attr["ctx"].v["ACE inhibitor"] = ["Vasodilator","Blocks angiotensin II","Oral"];
  W.lists["ctx"].push(["Digoxin",["digitalis","cardiac glycoside"],"Rate control"]); W.attr["ctx"].v["Digoxin"] = ["Rate control","Slows AV node","Oral or IV"];
  W.lists["ctx"].push(["Amiodarone",["class III antiarrhythmic"],"Rhythm control"]); W.attr["ctx"].v["Amiodarone"] = ["Rhythm control","Prolongs repolarisation","Oral or IV"];
  W.lists["ctx"].push(["Oral anticoagulant",["warfarin","apixaban","rivaroxaban","DOAC","vitamin K antagonist"],"Anticoagulant"]); W.attr["ctx"].v["Oral anticoagulant"] = ["Anticoagulant","Prevents clots","Oral"];
  W.lists["ctx"].push(["Permanent pacemaker",["pacemaker","pacing","PPM"],"Device"]); W.attr["ctx"].v["Permanent pacemaker"] = ["Device","Paces the ventricle","Implanted"];
  W.lists["ctx"].push(["IV atropine",["atropine"],"Rate control"]); W.attr["ctx"].v["IV atropine"] = ["Anticholinergic","Speeds the SA and AV nodes","IV"];
  W.lists["ctx"].push(["Statin",["atorvastatin","rosuvastatin","simvastatin","HMG-CoA reductase inhibitor"],"Lipid lowering"]); W.attr["ctx"].v["Statin"] = ["Lipid lowering","Lowers LDL","Oral"];
  W.lists["ctx"].push(["Thrombolysis",["alteplase","tenecteplase","fibrinolysis","clot-busting drug"],"Thrombolytic"]); W.attr["ctx"].v["Thrombolysis"] = ["Thrombolytic","Dissolves clot","IV"];
  W.lists["lesion"].push(["Horner syndrome",["Bernard-Horner syndrome","oculosympathetic palsy","sympathetic chain lesion"],"Autonomic"]); W.attr["lesion"].v["Horner syndrome"] = ["Sympathetic pathway","Same side","Autonomic"]; W.inCourse.y2["Horner syndrome"] = "semio-resp-exam";
  W.lists["lesion"].push(["Oculomotor nerve palsy",["third nerve palsy","CN III palsy","III palsy"],"Cranial nerve"]); W.attr["lesion"].v["Oculomotor nerve palsy"] = ["Cranial nerve","Same side","Motor and parasympathetic"]; W.inCourse.y2["Oculomotor nerve palsy"] = "anat3-eye-innervation";
  W.lists["lesion"].push(["Trochlear nerve palsy",["fourth nerve palsy","CN IV palsy"],"Cranial nerve"]); W.attr["lesion"].v["Trochlear nerve palsy"] = ["Cranial nerve","Opposite nucleus","Motor"]; W.inCourse.y2["Trochlear nerve palsy"] = "anat3-eye-innervation";
  W.lists["lesion"].push(["Abducens nerve palsy",["sixth nerve palsy","CN VI palsy","VI palsy"],"Cranial nerve"]); W.attr["lesion"].v["Abducens nerve palsy"] = ["Cranial nerve","Same side","Motor"]; W.inCourse.y2["Abducens nerve palsy"] = "anat3-eye-innervation";
  W.lists["lesion"].push(["Peripheral facial palsy",["Bell palsy","lower motor neurone facial palsy","LMN facial palsy","facial nerve palsy"],"Cranial nerve"]); W.attr["lesion"].v["Peripheral facial palsy"] = ["Cranial nerve","Same side","Whole half face"];
  W.lists["lesion"].push(["Central facial palsy",["upper motor neurone facial palsy","UMN facial palsy","supranuclear facial palsy"],"Brain"]); W.attr["lesion"].v["Central facial palsy"] = ["Brain","Opposite side","Lower face only"];
  W.lists["lesion"].push(["Recurrent laryngeal nerve palsy",["vocal cord palsy","recurrent nerve palsy","hoarseness from nerve injury"],"Cranial nerve"]); W.attr["lesion"].v["Recurrent laryngeal nerve palsy"] = ["Vagus branch","Same side","Motor"]; W.inCourse.y2["Recurrent laryngeal nerve palsy"] = "anat3-larynx";
  W.lists["lesion"].push(["Brown-Séquard syndrome",["hemisection of the cord","Brown-Sequard","spinal hemisection"],"Spinal cord"]); W.attr["lesion"].v["Brown-Séquard syndrome"] = ["Spinal cord","Both sides","Mixed"];
  W.lists["lesion"].push(["Lateral medullary syndrome",["Wallenberg syndrome","PICA syndrome"],"Brainstem"]); W.attr["lesion"].v["Lateral medullary syndrome"] = ["Brainstem","Both sides","Mixed"];
  W.lists["lesion"].push(["Cerebellar syndrome",["cerebellar lesion","ataxia from cerebellum"],"Cerebellum"]); W.attr["lesion"].v["Cerebellar syndrome"] = ["Cerebellum","Same side","Coordination"]; W.inCourse.y2["Cerebellar syndrome"] = "anat3-cerebellum";
  W.lists["lesion"].push(["Hypoglossal nerve palsy",["twelfth nerve palsy","CN XII palsy"],"Cranial nerve"]); W.attr["lesion"].v["Hypoglossal nerve palsy"] = ["Cranial nerve","Same side","Motor"];
  W.lists["lesion"].push(["Optic chiasm compression",["chiasmal lesion","chiasmal syndrome"],"Visual pathway"]); W.attr["lesion"].v["Optic chiasm compression"] = ["Visual pathway","Both sides","Sensory"];
  W.lists["dx"].push(["COPD",["chronic obstructive pulmonary disease","COPD exacerbation","chronic obstructive bronchopneumopathy","BPCO"],"Respiratory"]); W.attr["dx"].v["COPD"] = ["Respiratory","Obstructive","Chronic"]; W.inCourse.y2["COPD"] = "semio-resp-symptoms";
  W.lists["test"].push(["Sputum smear for AFB",["Ziehl-Neelsen","acid-fast bacilli smear","AFB smear","sputum microscopy for TB","BK sputum"],"Sample"]); W.attr["test"].v["Sputum smear for AFB"] = ["Sample","No","Infection"]; W.inCourse.y2["Sputum smear for AFB"] = "semio-resp-symptoms";
  W.lists["germ"].push(["Viridans streptococci",["Streptococcus viridans","oral streptococci","Streptococcus mitis","Streptococcus sanguinis"],"Bacterium"]); W.attr["germ"].v["Viridans streptococci"] = ["Positive","Cocci in chains","Own mouth"];
  W.lists["test"].push(["Viral hepatitis serology",["hepatitis serology","anti-HAV IgM","HBsAg","hepatitis markers","viral markers"],"Blood"]); W.attr["test"].v["Viral hepatitis serology"] = ["Blood","No","Infection"]; W.inCourse.y2["Viral hepatitis serology"] = "semio-gi-jaundice";
  W.lists["test"].push(["Anti-transglutaminase antibodies",["anti-tTG","tissue transglutaminase IgA","coeliac serology","anti-TG2"],"Blood"]); W.attr["test"].v["Anti-transglutaminase antibodies"] = ["Blood","No","Immunity"]; W.inCourse.y2["Anti-transglutaminase antibodies"] = "semio-gi-diarrhoea";
  W.lists["test"].push(["C. difficile toxin test",["C. difficile toxin assay","Clostridioides difficile toxin","C. diff toxin","stool toxin assay","C diff test"],"Stool"]); W.attr["test"].v["C. difficile toxin test"] = ["Stool","No","Infection"]; W.inCourse.y2["C. difficile toxin test"] = "semio-gi-dysentery";
  W.lists["edrug"].push(["IV Ringer lactate",["Ringer lactate","lactated Ringer","Hartmann solution","IV rehydration"],"Fluid"]); W.attr["edrug"].v["IV Ringer lactate"] = ["Fluid","IV","Indirectly"]; W.inCourse.y2["IV Ringer lactate"] = "infect-cholera";
  W.lists["edrug"].push(["Oral rehydration solution",["ORS","oral rehydration salts","oral rehydration"],"Fluid"]); W.attr["edrug"].v["Oral rehydration solution"] = ["Fluid","Oral or IV","Indirectly"]; W.inCourse.y2["Oral rehydration solution"] = "infect-cholera";
  W.lists["abx"].push(["IV ceftriaxone + metronidazole",["ceftriaxone and metronidazole","cephalosporin plus metronidazole"],"Cephalosporin"]); W.attr["abx"].v["IV ceftriaxone + metronidazole"] = ["IV","Cephalosporin","Two"];
  W.lists["abx"].push(["Oral vancomycin",["vancomycin by mouth","oral vanco"],"Glycopeptide"]); W.attr["abx"].v["Oral vancomycin"] = ["Oral","Glycopeptide","One"];
  W.lists["act"].push(["Isolation and hand washing",["contact precautions","isolate the patient","soap and water","barrier nursing"],"Treat now"]); W.attr["act"].v["Isolation and hand washing"] = ["Prevention","Now","Ward"]; W.inCourse.y2["Isolation and hand washing"] = "semio-gi-dysentery";
  W.lists["test"].push(["Water deprivation test",["fluid deprivation test","water restriction test","desmopressin test"],"Function test"]); W.attr["test"].v["Water deprivation test"] = ["Function test","No","Hormones"]; W.inCourse.y2["Water deprivation test"] = "physio-renal-nephron";
  W.lists["test"].push(["Synacthen test",["ACTH stimulation test","tetracosactide test","short synacthen test"],"Function test"]); W.attr["test"].v["Synacthen test"] = ["Function test","Minimal","Hormones"]; W.inCourse.y2["Synacthen test"] = "semio-endo-adrenal";
  W.lists["test"].push(["Aldosterone and renin",["aldosterone/renin ratio","ARR","plasma renin and aldosterone"],"Blood"]); W.attr["test"].v["Aldosterone and renin"] = ["Blood","No","Hormones"]; W.inCourse.y2["Aldosterone and renin"] = "semio-endo-adrenal";
  W.lists["test"].push(["Metanephrines",["urinary metanephrines","plasma metanephrines","methoxylated derivatives","catecholamine metabolites"],"Blood"]); W.attr["test"].v["Metanephrines"] = ["Blood","No","Hormones"]; W.inCourse.y2["Metanephrines"] = "semio-endo-adrenal";
  W.lists["test"].push(["Calcium and PTH",["serum calcium and parathyroid hormone","PTH","calcaemia"],"Blood"]); W.attr["test"].v["Calcium and PTH"] = ["Blood","No","Hormones"]; W.inCourse.y2["Calcium and PTH"] = "semio-endo-parathyroid";
  W.lists["test"].push(["Joint fluid microscopy",["joint aspiration","synovial fluid analysis","arthrocentesis","crystal search"],"Sample"]); W.attr["test"].v["Joint fluid microscopy"] = ["Sample","Minimal","Joints"];
  W.lists["edrug"].push(["Desmopressin",["DDAVP","vasopressin analogue","ADH analogue"],"Hormone"]); W.attr["edrug"].v["Desmopressin"] = ["Hormone","Oral or IV","No"]; W.inCourse.y2["Desmopressin"] = "physio-renal-nephron";
  W.lists["edrug"].push(["IV calcium gluconate",["calcium gluconate","IV calcium"],"Electrolyte"]); W.attr["edrug"].v["IV calcium gluconate"] = ["Electrolyte","IV","No"]; W.inCourse.y2["IV calcium gluconate"] = "semio-endo-parathyroid";
  W.lists["edrug"].push(["Cabergoline",["dopamine agonist","bromocriptine"],"Dopamine agonist"]); W.attr["edrug"].v["Cabergoline"] = ["Dopamine agonist","Oral or IV","No"]; W.inCourse.y2["Cabergoline"] = "semio-endo-pituitary";
  W.lists["edrug"].push(["Alpha-blocker",["phenoxybenzamine","doxazosin","alpha-adrenergic blocker"],"Alpha-blocker"]); W.attr["edrug"].v["Alpha-blocker"] = ["Alpha-blocker","Oral or IV","No"]; W.inCourse.y2["Alpha-blocker"] = "biochem-adrenal-medulla";
  W.lists["edrug"].push(["IV glucose",["glucose 30%","dextrose","IV sugar","glucose bolus"],"Sugar"]); W.attr["edrug"].v["IV glucose"] = ["Sugar","IV","No"]; W.inCourse.y2["IV glucose"] = "semio-endo-diabetes";
  W.lists["edrug"].push(["Fludrocortisone",["mineralocorticoid replacement","fludro"],"Corticosteroid"]); W.attr["edrug"].v["Fludrocortisone"] = ["Corticosteroid","Oral or IV","Indirectly"]; W.inCourse.y2["Fludrocortisone"] = "semio-endo-adrenal";
  W.lists["edrug"].push(["Colchicine",["colchicine tablets"],"Anti-inflammatory"]); W.attr["edrug"].v["Colchicine"] = ["Anti-inflammatory","Oral or IV","No"];
  W.lists["dx"].push(["Hyperuricaemia",["high uric acid","high urate","hyperuricemia"],"Joints"]); W.attr["dx"].v["Hyperuricaemia"] = ["Joints","Metabolic","Chronic"]; W.inCourse.y2["Hyperuricaemia"] = "semio-endo-lipids";
  W.lists["ctx"].push(["Spironolactone",["aldosterone antagonist","mineralocorticoid receptor antagonist","eplerenone"],"Diuretic"]); W.attr["ctx"].v["Spironolactone"] = ["Diuretic","Blocks aldosterone","Oral"]; W.inCourse.y2["Spironolactone"] = "semio-endo-adrenal";
  W.lists["para"].push(["Leishmania infantum",["Leishmania","L. infantum","kala-azar parasite"],"Protozoan"]); W.attr["para"].v["Leishmania infantum"] = ["Protozoan","Macrophages","Sandfly bite"]; W.inCourse.y2["Leishmania infantum"] = "parasito-leishmaniasis";
  W.lists["para"].push(["Toxoplasma gondii",["Toxoplasma","T. gondii"],"Protozoan"]); W.attr["para"].v["Toxoplasma gondii"] = ["Protozoan","Cells of many tissues","Cat faeces or meat"]; W.inCourse.y2["Toxoplasma gondii"] = "parasito-toxoplasmosis";
  W.lists["para"].push(["Cryptococcus neoformans",["Cryptococcus","C. neoformans"],"Fungus"]); W.attr["para"].v["Cryptococcus neoformans"] = ["Fungus","Lungs and meninges","Pigeon droppings"]; W.inCourse.y2["Cryptococcus neoformans"] = "parasito-cryptococcosis";
  W.lists["para"].push(["Schistosoma haematobium",["S. haematobium","bilharzia worm","urinary schistosome"],"Helminth"]); W.attr["para"].v["Schistosoma haematobium"] = ["Helminth","Bladder veins","Fresh water"]; W.inCourse.y2["Schistosoma haematobium"] = "parasito-bilharzia";
  W.lists["para"].push(["Schistosoma mansoni",["S. mansoni","intestinal schistosome"],"Helminth"]); W.attr["para"].v["Schistosoma mansoni"] = ["Helminth","Mesenteric veins","Fresh water"]; W.inCourse.y2["Schistosoma mansoni"] = "parasito-bilharzia";
  W.lists["para"].push(["Entamoeba histolytica",["amoeba","E. histolytica"],"Protozoan"]); W.attr["para"].v["Entamoeba histolytica"] = ["Protozoan","Colon","Food or water"]; W.inCourse.y2["Entamoeba histolytica"] = "parasito-amoebiasis";
  W.lists["para"].push(["Giardia intestinalis",["Giardia","Giardia lamblia","G. duodenalis"],"Protozoan"]); W.attr["para"].v["Giardia intestinalis"] = ["Protozoan","Small intestine","Food or water"]; W.inCourse.y2["Giardia intestinalis"] = "parasito-flagellates";
  W.lists["para"].push(["Echinococcus granulosus",["Echinococcus","dog tapeworm","hydatid worm"],"Helminth"]); W.attr["para"].v["Echinococcus granulosus"] = ["Helminth","Liver and lungs","Dog faeces"]; W.inCourse.y2["Echinococcus granulosus"] = "parasito-hydatidosis";
  W.lists["para"].push(["Candida albicans",["Candida","thrush yeast"],"Fungus"]); W.attr["para"].v["Candida albicans"] = ["Fungus","Mucosae","Own flora"]; W.inCourse.y2["Candida albicans"] = "parasito-candidiasis";
  W.lists["para"].push(["Aspergillus fumigatus",["Aspergillus","mould"],"Fungus"]); W.attr["para"].v["Aspergillus fumigatus"] = ["Fungus","Lungs","Air spores"]; W.inCourse.y2["Aspergillus fumigatus"] = "parasito-aspergillosis";
  W.lists["para"].push(["Pneumocystis jirovecii",["Pneumocystis","P. jirovecii"],"Fungus"]); W.attr["para"].v["Pneumocystis jirovecii"] = ["Fungus","Lungs","Air"]; W.inCourse.y2["Pneumocystis jirovecii"] = "parasito-pneumocystosis";
  W.lists["para"].push(["Ascaris lumbricoides",["Ascaris","roundworm"],"Helminth"]); W.attr["para"].v["Ascaris lumbricoides"] = ["Helminth","Small intestine","Food or water"]; W.inCourse.y2["Ascaris lumbricoides"] = "parasito-nematodes";
  W.lists["para"].push(["Enterobius vermicularis",["pinworm","threadworm","Enterobius"],"Helminth"]); W.attr["para"].v["Enterobius vermicularis"] = ["Helminth","Colon and anus","Hands"]; W.inCourse.y2["Enterobius vermicularis"] = "parasito-nematodes";
  W.lists["para"].push(["Strongyloides stercoralis",["Strongyloides","threadworm larva"],"Helminth"]); W.attr["para"].v["Strongyloides stercoralis"] = ["Helminth","Small intestine","Skin"]; W.inCourse.y2["Strongyloides stercoralis"] = "parasito-hookworm-strongyloides";
  W.lists["para"].push(["Fasciola hepatica",["liver fluke","Fasciola"],"Helminth"]); W.attr["para"].v["Fasciola hepatica"] = ["Helminth","Bile ducts","Watercress"]; W.inCourse.y2["Fasciola hepatica"] = "parasito-distomatosis";
  W.lists["para"].push(["Malassezia furfur",["Malassezia","pityriasis versicolor yeast"],"Fungus"]); W.attr["para"].v["Malassezia furfur"] = ["Fungus","Skin","Own flora"]; W.inCourse.y2["Malassezia furfur"] = "parasito-malassezioses";
  W.lists["dx"].push(["Leptospirosis",["Weil disease","Weil's disease","icterohaemorrhagic leptospirosis"],"Whole body"]); W.attr["dx"].v["Leptospirosis"] = ["Whole body","Infective","Acute"]; W.inCourse.y2["Leptospirosis"] = "infect-leptospirosis";
  W.lists["dx"].push(["Cryptococcal meningitis",["cryptococcosis","cryptococcal meningoencephalitis"],"Neurological"]); W.attr["dx"].v["Cryptococcal meningitis"] = ["Neurological","Infective","Subacute"]; W.inCourse.y2["Cryptococcal meningitis"] = "parasito-cryptococcosis";
  W.lists["dx"].push(["Urinary schistosomiasis",["bilharzia","urogenital schistosomiasis","schistosomiasis","bilharziasis"],"Kidney"]); W.attr["dx"].v["Urinary schistosomiasis"] = ["Kidney","Infective","Chronic"]; W.inCourse.y2["Urinary schistosomiasis"] = "parasito-bilharzia";
  W.lists["dx"].push(["Rabies",["hydrophobia","rabies encephalitis"],"Neurological"]); W.attr["dx"].v["Rabies"] = ["Neurological","Infective","Acute"]; W.inCourse.y2["Rabies"] = "infect-rabies"; W.inCourse.y1["Rabies"] = "viro1-rabies";
  W.lists["germ"].push(["Leptospira interrogans",["Leptospira","leptospires"],"Bacterium"]); W.attr["germ"].v["Leptospira interrogans"] = ["Negative","Spirochaete","Animal urine"]; W.inCourse.y2["Leptospira interrogans"] = "infect-leptospirosis";
  W.lists["test"].push(["Bone marrow aspirate",["marrow aspiration","sternal puncture","myelogram","bone marrow smear"],"Sample"]); W.attr["test"].v["Bone marrow aspirate"] = ["Sample","Yes","Blood"]; W.inCourse.y2["Bone marrow aspirate"] = "parasito-leishmaniasis";
  W.lists["test"].push(["India ink stain",["India ink","Indian ink","CSF India ink"],"Sample"]); W.attr["test"].v["India ink stain"] = ["Sample","No","Infection"]; W.inCourse.y2["India ink stain"] = "parasito-cryptococcosis";
  W.lists["test"].push(["Urine microscopy",["urine examination for eggs","urine sediment","terminal urine microscopy"],"Sample"]); W.attr["test"].v["Urine microscopy"] = ["Sample","No","Infection"]; W.inCourse.y2["Urine microscopy"] = "parasito-bilharzia";
  W.lists["test"].push(["Leptospira serology",["MAT","microscopic agglutination test","leptospirosis serology"],"Blood"]); W.attr["test"].v["Leptospira serology"] = ["Blood","No","Infection"]; W.inCourse.y2["Leptospira serology"] = "infect-leptospirosis";
  W.lists["test"].push(["Paracetamol level",["serum paracetamol","acetaminophen level","paracetamol concentration"],"Blood"]); W.attr["test"].v["Paracetamol level"] = ["Blood","No","Metabolism"]; W.inCourse.y2["Paracetamol level"] = "fa-digestive";
  W.lists["abx"].push(["Meglumine antimoniate",["Glucantime","pentavalent antimony","antimonials"],"Antiparasitic"]); W.attr["abx"].v["Meglumine antimoniate"] = ["IV or oral","Antiparasitic","One"]; W.inCourse.y2["Meglumine antimoniate"] = "parasito-leishmaniasis";
  W.lists["abx"].push(["Liposomal amphotericin B",["AmBisome","amphotericin B"],"Antifungal"]); W.attr["abx"].v["Liposomal amphotericin B"] = ["IV","Antifungal","One"]; W.inCourse.y2["Liposomal amphotericin B"] = "parasito-leishmaniasis";
  W.lists["abx"].push(["Amphotericin B + flucytosine",["amphotericin and flucytosine","amphotericin B plus 5-FC"],"Antifungal"]); W.attr["abx"].v["Amphotericin B + flucytosine"] = ["IV","Antifungal","Two"]; W.inCourse.y2["Amphotericin B + flucytosine"] = "parasito-cryptococcosis";
  W.lists["abx"].push(["Pyrimethamine + sulfadiazine",["pyrimethamine-sulfadiazine","pyrimethamine and sulfadiazine"],"Antiparasitic"]); W.attr["abx"].v["Pyrimethamine + sulfadiazine"] = ["Oral","Antiparasitic","Two"]; W.inCourse.y2["Pyrimethamine + sulfadiazine"] = "parasito-toxoplasmosis";
  W.lists["edrug"].push(["Atropine",["IV atropine for poisoning","atropine sulfate"],"Antidote"]); W.attr["edrug"].v["Atropine"] = ["Antidote","IV","Indirectly"];
  W.lists["edrug"].push(["Pralidoxime",["oxime","cholinesterase reactivator","2-PAM"],"Antidote"]); W.attr["edrug"].v["Pralidoxime"] = ["Antidote","IV","No"]; W.inCourse.y2["Pralidoxime"] = "toxico-systemic";
  W.lists["edrug"].push(["N-acetylcysteine",["NAC","acetylcysteine","Parvolex"],"Antidote"]); W.attr["edrug"].v["N-acetylcysteine"] = ["Antidote","IV","No"]; W.inCourse.y2["N-acetylcysteine"] = "fa-digestive";
  W.lists["edrug"].push(["Rabies vaccine and immunoglobulin",["sero-vaccination","vaccine plus rabies immunoglobulin","RIG and vaccine"],"Vaccine"]); W.attr["edrug"].v["Rabies vaccine and immunoglobulin"] = ["Vaccine","IM","No"]; W.inCourse.y2["Rabies vaccine and immunoglobulin"] = "infect-rabies";
  W.lists["edrug"].push(["Rabies vaccine alone",["vaccination only","rabies vaccine"],"Vaccine"]); W.attr["edrug"].v["Rabies vaccine alone"] = ["Vaccine","IM","No"]; W.inCourse.y2["Rabies vaccine alone"] = "infect-rabies";
  W.lists["edrug"].push(["Naloxone",["opioid antagonist","Narcan"],"Antidote"]); W.attr["edrug"].v["Naloxone"] = ["Antidote","IV","Indirectly"]; W.inCourse.y2["Naloxone"] = "fa-respiratory";
  W.lists["act"].push(["Defibrillation",["shock","DC shock","defibrillate","AED shock"],"Resuscitate"]); W.attr["act"].v["Defibrillation"] = ["Resuscitate","Now","Anywhere"]; W.inCourse.y2["Defibrillation"] = "fa-cardiac-arrest";
  W.lists["act"].push(["Chest compressions",["CPR","cardiac massage","external cardiac massage"],"Resuscitate"]); W.attr["act"].v["Chest compressions"] = ["Resuscitate","Now","Anywhere"]; W.inCourse.y2["Chest compressions"] = "fa-cardiac-arrest";
  W.lists["act"].push(["Recovery position",["lateral safety position","PLS","side position"],"Treat now"]); W.attr["act"].v["Recovery position"] = ["Position","Now","Anywhere"]; W.inCourse.y2["Recovery position"] = "fa-protection";
  W.lists["act"].push(["Check the pulse for a full minute",["wait and check the pulse","look for a pulse"],"Wait"]); W.attr["act"].v["Check the pulse for a full minute"] = ["Wait","Later","Anywhere"];
  W.lists["rhythm"].push(["Asystole",["flat line","cardiac standstill"],"Rhythm"]); W.attr["rhythm"].v["Asystole"] = ["None","None","No output"]; W.inCourse.y2["Asystole"] = "fa-cardiac-arrest";
  W.lists["act"].push(["Wash the wound with soap and water",["wound washing","clean the wound","irrigate the wound"],"Treat now"]); W.attr["act"].v["Wash the wound with soap and water"] = ["Treat now","Now","Anywhere"]; W.inCourse.y2["Wash the wound with soap and water"] = "infect-rabies";
  W.lists["hart"].push(["Middle meningeal artery",["MMA"],"Maxillary artery"]); W.attr["hart"].v["Middle meningeal artery"] = ["Maxillary artery","Under the pterion","Extradural space"]; W.inCourse.y2["Middle meningeal artery"] = "anat3-blood-supply";
  W.lists["hart"].push(["Bridging veins",["cerebral bridging veins","superior cerebral veins"],"Veins"]); W.attr["hart"].v["Bridging veins"] = ["Brain veins","Brain to sinus","Subdural space"]; W.inCourse.y2["Bridging veins"] = "anat3-ventricles";
  W.lists["hart"].push(["Superficial temporal artery",["temporal artery"],"External carotid artery"]); W.attr["hart"].v["Superficial temporal artery"] = ["External carotid artery","In front of the ear","Scalp"];
  W.lists["hart"].push(["Maxillary artery",["internal maxillary artery"],"External carotid artery"]); W.attr["hart"].v["Maxillary artery"] = ["External carotid artery","Infratemporal fossa","Deep face"]; W.inCourse.y2["Maxillary artery"] = "anat3-blood-supply";
  W.lists["hart"].push(["Facial artery",["external maxillary artery"],"External carotid artery"]); W.attr["hart"].v["Facial artery"] = ["External carotid artery","Over the mandible","Face"]; W.inCourse.y2["Facial artery"] = "anat3-blood-supply";
  W.lists["hart"].push(["Ophthalmic artery",["ophthalmic"],"Internal carotid artery"]); W.attr["hart"].v["Ophthalmic artery"] = ["Internal carotid artery","Orbit","Eye"];
  W.lists["hart"].push(["Middle cerebral artery",["MCA"],"Internal carotid artery"]); W.attr["hart"].v["Middle cerebral artery"] = ["Internal carotid artery","Lateral sulcus","Brain"];
  W.lists["hart"].push(["Berry aneurysm of the circle of Willis",["berry aneurysm","circle of Willis aneurysm"],"Brain arteries"]); W.attr["hart"].v["Berry aneurysm of the circle of Willis"] = ["Internal carotid artery","Base of the brain","Subarachnoid space"];
  W.lists["target"].push(["Acetylcholinesterase",["AChE","cholinesterase"],"Enzyme"]); W.attr["target"].v["Acetylcholinesterase"] = ["Synapse","Enzyme","Organophosphates"]; W.inCourse.y2["Acetylcholinesterase"] = "physio-chemical";
  W.lists["target"].push(["Acetylcholine release",["vesicle release","SNARE proteins","exocytosis of acetylcholine"],"Release"]); W.attr["target"].v["Acetylcholine release"] = ["Nerve terminal","Release","Botulinum toxin"]; W.inCourse.y2["Acetylcholine release"] = "physio-muscle-workshop";
  W.lists["target"].push(["Nicotinic acetylcholine receptor",["nicotinic receptor","AChR"],"Receptor"]); W.attr["target"].v["Nicotinic acetylcholine receptor"] = ["Synapse","Receptor","Curare and myasthenia antibodies"]; W.inCourse.y2["Nicotinic acetylcholine receptor"] = "physio-chemical";
  W.lists["target"].push(["Muscarinic receptor",["muscarinic acetylcholine receptor","M receptor"],"Receptor"]); W.attr["target"].v["Muscarinic receptor"] = ["Organ","Receptor","Atropine"]; W.inCourse.y2["Muscarinic receptor"] = "physio-chemical";
  W.lists["target"].push(["Cytochrome P450",["CYP450","P450","CYP2E1","microsomal enzymes"],"Enzyme"]); W.attr["target"].v["Cytochrome P450"] = ["Liver","Enzyme","Enzyme inhibitors"]; W.inCourse.y2["Cytochrome P450"] = "pharma-biotransformation";
  W.lists["target"].push(["Voltage-gated sodium channel",["Na channel","sodium channel"],"Channel"]); W.attr["target"].v["Voltage-gated sodium channel"] = ["Axon","Channel","Tetrodotoxin and local anaesthetics"]; W.inCourse.y2["Voltage-gated sodium channel"] = "physio-neurons";
  W.lists["cn"].push(["Facial nerve",["CN VII","seventh nerve","nerve VII"],"Mixed"]); W.attr["cn"].v["Facial nerve"] = ["Mixed","Stylomastoid foramen","Face muscles, taste front of tongue"]; W.inCourse.y2["Facial nerve"] = "anat3-pns";
  W.lists["cn"].push(["Trigeminal nerve",["CN V","fifth nerve","nerve V"],"Mixed"]); W.attr["cn"].v["Trigeminal nerve"] = ["Mixed","Three foramina","Face sensation, chewing"]; W.inCourse.y2["Trigeminal nerve"] = "anat3-pns";
  W.lists["cn"].push(["Glossopharyngeal nerve",["CN IX","ninth nerve","nerve IX"],"Mixed"]); W.attr["cn"].v["Glossopharyngeal nerve"] = ["Mixed","Jugular foramen","Taste back of tongue, gag"]; W.inCourse.y2["Glossopharyngeal nerve"] = "anat3-pns";
  W.lists["cn"].push(["Vagus nerve",["CN X","tenth nerve","nerve X","pneumogastric nerve"],"Mixed"]); W.attr["cn"].v["Vagus nerve"] = ["Mixed","Jugular foramen","Larynx, pharynx, viscera"]; W.inCourse.y2["Vagus nerve"] = "anat3-pns";
  W.lists["cn"].push(["Hypoglossal nerve",["CN XII","twelfth nerve"],"Motor"]); W.attr["cn"].v["Hypoglossal nerve"] = ["Motor","Hypoglossal canal","Tongue muscles"]; W.inCourse.y2["Hypoglossal nerve"] = "anat3-pns";
  W.lists["cn"].push(["Oculomotor nerve",["CN III","third nerve"],"Motor"]); W.attr["cn"].v["Oculomotor nerve"] = ["Motor","Superior orbital fissure","Most eye muscles, pupil"]; W.inCourse.y2["Oculomotor nerve"] = "anat3-eye-innervation";
  W.lists["cn"].push(["Abducens nerve",["CN VI","sixth nerve"],"Motor"]); W.attr["cn"].v["Abducens nerve"] = ["Motor","Superior orbital fissure","Lateral rectus"]; W.inCourse.y2["Abducens nerve"] = "anat3-eye-innervation";
  W.lists["cn"].push(["Vestibulocochlear nerve",["CN VIII","eighth nerve","auditory nerve"],"Sensory"]); W.attr["cn"].v["Vestibulocochlear nerve"] = ["Sensory","Internal acoustic meatus","Hearing and balance"]; W.inCourse.y2["Vestibulocochlear nerve"] = "anat3-ear-2";
  W.lists["tract"].push(["Dorsal columns",["posterior columns","gracile and cuneate fasciculi","medial lemniscus pathway","DCML"],"Ascending"]); W.attr["tract"].v["Dorsal columns"] = ["Touch and vibration","Medulla","Same side"]; W.inCourse.y2["Dorsal columns"] = "anat3-ascending-tracts";
  W.lists["tract"].push(["Spinothalamic tract",["anterolateral system","lateral spinothalamic"],"Ascending"]); W.attr["tract"].v["Spinothalamic tract"] = ["Pain and temperature","Spinal cord","Opposite side"]; W.inCourse.y2["Spinothalamic tract"] = "anat3-ascending-tracts";
  W.lists["tract"].push(["Lateral corticospinal tract",["pyramidal tract","corticospinal tract"],"Descending"]); W.attr["tract"].v["Lateral corticospinal tract"] = ["Voluntary movement","Medulla","Same side"]; W.inCourse.y2["Lateral corticospinal tract"] = "anat3-descending-tracts";
  W.lists["tract"].push(["Spinocerebellar tracts",["spinocerebellar tract","dorsal spinocerebellar"],"Ascending"]); W.attr["tract"].v["Spinocerebellar tracts"] = ["Unconscious proprioception","Mostly uncrossed","Same side"]; W.inCourse.y2["Spinocerebellar tracts"] = "anat3-ascending-tracts";
  W.lists["lesion"].push(["Upper motor neurone lesion",["UMN lesion","pyramidal syndrome","central lesion"],"Brain or cord"]); W.attr["lesion"].v["Upper motor neurone lesion"] = ["Brain or cord","Depends on level","Brisk reflexes, spasticity"]; W.inCourse.y2["Upper motor neurone lesion"] = "anat3-descending-tracts";
  W.lists["lesion"].push(["Lower motor neurone lesion",["LMN lesion","peripheral motor lesion"],"Peripheral nerve"]); W.attr["lesion"].v["Lower motor neurone lesion"] = ["Peripheral nerve","Same side","Weak reflexes, wasting"]; W.inCourse.y2["Lower motor neurone lesion"] = "anat3-descending-tracts";
  W.lists["spe"].push(["Monoclonal peak",["M spike","monoclonal band","paraprotein","M protein"],"Gamma"]); W.attr["spe"].v["Monoclonal peak"] = ["Normal or low","Narrow peak","Other immunoglobulins low"]; W.inCourse.y2["Monoclonal peak"] = "biochem-spe";
  W.lists["spe"].push(["Polyclonal hypergammaglobulinaemia",["polyclonal gamma rise","broad gamma peak"],"Gamma"]); W.attr["spe"].v["Polyclonal hypergammaglobulinaemia"] = ["Normal or low","Broad rise","None"]; W.inCourse.y2["Polyclonal hypergammaglobulinaemia"] = "biochem-spe";
  W.lists["spe"].push(["Nephrotic pattern",["nephrotic syndrome profile","low albumin high alpha-2"],"Albumin"]); W.attr["spe"].v["Nephrotic pattern"] = ["Very low","Low","Alpha-2 high"]; W.inCourse.y2["Nephrotic pattern"] = "biochem-spe";
  W.lists["spe"].push(["Inflammatory pattern",["acute phase pattern","inflammatory syndrome"],"Alpha"]); W.attr["spe"].v["Inflammatory pattern"] = ["Low","Normal","Alpha-1 and alpha-2 high"]; W.inCourse.y2["Inflammatory pattern"] = "biochem-spe";
  W.lists["spe"].push(["Hypogammaglobulinaemia",["low gamma","antibody deficiency pattern"],"Gamma"]); W.attr["spe"].v["Hypogammaglobulinaemia"] = ["Normal","Low","None"]; W.inCourse.y2["Hypogammaglobulinaemia"] = "biochem-spe";
  W.lists["spe"].push(["Cirrhosis pattern",["beta-gamma bridging","beta-gamma block"],"Gamma"]); W.attr["spe"].v["Cirrhosis pattern"] = ["Low","High, bridging beta","Beta-gamma bridge"]; W.inCourse.y2["Cirrhosis pattern"] = "biochem-spe";
  W.lists["hart"].push(["Posterior inferior cerebellar artery",["PICA"],"Vertebral artery"]); W.attr["hart"].v["Posterior inferior cerebellar artery"] = ["Vertebral artery","Lateral medulla, cerebellum","Brainstem"];
  W.lists["hart"].push(["Posterior cerebral artery",["PCA"],"Basilar artery"]); W.attr["hart"].v["Posterior cerebral artery"] = ["Basilar artery","Occipital lobe","Brain"];
  W.lists["hart"].push(["Kiesselbach's plexus",["Little's area","Kiesselbach area","anterior septal plexus"],"Both carotids"]); W.attr["hart"].v["Kiesselbach's plexus"] = ["Both carotids","Front of the nasal septum","Nose"]; W.inCourse.y2["Kiesselbach's plexus"] = "anat3-nasal-cavity";
  W.lists["dx"].push(["Obstructive hydrocephalus",["non-communicating hydrocephalus","hydrocephalus"],"Neurological"]); W.attr["dx"].v["Obstructive hydrocephalus"] = ["Neurological","Obstructive","Acute"]; W.inCourse.y2["Obstructive hydrocephalus"] = "anat3-ventricles";
  W.lists["dx"].push(["Benign paroxysmal positional vertigo",["BPPV","positional vertigo"],"Neurological"]); W.attr["dx"].v["Benign paroxysmal positional vertigo"] = ["Neurological","Mechanical","Episodic"]; W.added.push("Benign paroxysmal positional vertigo");
  W.lists["dx"].push(["Vestibular neuritis",["vestibular neuronitis","labyrinthitis"],"Neurological"]); W.attr["dx"].v["Vestibular neuritis"] = ["Neurological","Inflammatory","Acute"]; W.added.push("Vestibular neuritis");
  W.lists["dx"].push(["Ménière's disease",["Meniere disease","endolymphatic hydrops"],"Neurological"]); W.attr["dx"].v["Ménière's disease"] = ["Neurological","Structural","Episodic"]; W.added.push("Ménière's disease");
  W.lists["dx"].push(["Anterior epistaxis",["nosebleed","epistaxis"],"Respiratory"]); W.attr["dx"].v["Anterior epistaxis"] = ["Respiratory","Bleeding","Acute"]; W.inCourse.y2["Anterior epistaxis"] = "anat3-nasal-cavity";
  W.lists["test"].push(["Anti-acetylcholine receptor antibodies",["anti-AChR","AChR antibodies","myasthenia antibodies"],"Blood"]); W.attr["test"].v["Anti-acetylcholine receptor antibodies"] = ["Blood","No","Immunity"]; W.inCourse.y2["Anti-acetylcholine receptor antibodies"] = "physio-muscle-2";
  W.lists["test"].push(["Dix-Hallpike test",["Dix-Hallpike","Hallpike manoeuvre","positional test"],"Bedside"]); W.attr["test"].v["Dix-Hallpike test"] = ["Bedside","No","Balance"];
  W.lists["test"].push(["Serum protein electrophoresis",["SPE","protein electrophoresis","electrophoresis"],"Blood"]); W.attr["test"].v["Serum protein electrophoresis"] = ["Blood","No","Blood"]; W.inCourse.y2["Serum protein electrophoresis"] = "biochem-spe";
  W.lists["test"].push(["24-hour urine protein",["proteinuria over 24 hours","urine protein","proteinuria"],"Sample"]); W.attr["test"].v["24-hour urine protein"] = ["Sample","No","Kidneys"]; W.inCourse.y2["24-hour urine protein"] = "biochem-renal";
  W.lists["csf"].push(["High protein with normal cells",["albuminocytologic dissociation","albumino-cytological dissociation"],"CSF pattern"]); W.attr["csf"].v["High protein with normal cells"] = ["Clear","Normal","Normal"];
  W.lists["edrug"].push(["Pyridostigmine",["anticholinesterase","Mestinon","cholinesterase inhibitor"],"Anticholinesterase"]); W.attr["edrug"].v["Pyridostigmine"] = ["Anticholinesterase","Oral or IV","No"]; W.inCourse.y2["Pyridostigmine"] = "physio-muscle-2";
  W.lists["edrug"].push(["Oral prednisolone",["prednisolone","oral steroids","prednisone"],"Corticosteroid"]); W.attr["edrug"].v["Oral prednisolone"] = ["Corticosteroid","Oral or IV","No"];
  W.lists["edrug"].push(["IV immunoglobulin",["IVIG","intravenous immunoglobulin","IVIg"],"Immunotherapy"]); W.attr["edrug"].v["IV immunoglobulin"] = ["Immunotherapy","IV","No"];
  W.lists["act"].push(["Lean forward and pinch the nose",["pinch the nose","nasal compression","direct pressure on the nose"],"Treat now"]); W.attr["act"].v["Lean forward and pinch the nose"] = ["Treat now","Now","Anywhere"]; W.inCourse.y2["Lean forward and pinch the nose"] = "anat3-nasal-cavity";
  W.lists["germ"].push(["Campylobacter jejuni",["Campylobacter"],"Bacterium"]); W.attr["germ"].v["Campylobacter jejuni"] = ["Negative","Curved bacillus","Food"];
  W.lists["virus"].push(["Human papillomavirus",["HPV","HPV 16","HPV 18","papillomavirus"],"DNA"]); W.attr["virus"].v["Human papillomavirus"] = ["DNA","No","Sexual contact"]; W.inCourse.y1["Human papillomavirus"] = "viro1-hpv";
  W.lists["virus"].push(["Hepatitis B virus",["HBV","hepatitis B"],"DNA"]); W.attr["virus"].v["Hepatitis B virus"] = ["DNA","Yes","Blood and sex"]; W.inCourse.y1["Hepatitis B virus"] = "viro1-hepatitis";
  W.lists["virus"].push(["Hepatitis A virus",["HAV","hepatitis A"],"RNA"]); W.attr["virus"].v["Hepatitis A virus"] = ["RNA","No","Faecal-oral"]; W.inCourse.y1["Hepatitis A virus"] = "viro1-hepatitis";
  W.lists["virus"].push(["Hepatitis C virus",["HCV","hepatitis C"],"RNA"]); W.attr["virus"].v["Hepatitis C virus"] = ["RNA","Yes","Blood"]; W.inCourse.y1["Hepatitis C virus"] = "viro1-hepatitis";
  W.lists["virus"].push(["HIV",["human immunodeficiency virus","HIV-1"],"RNA"]); W.attr["virus"].v["HIV"] = ["RNA","Yes","Blood and sex"]; W.inCourse.y1["HIV"] = "viro1-retroviruses"; W.inCourse.y2["HIV"] = "infect-hiv";
  W.lists["virus"].push(["Epstein-Barr virus",["EBV"],"DNA"]); W.attr["virus"].v["Epstein-Barr virus"] = ["DNA","Yes","Saliva"]; W.inCourse.y1["Epstein-Barr virus"] = "viro1-herpesviruses";
  W.lists["virus"].push(["Varicella-zoster virus",["VZV","chickenpox virus","shingles virus"],"DNA"]); W.attr["virus"].v["Varicella-zoster virus"] = ["DNA","Yes","Airborne"]; W.inCourse.y1["Varicella-zoster virus"] = "viro1-herpesviruses";
  W.lists["virus"].push(["Herpes simplex virus",["HSV","HSV-1","HSV-2"],"DNA"]); W.attr["virus"].v["Herpes simplex virus"] = ["DNA","Yes","Contact"]; W.inCourse.y1["Herpes simplex virus"] = "viro1-herpesviruses";
  W.lists["virus"].push(["Cytomegalovirus",["CMV"],"DNA"]); W.attr["virus"].v["Cytomegalovirus"] = ["DNA","Yes","Body fluids"]; W.inCourse.y1["Cytomegalovirus"] = "viro1-herpesviruses";
  W.lists["virus"].push(["Influenza A virus",["influenza","flu virus","H1N1","H3N2"],"RNA"]); W.attr["virus"].v["Influenza A virus"] = ["RNA","Yes","Droplets"]; W.inCourse.y1["Influenza A virus"] = "viro1-orthomyxo-paramyxo";
  W.lists["virus"].push(["Measles virus",["measles","rubeola"],"RNA"]); W.attr["virus"].v["Measles virus"] = ["RNA","Yes","Airborne"]; W.inCourse.y1["Measles virus"] = "viro1-orthomyxo-paramyxo";
  W.lists["virus"].push(["Respiratory syncytial virus",["RSV"],"RNA"]); W.attr["virus"].v["Respiratory syncytial virus"] = ["RNA","Yes","Droplets"]; W.inCourse.y1["Respiratory syncytial virus"] = "viro1-orthomyxo-paramyxo";
  W.lists["virus"].push(["Rotavirus",["rota"],"RNA"]); W.attr["virus"].v["Rotavirus"] = ["RNA","No","Faecal-oral"]; W.inCourse.y1["Rotavirus"] = "viro1-gastroenteritis";
  W.lists["virus"].push(["Norovirus",["Norwalk virus","noro"],"RNA"]); W.attr["virus"].v["Norovirus"] = ["RNA","No","Faecal-oral"]; W.inCourse.y1["Norovirus"] = "viro1-gastroenteritis";
  W.lists["virus"].push(["Rabies virus",["lyssavirus"],"RNA"]); W.attr["virus"].v["Rabies virus"] = ["RNA","Yes","Animal bite"]; W.inCourse.y1["Rabies virus"] = "viro1-rabies"; W.inCourse.y2["Rabies virus"] = "infect-rabies";
  W.lists["necro"].push(["Coagulative necrosis",["coagulation necrosis"],"Necrosis"]); W.attr["necro"].v["Coagulative necrosis"] = ["Kept for days","Infarcts of solid organs","Ghost cells"]; W.inCourse.y2["Coagulative necrosis"] = "pathanat-cell-death";
  W.lists["necro"].push(["Liquefactive necrosis",["colliquative necrosis"],"Necrosis"]); W.attr["necro"].v["Liquefactive necrosis"] = ["Lost","Brain infarcts, abscesses","Liquid, pus"]; W.inCourse.y2["Liquefactive necrosis"] = "pathanat-cell-death";
  W.lists["necro"].push(["Caseous necrosis",["caseation"],"Necrosis"]); W.attr["necro"].v["Caseous necrosis"] = ["Lost","Tuberculosis","Cheese-like"]; W.inCourse.y2["Caseous necrosis"] = "pathanat-cell-death";
  W.lists["necro"].push(["Fat necrosis",["enzymatic fat necrosis","saponification"],"Necrosis"]); W.attr["necro"].v["Fat necrosis"] = ["Lost","Pancreatitis, breast","Chalky white spots"]; W.inCourse.y2["Fat necrosis"] = "pathanat-cell-death";
  W.lists["necro"].push(["Gangrenous necrosis",["gangrene","dry gangrene","wet gangrene"],"Necrosis"]); W.attr["necro"].v["Gangrenous necrosis"] = ["Kept, then lost","Ischaemic limb","Black tissue"]; W.inCourse.y2["Gangrenous necrosis"] = "pathanat-cell-death";
  W.lists["necro"].push(["Fibrinoid necrosis",["fibrinoid change"],"Necrosis"]); W.attr["necro"].v["Fibrinoid necrosis"] = ["Vessel wall","Vasculitis, malignant hypertension","Pink smudge in vessel walls"]; W.inCourse.y2["Fibrinoid necrosis"] = "pathanat-cell-death";
  W.lists["necro"].push(["Apoptosis",["programmed cell death"],"Cell death"]); W.attr["necro"].v["Apoptosis"] = ["Kept","Single cells","Shrunken cell, no inflammation"]; W.inCourse.y2["Apoptosis"] = "pathanat-cell-death";
  W.lists["adapt"].push(["Hypertrophy",["cell enlargement"],"Adaptation"]); W.attr["adapt"].v["Hypertrophy"] = ["Bigger","Normal","Yes"]; W.inCourse.y2["Hypertrophy"] = "pathanat-adaptation";
  W.lists["adapt"].push(["Hyperplasia",["more cells"],"Adaptation"]); W.attr["adapt"].v["Hyperplasia"] = ["More","Normal","Yes"]; W.inCourse.y2["Hyperplasia"] = "pathanat-adaptation";
  W.lists["adapt"].push(["Atrophy",["shrinkage"],"Adaptation"]); W.attr["adapt"].v["Atrophy"] = ["Smaller","Normal","Yes"]; W.inCourse.y2["Atrophy"] = "pathanat-adaptation";
  W.lists["adapt"].push(["Metaplasia",["cell type change"],"Adaptation"]); W.attr["adapt"].v["Metaplasia"] = ["Another type","Normal","Yes"]; W.inCourse.y2["Metaplasia"] = "pathanat-adaptation";
  W.lists["adapt"].push(["Dysplasia",["intraepithelial neoplasia","CIN"],"Precancer"]); W.attr["adapt"].v["Dysplasia"] = ["Atypical","Intact","Sometimes"]; W.inCourse.y2["Dysplasia"] = "pathanat-adaptation";
  W.lists["adapt"].push(["Carcinoma in situ",["in situ carcinoma","CIS"],"Precancer"]); W.attr["adapt"].v["Carcinoma in situ"] = ["Atypical, full thickness","Intact","Rarely"]; W.inCourse.y2["Carcinoma in situ"] = "pathanat-carcinogenesis";
  W.lists["adapt"].push(["Invasive carcinoma",["invasive cancer"],"Cancer"]); W.attr["adapt"].v["Invasive carcinoma"] = ["Malignant","Breached","No"]; W.inCourse.y2["Invasive carcinoma"] = "pathanat-carcinogenesis";
  W.lists["dx"].push(["Splenic rupture",["ruptured spleen","spleen laceration"],"Blood"]); W.attr["dx"].v["Splenic rupture"] = ["Blood","Bleeding","Acute"]; W.inCourse.y2["Splenic rupture"] = "anat2-spleen";
  W.lists["test"].push(["Scotch tape test",["Graham test","scotch-tape test","sticky tape test","adhesive tape test"],"Sample"]); W.attr["test"].v["Scotch tape test"] = ["Sample","No","Infection"]; W.inCourse.y2["Scotch tape test"] = "parasito-nematodes";
  W.lists["test"].push(["INR",["prothrombin time","PT","international normalised ratio"],"Blood"]); W.attr["test"].v["INR"] = ["Blood","No","Blood"]; W.inCourse.y2["INR"] = "pharma-biotransformation";
  W.lists["test"].push(["Pap smear",["cervical smear","cervical cytology","Papanicolaou smear"],"Sample"]); W.attr["test"].v["Pap smear"] = ["Sample","Minimal","Infection"]; W.inCourse.y2["Pap smear"] = "pathanat-carcinogenesis";
  W.lists["test"].push(["G6PD activity",["G6PD test","G6PD enzyme assay"],"Blood"]); W.attr["test"].v["G6PD activity"] = ["Blood","No","Blood"]; W.inCourse.y2["G6PD activity"] = "parasito-malaria";
  W.lists["edrug"].push(["Vitamin K",["phytomenadione","vitamin K1","phytonadione"],"Antidote"]); W.attr["edrug"].v["Vitamin K"] = ["Antidote","Oral or IV","No"]; W.inCourse.y2["Vitamin K"] = "toxico-systemic";
  W.lists["abx"].push(["Chloroquine + primaquine",["chloroquine and primaquine"],"Antimalarial"]); W.attr["abx"].v["Chloroquine + primaquine"] = ["Oral","Antimalarial","Two"]; W.inCourse.y2["Chloroquine + primaquine"] = "parasito-malaria";
  W.lists["abx"].push(["Topical ketoconazole",["ketoconazole shampoo","topical azole","antifungal cream"],"Antifungal"]); W.attr["abx"].v["Topical ketoconazole"] = ["Topical","Antifungal","One"]; W.inCourse.y2["Topical ketoconazole"] = "parasito-malassezioses";
  W.lists["dx"].push(["Pityriasis versicolor",["tinea versicolor","Malassezia infection"],"Whole body"]); W.attr["dx"].v["Pityriasis versicolor"] = ["Whole body","Infective","Chronic"]; W.inCourse.y2["Pityriasis versicolor"] = "parasito-malassezioses";
  W.lists["dx"].push(["Giardiasis",["Giardia infection","lambliasis"],"Digestive"]); W.attr["dx"].v["Giardiasis"] = ["Digestive","Infective","Subacute"]; W.inCourse.y2["Giardiasis"] = "parasito-flagellates";
  W.lists["dx"].push(["Pinworm infection",["enterobiasis","oxyurosis","threadworms"],"Digestive"]); W.attr["dx"].v["Pinworm infection"] = ["Digestive","Infective","Chronic"]; W.inCourse.y2["Pinworm infection"] = "parasito-nematodes";
  W.lists["dx"].push(["Oesophageal candidiasis",["Candida oesophagitis","oesophageal thrush"],"Digestive"]); W.attr["dx"].v["Oesophageal candidiasis"] = ["Digestive","Infective","Subacute"]; W.inCourse.y2["Oesophageal candidiasis"] = "parasito-candidiasis";
  W.lists["dx"].push(["Aspergilloma",["fungus ball","mycetoma of the lung"],"Respiratory"]); W.attr["dx"].v["Aspergilloma"] = ["Respiratory","Infective","Chronic"]; W.inCourse.y2["Aspergilloma"] = "parasito-aspergillosis";
  W.lists["dx"].push(["Cervical cancer",["cervical carcinoma","carcinoma of the cervix"],"Reproductive"]); W.attr["dx"].v["Cervical cancer"] = ["Reproductive","Neoplastic","Chronic"]; W.inCourse.y2["Cervical cancer"] = "pathanat-carcinogenesis";
  W.lists["dx"].push(["Metabolic syndrome",["syndrome X","insulin resistance syndrome"],"Endocrine"]); W.attr["dx"].v["Metabolic syndrome"] = ["Endocrine","Metabolic","Chronic"]; W.inCourse.y2["Metabolic syndrome"] = "semio-endo-diabetes";
  W.lists["test"].push(["Wood's lamp",["Wood lamp","UV lamp","ultraviolet light exam"],"Bedside"]); W.attr["test"].v["Wood's lamp"] = ["Bedside","No","Infection"]; W.inCourse.y2["Wood's lamp"] = "parasito-malassezioses";
  W.lists["test"].push(["Blood smear",["peripheral smear","blood film","peripheral blood smear"],"Blood"]); W.attr["test"].v["Blood smear"] = ["Blood","No","Blood"]; W.inCourse.y1["Blood smear"] = "hemato1-cbc";
  W.lists["test"].push(["Reticulocyte count",["reticulocytes","retic count"],"Blood"]); W.attr["test"].v["Reticulocyte count"] = ["Blood","No","Blood"]; W.inCourse.y1["Reticulocyte count"] = "hemato1-rbc";
  W.lists["test"].push(["Vitamin B12 and folate",["B12 level","serum B12","folate level","cobalamin"],"Blood"]); W.attr["test"].v["Vitamin B12 and folate"] = ["Blood","No","Blood"]; W.inCourse.y1["Vitamin B12 and folate"] = "hemato1-b9-b12";
  W.lists["test"].push(["Intrinsic factor antibodies",["anti-intrinsic factor","anti-IF antibodies","anti-parietal cell antibodies"],"Blood"]); W.attr["test"].v["Intrinsic factor antibodies"] = ["Blood","No","Immunity"]; W.inCourse.y1["Intrinsic factor antibodies"] = "hemato1-b9-b12";
  W.lists["test"].push(["Haemoglobin electrophoresis",["Hb electrophoresis","HbA2","haemoglobin HPLC"],"Blood"]); W.attr["test"].v["Haemoglobin electrophoresis"] = ["Blood","No","Blood"]; W.inCourse.y1["Haemoglobin electrophoresis"] = "hemato1-rbc";
  W.lists["test"].push(["Osmotic fragility test",["EMA binding test","red cell fragility"],"Blood"]); W.attr["test"].v["Osmotic fragility test"] = ["Blood","No","Blood"]; W.inCourse.y1["Osmotic fragility test"] = "hemato1-rbc";
  W.lists["test"].push(["Coagulation screen",["PT and aPTT","clotting screen","coagulation tests","aPTT"],"Blood"]); W.attr["test"].v["Coagulation screen"] = ["Blood","No","Blood"]; W.inCourse.y1["Coagulation screen"] = "hemato1-bleeding";
  W.lists["test"].push(["VWF antigen and activity",["von Willebrand factor tests","VWF level","ristocetin cofactor"],"Blood"]); W.attr["test"].v["VWF antigen and activity"] = ["Blood","No","Blood"]; W.inCourse.y1["VWF antigen and activity"] = "hemato1-bleeding";
  W.lists["test"].push(["Direct antiglobulin test",["Coombs test","DAT","direct Coombs"],"Blood"]); W.attr["test"].v["Direct antiglobulin test"] = ["Blood","No","Immunity"]; W.inCourse.y1["Direct antiglobulin test"] = "hemato1-transfusion";
  W.lists["test"].push(["Immunophenotyping",["flow cytometry","lymphocyte immunophenotyping","CD markers"],"Blood"]); W.attr["test"].v["Immunophenotyping"] = ["Blood","No","Blood"]; W.inCourse.y1["Immunophenotyping"] = "hemato1-wbc-2";
  W.lists["test"].push(["Monospot test",["Paul-Bunnell test","heterophile antibody test","EBV serology"],"Blood"]); W.attr["test"].v["Monospot test"] = ["Blood","No","Infection"]; W.inCourse.y1["Monospot test"] = "viro1-herpesviruses";
  W.lists["abo"].push(["Group O",["O","O negative","O positive"],"ABO"]); W.attr["abo"].v["Group O"] = ["None","Anti-A and anti-B","O only"]; W.inCourse.y1["Group O"] = "hemato1-transfusion";
  W.lists["abo"].push(["Group A",["A","A positive"],"ABO"]); W.attr["abo"].v["Group A"] = ["A","Anti-B","A and O"]; W.inCourse.y1["Group A"] = "hemato1-transfusion";
  W.lists["abo"].push(["Group B",["B","B positive"],"ABO"]); W.attr["abo"].v["Group B"] = ["B","Anti-A","B and O"]; W.inCourse.y1["Group B"] = "hemato1-transfusion";
  W.lists["abo"].push(["Group AB",["AB","AB positive"],"ABO"]); W.attr["abo"].v["Group AB"] = ["A and B","None","Any group"]; W.inCourse.y1["Group AB"] = "hemato1-transfusion";
  W.lists["dx"].push(["Folate deficiency",["folic acid deficiency","vitamin B9 deficiency"],"Blood"]); W.attr["dx"].v["Folate deficiency"] = ["Blood","Deficiency","Chronic"]; W.inCourse.y1["Folate deficiency"] = "hemato1-b9-b12";
  W.lists["dx"].push(["Von Willebrand disease",["VWD","von Willebrand"],"Blood"]); W.attr["dx"].v["Von Willebrand disease"] = ["Blood","Bleeding","Chronic"]; W.inCourse.y1["Von Willebrand disease"] = "hemato1-primary";
  W.lists["dx"].push(["Acute haemolytic transfusion reaction",["ABO incompatibility","incompatible transfusion","transfusion reaction"],"Blood"]); W.attr["dx"].v["Acute haemolytic transfusion reaction"] = ["Blood","Haemolytic","Acute"]; W.inCourse.y1["Acute haemolytic transfusion reaction"] = "hemato1-transfusion";
  W.lists["act"].push(["Stop the transfusion",["stop the blood","stop the bag"],"Treat now"]); W.attr["act"].v["Stop the transfusion"] = ["Treat now","Now","Hospital"]; W.inCourse.y1["Stop the transfusion"] = "hemato1-transfusion";
  W.lists["dx"].push(["Neural tube defect",["spina bifida","anencephaly","myelomeningocele"],"Neurological"]); W.attr["dx"].v["Neural tube defect"] = ["Neurological","Structural","Chronic"]; W.inCourse.y1["Neural tube defect"] = "embryo1-gastrulation";
  W.lists["germ"].push(["Streptococcus pyogenes",["group A streptococcus","GAS","S. pyogenes"],"Bacterium"]); W.attr["germ"].v["Streptococcus pyogenes"] = ["Positive","Cocci in chains","Droplets"]; W.inCourse.y1["Streptococcus pyogenes"] = "bacterio1-pyogenes";
  W.lists["germ"].push(["Bordetella pertussis",["pertussis bacillus","B. pertussis"],"Bacterium"]); W.attr["germ"].v["Bordetella pertussis"] = ["Negative","Coccobacillus","Droplets"]; W.inCourse.y1["Bordetella pertussis"] = "bacterio1-bordetella";
  W.lists["germ"].push(["Mycoplasma pneumoniae",["Mycoplasma","M. pneumoniae"],"Bacterium"]); W.attr["germ"].v["Mycoplasma pneumoniae"] = ["No wall","Pleomorphic","Droplets"]; W.inCourse.y1["Mycoplasma pneumoniae"] = "bacterio1-mycoplasma";
  W.lists["germ"].push(["Salmonella Typhi",["S. Typhi","typhoid bacillus","Salmonella enterica Typhi"],"Bacterium"]); W.attr["germ"].v["Salmonella Typhi"] = ["Negative","Bacillus","Food"]; W.inCourse.y1["Salmonella Typhi"] = "bacterio1-enterobacteria-2";
  W.lists["germ"].push(["Enterohaemorrhagic E. coli",["EHEC","E. coli O157:H7","Shiga toxin-producing E. coli","STEC"],"Bacterium"]); W.attr["germ"].v["Enterohaemorrhagic E. coli"] = ["Negative","Bacillus","Food"]; W.inCourse.y1["Enterohaemorrhagic E. coli"] = "bacterio1-enterobacteria-1";
  W.lists["test"].push(["Throat swab",["rapid strep test","rapid antigen detection test","throat culture"],"Sample"]); W.attr["test"].v["Throat swab"] = ["Sample","No","Infection"]; W.inCourse.y1["Throat swab"] = "bacterio1-pyogenes";
  W.lists["test"].push(["Antistreptolysin O",["ASO","ASLO","anti-streptococcal antibodies","anti-DNase B"],"Blood"]); W.attr["test"].v["Antistreptolysin O"] = ["Blood","No","Immunity"]; W.inCourse.y1["Antistreptolysin O"] = "bacterio1-pyogenes";
  W.lists["test"].push(["Nasopharyngeal PCR",["pertussis PCR","nasopharyngeal swab PCR"],"Sample"]); W.attr["test"].v["Nasopharyngeal PCR"] = ["Sample","Minimal","Infection"]; W.inCourse.y1["Nasopharyngeal PCR"] = "bacterio1-bordetella";
  W.lists["test"].push(["IGRA",["interferon-gamma release assay","QuantiFERON","TB blood test"],"Blood"]); W.attr["test"].v["IGRA"] = ["Blood","No","Immunity"]; W.inCourse.y1["IGRA"] = "bacterio1-mycobacteria";
  W.lists["test"].push(["Urine dipstick",["urinalysis","urine strip"],"Bedside"]); W.attr["test"].v["Urine dipstick"] = ["Bedside","No","Kidneys"];
  W.lists["abx"].push(["Oral penicillin V",["phenoxymethylpenicillin","penicillin V"],"Penicillin"]); W.attr["abx"].v["Oral penicillin V"] = ["Oral","Penicillin","One"]; W.inCourse.y1["Oral penicillin V"] = "bacterio1-pyogenes";
  W.lists["abx"].push(["Isoniazid preventive therapy",["isoniazid for latent TB","TB preventive treatment","INH prophylaxis"],"Antituberculous"]); W.attr["abx"].v["Isoniazid preventive therapy"] = ["Oral","Antituberculous","One"]; W.inCourse.y1["Isoniazid preventive therapy"] = "bacterio1-mycobacteria";
  W.lists["abx"].push(["Rifampicin, isoniazid, pyrazinamide, ethambutol",["RHZE","four-drug TB treatment","quadruple therapy"],"Antituberculous"]); W.attr["abx"].v["Rifampicin, isoniazid, pyrazinamide, ethambutol"] = ["Oral","Antituberculous","Four"]; W.inCourse.y1["Rifampicin, isoniazid, pyrazinamide, ethambutol"] = "bacterio1-mycobacteria";
  W.lists["dx"].push(["Streptococcal pharyngitis",["strep throat","group A strep tonsillitis","bacterial tonsillitis"],"Respiratory"]); W.attr["dx"].v["Streptococcal pharyngitis"] = ["Respiratory","Infective","Acute"]; W.inCourse.y1["Streptococcal pharyngitis"] = "bacterio1-pyogenes";
  W.lists["dx"].push(["Post-streptococcal glomerulonephritis",["PSGN","acute glomerulonephritis","nephritic syndrome"],"Kidney"]); W.attr["dx"].v["Post-streptococcal glomerulonephritis"] = ["Kidney","Immune","Acute"]; W.inCourse.y1["Post-streptococcal glomerulonephritis"] = "bacterio1-pyogenes";
  W.lists["dx"].push(["Mycoplasma pneumonia",["atypical pneumonia","walking pneumonia"],"Respiratory"]); W.attr["dx"].v["Mycoplasma pneumonia"] = ["Respiratory","Infective","Subacute"]; W.inCourse.y1["Mycoplasma pneumonia"] = "bacterio1-mycoplasma";
  W.lists["dx"].push(["Latent tuberculosis infection",["latent TB","LTBI","TB infection without disease"],"Respiratory"]); W.attr["dx"].v["Latent tuberculosis infection"] = ["Respiratory","Infective","Chronic"]; W.inCourse.y1["Latent tuberculosis infection"] = "bacterio1-mycobacteria";
  W.lists["dx"].push(["Haemolytic uraemic syndrome",["HUS","hemolytic uremic syndrome"],"Kidney"]); W.attr["dx"].v["Haemolytic uraemic syndrome"] = ["Kidney","Haemolytic","Acute"]; W.inCourse.y1["Haemolytic uraemic syndrome"] = "bacterio1-enterobacteria-1";
  W.lists["dx"].push(["Impetigo",["school sores","impetigo contagiosa"],"Whole body"]); W.attr["dx"].v["Impetigo"] = ["Skin","Infective","Acute"]; W.inCourse.y1["Impetigo"] = "bacterio1-pyogenes";
  W.lists["act"].push(["Keep him calm and call for airway help",["call the anaesthetist","secure the airway in theatre","do not examine the throat"],"Resuscitate"]); W.attr["act"].v["Keep him calm and call for airway help"] = ["Airway","Now","Hospital"]; W.inCourse.y1["Keep him calm and call for airway help"] = "bacterio1-haemophilus";
  W.lists["abx"].push(["No antibiotic",["supportive care only","no antibiotics"],"None"]); W.attr["abx"].v["No antibiotic"] = ["None","None","None"]; W.inCourse.y1["No antibiotic"] = "bacterio1-enterobacteria-1";
  W.lists["hyper"].push(["Type I hypersensitivity",["immediate hypersensitivity","anaphylactic","IgE-mediated"],"Antibody"]); W.attr["hyper"].v["Type I hypersensitivity"] = ["IgE and mast cells","Minutes","Anaphylaxis, hay fever"]; W.inCourse.y2["Type I hypersensitivity"] = "fa-immune";
  W.lists["hyper"].push(["Type II hypersensitivity",["cytotoxic hypersensitivity","antibody against cells"],"Antibody"]); W.attr["hyper"].v["Type II hypersensitivity"] = ["IgG or IgM on cells","Hours to days","Transfusion reaction, ITP"]; W.inCourse.y2["Type II hypersensitivity"] = "fa-immune";
  W.lists["hyper"].push(["Type III hypersensitivity",["immune complex hypersensitivity"],"Antibody"]); W.attr["hyper"].v["Type III hypersensitivity"] = ["Immune complexes","Days to weeks","Post-strep nephritis, serum sickness"]; W.inCourse.y2["Type III hypersensitivity"] = "fa-immune";
  W.lists["hyper"].push(["Type IV hypersensitivity",["delayed hypersensitivity","cell-mediated hypersensitivity","DTH"],"Cells"]); W.attr["hyper"].v["Type IV hypersensitivity"] = ["T cells and macrophages","48 to 72 hours","Tuberculin test, contact dermatitis"]; W.inCourse.y2["Type IV hypersensitivity"] = "fa-immune";
  W.lists["avir"].push(["Oseltamivir",["Tamiflu","neuraminidase inhibitor"],"Influenza"]); W.attr["avir"].v["Oseltamivir"] = ["Influenza","Neuraminidase","Oral"]; W.inCourse.y1["Oseltamivir"] = "viro1-vaccines-antivirals"; W.inCourse.y2["Oseltamivir"] = "infect-antivirals";
  W.lists["avir"].push(["Aciclovir",["acyclovir","valaciclovir"],"Herpesviruses"]); W.attr["avir"].v["Aciclovir"] = ["Herpesviruses","Viral DNA polymerase","Oral or IV"]; W.inCourse.y1["Aciclovir"] = "viro1-vaccines-antivirals"; W.inCourse.y2["Aciclovir"] = "infect-antivirals";
  W.lists["avir"].push(["Ganciclovir",["valganciclovir"],"Herpesviruses"]); W.attr["avir"].v["Ganciclovir"] = ["Cytomegalovirus","Viral DNA polymerase","IV or oral"]; W.inCourse.y1["Ganciclovir"] = "viro1-vaccines-antivirals"; W.inCourse.y2["Ganciclovir"] = "infect-antivirals";
  W.lists["avir"].push(["Antiretroviral therapy",["ART","triple therapy","HAART"],"HIV"]); W.attr["avir"].v["Antiretroviral therapy"] = ["HIV","Reverse transcriptase and integrase","Oral"]; W.inCourse.y1["Antiretroviral therapy"] = "viro1-retroviruses"; W.inCourse.y2["Antiretroviral therapy"] = "infect-hiv";
  W.lists["avir"].push(["Tenofovir",["entecavir","nucleoside analogue for HBV"],"Hepatitis B"]); W.attr["avir"].v["Tenofovir"] = ["Hepatitis B","Reverse transcriptase","Oral"]; W.inCourse.y1["Tenofovir"] = "viro1-vaccines-antivirals";
  W.lists["avir"].push(["Vaccine and immunoglobulin at birth",["HBV vaccine plus HBIG","birth dose and HBIG"],"Prevention"]); W.attr["avir"].v["Vaccine and immunoglobulin at birth"] = ["Hepatitis B","Passive and active immunity","IM"]; W.inCourse.y1["Vaccine and immunoglobulin at birth"] = "viro1-hepatitis";
  W.lists["avir"].push(["No antiviral",["supportive care","rehydration only"],"None"]); W.attr["avir"].v["No antiviral"] = ["None","None","None"];
  W.lists["test"].push(["NBT or DHR test",["nitroblue tetrazolium","dihydrorhodamine test","neutrophil oxidative burst test"],"Blood"]); W.attr["test"].v["NBT or DHR test"] = ["Blood","No","Immunity"];
  W.lists["test"].push(["Complement levels",["CH50","complement activity","C3 and C4"],"Blood"]); W.attr["test"].v["Complement levels"] = ["Blood","No","Immunity"]; W.inCourse.y1["Complement levels"] = "immuno1-complement";
  W.lists["test"].push(["Viral PCR",["PCR","viral load","RT-PCR","nucleic acid test"],"Sample"]); W.attr["test"].v["Viral PCR"] = ["Sample","Minimal","Infection"]; W.inCourse.y1["Viral PCR"] = "viro1-diagnosis";
  W.lists["test"].push(["Rapid stool antigen test",["rotavirus antigen","stool antigen"],"Stool"]); W.attr["test"].v["Rapid stool antigen test"] = ["Stool","No","Infection"]; W.inCourse.y1["Rapid stool antigen test"] = "viro1-gastroenteritis";
  W.lists["dx"].push(["Chronic granulomatous disease",["CGD","NADPH oxidase deficiency"],"Immune"]); W.attr["dx"].v["Chronic granulomatous disease"] = ["Immune","Deficiency","Chronic"]; W.added.push("Chronic granulomatous disease");
  W.lists["dx"].push(["Terminal complement deficiency",["C5-C9 deficiency","MAC deficiency","late complement deficiency"],"Immune"]); W.attr["dx"].v["Terminal complement deficiency"] = ["Immune","Deficiency","Chronic"]; W.added.push("Terminal complement deficiency");
  W.lists["dx"].push(["Measles",["rubeola"],"Whole body"]); W.attr["dx"].v["Measles"] = ["Whole body","Infective","Acute"]; W.inCourse.y1["Measles"] = "viro1-orthomyxo-paramyxo";
  W.lists["dx"].push(["Chronic hepatitis B",["chronic HBV","hepatitis B carrier"],"Hepatobiliary"]); W.attr["dx"].v["Chronic hepatitis B"] = ["Hepatobiliary","Infective","Chronic"]; W.inCourse.y1["Chronic hepatitis B"] = "viro1-hepatitis";
  W.lists["dx"].push(["Primary HIV infection",["acute HIV","seroconversion illness","acute retroviral syndrome"],"Immune"]); W.attr["dx"].v["Primary HIV infection"] = ["Immune","Infective","Acute"]; W.inCourse.y1["Primary HIV infection"] = "viro1-retroviruses";
  W.lists["dx"].push(["Herpes zoster",["shingles","zona"],"Neurological"]); W.attr["dx"].v["Herpes zoster"] = ["Neurological","Infective","Acute"]; W.inCourse.y1["Herpes zoster"] = "viro1-herpesviruses";
  W.lists["dx"].push(["Chickenpox",["varicella"],"Whole body"]); W.attr["dx"].v["Chickenpox"] = ["Whole body","Infective","Acute"]; W.inCourse.y1["Chickenpox"] = "viro1-herpesviruses";
  W.lists["dx"].push(["Congenital CMV infection",["congenital cytomegalovirus"],"Neurological"]); W.attr["dx"].v["Congenital CMV infection"] = ["Neurological","Infective","Chronic"]; W.inCourse.y1["Congenital CMV infection"] = "viro1-herpesviruses";
  W.lists["enz"].push(["Lactase",["beta-galactosidase","brush border lactase"],"Digestion"]); W.attr["enz"].v["Lactase"] = ["Digestion","Brush border","Lactose ferments in the colon"]; W.inCourse.y1["Lactase"] = "physio1-absorption";
  W.lists["enz"].push(["Lipase",["pancreatic lipase"],"Digestion"]); W.attr["enz"].v["Lipase"] = ["Digestion","Pancreas","Fatty stools"]; W.inCourse.y1["Lipase"] = "physio1-pancreas";
  W.lists["enz"].push(["Pyruvate kinase",["PK"],"Glycolysis"]); W.attr["enz"].v["Pyruvate kinase"] = ["Glycolysis","Red cells","Haemolysis"]; W.inCourse.y1["Pyruvate kinase"] = "biochem1-carb-metabolism";
  W.lists["enz"].push(["Phosphofructokinase-1",["PFK-1","PFK"],"Glycolysis"]); W.attr["enz"].v["Phosphofructokinase-1"] = ["Glycolysis","Muscle and liver","Exercise cramps"]; W.inCourse.y1["Phosphofructokinase-1"] = "biochem1-carb-metabolism";
  W.lists["enz"].push(["Glucose-6-phosphate dehydrogenase",["G6PD"],"Pentose phosphate"]); W.attr["enz"].v["Glucose-6-phosphate dehydrogenase"] = ["Pentose phosphate","Red cells","Oxidant haemolysis"]; W.inCourse.y1["Glucose-6-phosphate dehydrogenase"] = "hemato1-rbc";
  W.lists["enz"].push(["Ornithine transcarbamylase",["OTC"],"Urea cycle"]); W.attr["enz"].v["Ornithine transcarbamylase"] = ["Urea cycle","Liver mitochondria","Ammonia builds up"]; W.inCourse.y1["Ornithine transcarbamylase"] = "biochem1-aa-metabolism";
  W.lists["enz"].push(["Carbamoyl phosphate synthetase I",["CPS1","CPS I"],"Urea cycle"]); W.attr["enz"].v["Carbamoyl phosphate synthetase I"] = ["Urea cycle","Liver mitochondria","Ammonia builds up"]; W.inCourse.y1["Carbamoyl phosphate synthetase I"] = "biochem1-aa-metabolism";
  W.lists["enz"].push(["LDL receptor",["low-density lipoprotein receptor"],"Lipid transport"]); W.attr["enz"].v["LDL receptor"] = ["Lipid transport","Liver cells","High LDL"]; W.inCourse.y1["LDL receptor"] = "biochem1-lipids";
  W.lists["enz"].push(["Prolyl hydroxylase",["lysyl hydroxylase","collagen hydroxylase"],"Collagen"]); W.attr["enz"].v["Prolyl hydroxylase"] = ["Collagen synthesis","Fibroblasts","Weak collagen"]; W.inCourse.y1["Prolyl hydroxylase"] = "histo1-connective";
  W.lists["enz"].push(["Phenylalanine hydroxylase",["PAH"],"Amino acids"]); W.attr["enz"].v["Phenylalanine hydroxylase"] = ["Amino acid metabolism","Liver","Phenylalanine builds up"];
  W.lists["cell"].push(["Parietal cell",["oxyntic cell"],"Stomach"]); W.attr["cell"].v["Parietal cell"] = ["Stomach","HCl and intrinsic factor","Pyramidal"]; W.inCourse.y1["Parietal cell"] = "physio1-gastric-secretion";
  W.lists["cell"].push(["Chief cell",["peptic cell","zymogenic cell"],"Stomach"]); W.attr["cell"].v["Chief cell"] = ["Stomach","Pepsinogen","Cuboidal"]; W.inCourse.y1["Chief cell"] = "physio1-gastric-secretion";
  W.lists["cell"].push(["G cell",["gastrin cell"],"Stomach"]); W.attr["cell"].v["G cell"] = ["Stomach","Gastrin","Flask"]; W.inCourse.y1["G cell"] = "physio1-gastric-secretion";
  W.lists["cell"].push(["D cell",["delta cell","somatostatin cell"],"Stomach"]); W.attr["cell"].v["D cell"] = ["Stomach","Somatostatin","Flask"]; W.inCourse.y1["D cell"] = "physio1-gastric-secretion";
  W.lists["cell"].push(["Fibroblast",["fibrocyte"],"Connective tissue"]); W.attr["cell"].v["Fibroblast"] = ["Connective tissue","Collagen and ground substance","Spindle"]; W.inCourse.y1["Fibroblast"] = "histo1-connective";
  W.lists["cell"].push(["Mast cell",["mastocyte"],"Connective tissue"]); W.attr["cell"].v["Mast cell"] = ["Connective tissue","Histamine and heparin","Round"]; W.inCourse.y1["Mast cell"] = "histo1-connective";
  W.lists["cell"].push(["Macrophage",["histiocyte"],"Connective tissue"]); W.attr["cell"].v["Macrophage"] = ["Connective tissue","Cytokines","Irregular"]; W.inCourse.y1["Macrophage"] = "histo1-connective";
  W.lists["cell"].push(["Plasma cell",["plasmocyte"],"Connective tissue"]); W.attr["cell"].v["Plasma cell"] = ["Connective tissue","Antibodies","Oval, clock-face nucleus"]; W.inCourse.y1["Plasma cell"] = "histo1-connective";
  W.lists["lipo"].push(["LDL",["low-density lipoprotein","bad cholesterol"],"Lipoproteins"]); W.attr["lipo"].v["LDL"] = ["Cholesterol","Blood, from VLDL","Low"]; W.inCourse.y1["LDL"] = "biochem1-lipids";
  W.lists["lipo"].push(["HDL",["high-density lipoprotein","good cholesterol"],"Lipoproteins"]); W.attr["lipo"].v["HDL"] = ["Cholesterol back to liver","Liver and gut","High"]; W.inCourse.y1["HDL"] = "biochem1-lipids";
  W.lists["lipo"].push(["VLDL",["very low-density lipoprotein"],"Lipoproteins"]); W.attr["lipo"].v["VLDL"] = ["Triglycerides","Liver","Very low"]; W.inCourse.y1["VLDL"] = "biochem1-lipids";
  W.lists["lipo"].push(["Chylomicrons",["chylomicron"],"Lipoproteins"]); W.attr["lipo"].v["Chylomicrons"] = ["Dietary triglycerides","Gut","Lowest"]; W.inCourse.y1["Chylomicrons"] = "biochem1-lipids";
  W.lists["origin"].push(["Neural crest",["neural crest cells"],"Ectoderm"]); W.attr["origin"].v["Neural crest"] = ["Ectoderm","Enteric neurons, melanocytes, ganglia","Yes"]; W.inCourse.y1["Neural crest"] = "embryo1-git";
  W.lists["origin"].push(["Neural tube",["neuroectoderm"],"Ectoderm"]); W.attr["origin"].v["Neural tube"] = ["Ectoderm","Brain and spinal cord","No"];
  W.lists["origin"].push(["Endoderm",["gut endoderm"],"Endoderm"]); W.attr["origin"].v["Endoderm"] = ["Endoderm","Gut lining and glands","No"]; W.inCourse.y1["Endoderm"] = "embryo1-git";
  W.lists["origin"].push(["Splanchnic mesoderm",["visceral mesoderm","lateral plate mesoderm"],"Mesoderm"]); W.attr["origin"].v["Splanchnic mesoderm"] = ["Mesoderm","Gut smooth muscle and connective tissue","No"]; W.inCourse.y1["Splanchnic mesoderm"] = "embryo1-git";
  W.lists["test"].push(["Anorectal manometry",["rectal manometry"],"Function test"]); W.attr["test"].v["Anorectal manometry"] = ["Function test","Minimal","Gut"]; W.inCourse.y1["Anorectal manometry"] = "physio1-anorectal";
  W.lists["cond"].push(["Sinoatrial node",["SA node","sinus node"],"Conduction system"]); W.attr["cond"].v["Sinoatrial node"] = ["Right atrium","60-100","Pacemaker"]; W.inCourse.y1["Sinoatrial node"] = "physio1-heart";
  W.lists["cond"].push(["Atrioventricular node",["AV node"],"Conduction system"]); W.attr["cond"].v["Atrioventricular node"] = ["Interatrial septum","40-60","Delays the impulse"]; W.inCourse.y1["Atrioventricular node"] = "physio1-heart";
  W.lists["cond"].push(["Bundle of His",["His bundle"],"Conduction system"]); W.attr["cond"].v["Bundle of His"] = ["Interventricular septum","20-40","Carries to the ventricles"]; W.inCourse.y1["Bundle of His"] = "physio1-heart";
  W.lists["cond"].push(["Purkinje fibres",["Purkinje network"],"Conduction system"]); W.attr["cond"].v["Purkinje fibres"] = ["Ventricular walls","20-40","Spreads to the myocardium"]; W.inCourse.y1["Purkinje fibres"] = "physio1-heart";
  W.lists["tx"].push(["Permanent pacemaker",["pacemaker","pacing"],"Other"]); W.attr["tx"].v["Permanent pacemaker"] = ["Device","Rhythm","Implant"];
  W.lists["test"].push(["Hydrogen breath test",["lactose breath test","breath hydrogen"],"Function test"]); W.attr["test"].v["Hydrogen breath test"] = ["Function test","No","Gut"]; W.inCourse.y1["Hydrogen breath test"] = "physio1-absorption";
  W.lists["test"].push(["Faecal elastase",["stool elastase","pancreatic elastase"],"Stool"]); W.attr["test"].v["Faecal elastase"] = ["Stool","No","Gut"]; W.inCourse.y1["Faecal elastase"] = "physio1-pancreas";
  W.lists["test"].push(["Rectal biopsy",["suction rectal biopsy","rectal suction biopsy"],"Sample"]); W.attr["test"].v["Rectal biopsy"] = ["Sample","Minimal","Gut"]; W.inCourse.y1["Rectal biopsy"] = "physio1-colon-motility";
  W.lists["test"].push(["Fasting gastrin",["serum gastrin","gastrin level"],"Blood"]); W.attr["test"].v["Fasting gastrin"] = ["Blood","No","Hormones"]; W.inCourse.y1["Fasting gastrin"] = "physio1-gastric-secretion";
  W.lists["test"].push(["Gastric emptying study",["gastric scintigraphy","emptying scan"],"Imaging"]); W.attr["test"].v["Gastric emptying study"] = ["Imaging","No","Gut"]; W.inCourse.y1["Gastric emptying study"] = "physio1-gastric-motility";
  W.lists["test"].push(["Lung volumes",["body plethysmography","full lung function","TLC and RV"],"Function test"]); W.attr["test"].v["Lung volumes"] = ["Function test","No","Chest"]; W.inCourse.y1["Lung volumes"] = "physio1-lung-volumes";
  W.lists["test"].push(["Plasma ammonia",["ammonia level","blood ammonia"],"Blood"]); W.attr["test"].v["Plasma ammonia"] = ["Blood","No","Metabolism"]; W.inCourse.y1["Plasma ammonia"] = "biochem1-aa-metabolism";
  W.lists["test"].push(["Lipid profile",["cholesterol test","LDL and HDL","lipid panel"],"Blood"]); W.attr["test"].v["Lipid profile"] = ["Blood","No","Metabolism"]; W.inCourse.y1["Lipid profile"] = "biochem1-lipids";
  W.lists["gdrug"].push(["Pancreatic enzyme replacement",["Creon","pancreatin","enzyme capsules"],"Motility"]); W.attr["gdrug"].v["Pancreatic enzyme replacement"] = ["Gut","Oral","No"];
  W.lists["dx"].push(["Lactose intolerance",["lactase deficiency","lactose malabsorption"],"Digestive"]); W.attr["dx"].v["Lactose intolerance"] = ["Digestive","Deficiency","Chronic"]; W.inCourse.y1["Lactose intolerance"] = "physio1-absorption";
  W.lists["dx"].push(["Scurvy",["vitamin C deficiency"],"Whole body"]); W.attr["dx"].v["Scurvy"] = ["Whole body","Deficiency","Chronic"]; W.inCourse.y1["Scurvy"] = "histo1-connective";
  W.lists["gdx"].push(["Pyruvate kinase deficiency",["PK deficiency"],"Monogenic"]); W.attr["gdx"].v["Pyruvate kinase deficiency"] = ["Autosomal recessive","Point mutation","Blood"]; W.inCourse.y1["Pyruvate kinase deficiency"] = "biochem1-carb-metabolism";
  W.lists["dx"].push(["Ornithine transcarbamylase deficiency",["OTC deficiency","urea cycle defect"],"Endocrine"]); W.attr["dx"].v["Ornithine transcarbamylase deficiency"] = ["Metabolic","Genetic","Acute"]; W.added.push("Ornithine transcarbamylase deficiency");
  W.lists["hernia"].push(["Indirect inguinal hernia",["indirect hernia","oblique inguinal hernia"],"Groin"]); W.attr["hernia"].v["Indirect inguinal hernia"] = ["Deep inguinal ring","Lateral","Young male"]; W.inCourse.y1["Indirect inguinal hernia"] = "anat2-abdominal-wall";
  W.lists["hernia"].push(["Direct inguinal hernia",["direct hernia"],"Groin"]); W.attr["hernia"].v["Direct inguinal hernia"] = ["Posterior wall of the canal","Medial","Older male"]; W.inCourse.y1["Direct inguinal hernia"] = "anat2-abdominal-wall";
  W.lists["hernia"].push(["Femoral hernia",["crural hernia"],"Groin"]); W.attr["hernia"].v["Femoral hernia"] = ["Femoral canal","Below the inguinal ligament","Older female"];
  W.lists["hernia"].push(["Umbilical hernia",["paraumbilical hernia"],"Umbilicus"]); W.attr["hernia"].v["Umbilical hernia"] = ["Umbilical ring","Not related","Infant"]; W.inCourse.y1["Umbilical hernia"] = "embryo1-git";
  W.lists["tvessel"].push(["Inferior epigastric artery",["inferior epigastric vessels"],"Trunk vessels"]); W.attr["tvessel"].v["Inferior epigastric artery"] = ["External iliac","Up behind rectus abdominis","Divides direct from indirect hernias"]; W.inCourse.y1["Inferior epigastric artery"] = "anat2-abdominal-wall";
  W.lists["tvessel"].push(["Internal thoracic artery",["internal mammary artery"],"Trunk vessels"]); W.attr["tvessel"].v["Internal thoracic artery"] = ["Subclavian","Beside the sternum","Collateral in coarctation"]; W.inCourse.y1["Internal thoracic artery"] = "anat1-thorax-walls";
  W.lists["tvessel"].push(["Intercostal arteries",["posterior intercostal arteries"],"Trunk vessels"]); W.attr["tvessel"].v["Intercostal arteries"] = ["Aorta","Along the lower rib border","Notch the ribs in coarctation"]; W.inCourse.y1["Intercostal arteries"] = "anat1-thorax-walls";
  W.lists["tvessel"].push(["Left subclavian artery",["left subclavian"],"Trunk vessels"]); W.attr["tvessel"].v["Left subclavian artery"] = ["Aortic arch","To the left arm","Coarctation lies just beyond it"]; W.inCourse.y1["Left subclavian artery"] = "anat1-aorta";
  W.lists["tvessel"].push(["Superior epigastric artery",["superior epigastric"],"Trunk vessels"]); W.attr["tvessel"].v["Superior epigastric artery"] = ["Internal thoracic","Down in the rectus sheath","Joins the inferior epigastric"]; W.inCourse.y1["Superior epigastric artery"] = "anat1-thorax-walls";
  W.lists["tvessel"].push(["Vitelline artery",["omphalomesenteric artery"],"Trunk vessels"]); W.attr["tvessel"].v["Vitelline artery"] = ["Dorsal aorta in the embryo","To the yolk sac","Becomes the superior mesenteric"]; W.inCourse.y1["Vitelline artery"] = "embryo1-git";
  W.lists["node"].push(["Pectoral axillary nodes",["anterior axillary nodes","axillary nodes"],"Lymph nodes"]); W.attr["node"].v["Pectoral axillary nodes"] = ["Most of the breast","Axillary","Behind pectoralis major edge"]; W.inCourse.y1["Pectoral axillary nodes"] = "anat1-thorax-walls";
  W.lists["node"].push(["Parasternal nodes",["internal thoracic nodes","internal mammary nodes"],"Lymph nodes"]); W.attr["node"].v["Parasternal nodes"] = ["Medial breast","Thoracic","Not palpable"]; W.inCourse.y1["Parasternal nodes"] = "anat1-thorax-walls";
  W.lists["node"].push(["Supraclavicular nodes",["Virchow node"],"Lymph nodes"]); W.attr["node"].v["Supraclavicular nodes"] = ["Thorax and abdomen","Cervical","Above the clavicle"]; W.inCourse.y1["Supraclavicular nodes"] = "hemato1-lymphadenopathy";
  W.lists["node"].push(["Superficial inguinal nodes",["inguinal nodes"],"Lymph nodes"]); W.attr["node"].v["Superficial inguinal nodes"] = ["Lower limb, perineum, lower wall","Inguinal","Groin"]; W.inCourse.y1["Superficial inguinal nodes"] = "anat2-abdominal-wall";
  W.lists["impl"].push(["Ampulla of the uterine tube",["uterine tube","fallopian tube","tubal ampulla"],"Female genital tract"]); W.attr["impl"].v["Ampulla of the uterine tube"] = ["Uterine tube","Fertilisation only","Tubal rupture"]; W.inCourse.y1["Ampulla of the uterine tube"] = "embryo1-implantation";
  W.lists["impl"].push(["Posterior wall of the uterine body",["uterine body","uterine cavity"],"Female genital tract"]); W.attr["impl"].v["Posterior wall of the uterine body"] = ["Uterus","Normal implantation","None"]; W.inCourse.y1["Posterior wall of the uterine body"] = "embryo1-implantation";
  W.lists["impl"].push(["Cervix",["cervical canal"],"Female genital tract"]); W.attr["impl"].v["Cervix"] = ["Uterus","No","Heavy bleeding"]; W.inCourse.y1["Cervix"] = "embryo1-implantation";
  W.lists["impl"].push(["Ovary",["ovarian surface"],"Female genital tract"]); W.attr["impl"].v["Ovary"] = ["Ovary","No","Rupture"]; W.inCourse.y1["Ovary"] = "embryo1-implantation";
  W.lists["impl"].push(["Rectouterine pouch",["pouch of Douglas","peritoneal cavity"],"Abdomen"]); W.attr["impl"].v["Rectouterine pouch"] = ["Peritoneum","No","Bleeding collects here"]; W.inCourse.y1["Rectouterine pouch"] = "embryo1-implantation";
  W.lists["law"].push(["Henry's law",["Henry law","Henry"],"Gases"]); W.attr["law"].v["Henry's law"] = ["Gas solubility","C = a·P","Nitrogen dissolves at depth"]; W.inCourse.y1["Henry's law"] = "physics1-gases";
  W.lists["law"].push(["Boyle's law",["Boyle-Mariotte law","Boyle law","Boyle"],"Gases"]); W.attr["law"].v["Boyle's law"] = ["Gas volume","PV = constant","Ear pain on descent"]; W.inCourse.y1["Boyle's law"] = "physics1-gases";
  W.lists["law"].push(["Dalton's law",["Dalton law","law of partial pressures"],"Gases"]); W.attr["law"].v["Dalton's law"] = ["Gas mixtures","Pi = xi × P","Less O₂ at altitude"]; W.inCourse.y1["Dalton's law"] = "physics1-gases";
  W.lists["law"].push(["Poiseuille's law",["Poiseuille law","Hagen-Poiseuille"],"Circulation"]); W.attr["law"].v["Poiseuille's law"] = ["Laminar flow","Q = ΔP·π·r⁴ / 8ηl","Narrow arteries cut flow"]; W.inCourse.y1["Poiseuille's law"] = "physics1-circulation";
  W.lists["law"].push(["Laplace's law",["Laplace law","Laplace"],"Circulation"]); W.attr["law"].v["Laplace's law"] = ["Wall tension","T = P·r","Aneurysms grow"]; W.inCourse.y1["Laplace's law"] = "physics1-circulation";
  W.lists["law"].push(["Fick's law",["Fick law","Fick"],"Membranes"]); W.attr["law"].v["Fick's law"] = ["Diffusion","Flux ∝ area × gradient","Gas exchange"]; W.inCourse.y1["Fick's law"] = "physics1-diffusion";
  W.lists["gutpart"].push(["Foregut",["primitive foregut"],"Primitive gut"]); W.attr["gutpart"].v["Foregut"] = ["Primitive gut","Coeliac trunk","Pharynx to duodenum"]; W.inCourse.y1["Foregut"] = "embryo1-git";
  W.lists["gutpart"].push(["Midgut",["primitive midgut","midgut loop"],"Primitive gut"]); W.attr["gutpart"].v["Midgut"] = ["Primitive gut","Superior mesenteric","Duodenum to transverse colon"]; W.inCourse.y1["Midgut"] = "embryo1-git";
  W.lists["gutpart"].push(["Hindgut",["primitive hindgut"],"Primitive gut"]); W.attr["gutpart"].v["Hindgut"] = ["Primitive gut","Inferior mesenteric","Distal colon to rectum"]; W.inCourse.y1["Hindgut"] = "embryo1-git";
  W.lists["gutpart"].push(["Ileum",["terminal ileum"],"Small intestine"]); W.attr["gutpart"].v["Ileum"] = ["Small intestine","Superior mesenteric","B12 and bile salt absorption"]; W.inCourse.y1["Ileum"] = "anat2-small-intestine";
  W.lists["gutpart"].push(["Jejunum",[],"Small intestine"]); W.attr["gutpart"].v["Jejunum"] = ["Small intestine","Superior mesenteric","Most absorption"]; W.inCourse.y1["Jejunum"] = "anat2-small-intestine";
  W.lists["gutpart"].push(["Caecum",["cecum"],"Large intestine"]); W.attr["gutpart"].v["Caecum"] = ["Large intestine","Superior mesenteric","Carries the appendix"]; W.inCourse.y1["Caecum"] = "anat2-colon";
  W.lists["dx"].push(["Fibroadenoma",["breast fibroadenoma"],"Reproductive"]); W.attr["dx"].v["Fibroadenoma"] = ["Breast","Tumour","Chronic"]; W.added.push("Fibroadenoma");
  W.lists["dx"].push(["Breast abscess",["mastitis with abscess"],"Reproductive"]); W.attr["dx"].v["Breast abscess"] = ["Breast","Infective","Acute"]; W.added.push("Breast abscess");
  W.lists["test"].push(["Beta-hCG",["serum hCG","pregnancy test","bhCG","b-hCG"],"Blood"]); W.attr["test"].v["Beta-hCG"] = ["Blood","No","Pregnancy"]; W.inCourse.y1["Beta-hCG"] = "embryo1-implantation";
  W.lists["test"].push(["Pelvic ultrasound",["transvaginal ultrasound","pelvic echography"],"Imaging"]); W.attr["test"].v["Pelvic ultrasound"] = ["Imaging","No","Pregnancy"]; W.inCourse.y1["Pelvic ultrasound"] = "embryo1-membranes";
  W.lists["test"].push(["Mammography",["mammogram"],"Imaging"]); W.attr["test"].v["Mammography"] = ["Imaging","Low","Breast"]; W.inCourse.y1["Mammography"] = "anat1-thorax-walls";
  W.lists["test"].push(["Core needle biopsy",["breast biopsy","tru-cut biopsy"],"Sample"]); W.attr["test"].v["Core needle biopsy"] = ["Sample","Minimal","Breast"]; W.inCourse.y1["Core needle biopsy"] = "anat1-thorax-walls";
  W.lists["test"].push(["Meckel scan",["technetium scan","Tc-99m pertechnetate scan"],"Imaging"]); W.attr["test"].v["Meckel scan"] = ["Imaging","Low","Gut"];
  W.lists["test"].push(["Pass a nasogastric tube",["nasogastric tube","NG tube"],"Bedside"]); W.attr["test"].v["Pass a nasogastric tube"] = ["Bedside","Minimal","Gut"]; W.inCourse.y1["Pass a nasogastric tube"] = "embryo1-git";
  W.lists["test"].push(["Arm and leg blood pressures",["four-limb blood pressure","blood pressure in arms and legs"],"Bedside"]); W.attr["test"].v["Arm and leg blood pressures"] = ["Bedside","No","Heart"]; W.inCourse.y1["Arm and leg blood pressures"] = "anat1-aorta";
  W.lists["test"].push(["Prenatal ultrasound",["antenatal ultrasound","fetal ultrasound"],"Imaging"]); W.attr["test"].v["Prenatal ultrasound"] = ["Imaging","No","Pregnancy"]; W.inCourse.y1["Prenatal ultrasound"] = "embryo1-membranes";
  W.lists["dx"].push(["Strangulated inguinal hernia",["incarcerated inguinal hernia"],"Digestive"]); W.attr["dx"].v["Strangulated inguinal hernia"] = ["Digestive","Structural","Acute"]; W.inCourse.y1["Strangulated inguinal hernia"] = "anat2-abdominal-wall";
  W.lists["dx"].push(["Breast cancer",["breast carcinoma","carcinoma of the breast"],"Reproductive"]); W.attr["dx"].v["Breast cancer"] = ["Breast","Tumour","Chronic"]; W.inCourse.y1["Breast cancer"] = "anat1-thorax-walls";
  W.lists["dx"].push(["Meckel diverticulum",["Meckel's diverticulum"],"Digestive"]); W.attr["dx"].v["Meckel diverticulum"] = ["Digestive","Congenital","Acute"]; W.inCourse.y1["Meckel diverticulum"] = "embryo1-git";
  W.lists["dx"].push(["Oesophageal atresia",["oesophageal atresia with tracheo-oesophageal fistula","TOF"],"Digestive"]); W.attr["dx"].v["Oesophageal atresia"] = ["Digestive","Congenital","Acute"]; W.inCourse.y1["Oesophageal atresia"] = "embryo1-git";
  W.lists["dx"].push(["Omphalocele",["exomphalos"],"Digestive"]); W.attr["dx"].v["Omphalocele"] = ["Digestive","Congenital","Acute"]; W.inCourse.y1["Omphalocele"] = "embryo1-git";
  W.lists["dx"].push(["Gastroschisis",[],"Digestive"]); W.attr["dx"].v["Gastroschisis"] = ["Digestive","Congenital","Acute"]; W.inCourse.y1["Gastroschisis"] = "embryo1-git";
  W.lists["dx"].push(["Coarctation of the aorta",["aortic coarctation","coarctation"],"Cardiac"]); W.attr["dx"].v["Coarctation of the aorta"] = ["Cardiovascular","Congenital","Chronic"]; W.inCourse.y1["Coarctation of the aorta"] = "anat1-aorta";
  W.lists["dx"].push(["Decompression sickness",["the bends","caisson disease"],"Whole body"]); W.attr["dx"].v["Decompression sickness"] = ["Whole body","Physical","Acute"]; W.inCourse.y1["Decompression sickness"] = "physics1-gases";
  W.lists["dx"].push(["Acute mountain sickness",["altitude sickness","high-altitude illness"],"Whole body"]); W.attr["dx"].v["Acute mountain sickness"] = ["Whole body","Physical","Acute"]; W.inCourse.y1["Acute mountain sickness"] = "physics1-gases";
  W.lists["dx"].push(["Hydrocele",["scrotal hydrocele"],"Reproductive"]); W.attr["dx"].v["Hydrocele"] = ["Genital","Structural","Chronic"]; W.added.push("Hydrocele");
  W.lists["edrug"].push(["Recompression in a hyperbaric chamber",["hyperbaric recompression","recompression"],"Physical"]); W.attr["edrug"].v["Recompression in a hyperbaric chamber"] = ["Physical","Chamber","No"];
  W.lists["act"].push(["Descend",["go down","descent"],"Treat now"]); W.attr["act"].v["Descend"] = ["First aid","Immediate","Reversible"];
  W.lists["vit"].push(["Vitamin D",["calciferol","calcitriol","cholecalciferol"],"Fat-soluble"]); W.attr["vit"].v["Vitamin D"] = ["Fat","Calcium absorption and bone mineralisation","Rickets, osteomalacia"]; W.inCourse.y1["Vitamin D"] = "histo1-bone";
  W.lists["vit"].push(["Vitamin C",["ascorbic acid"],"Water-soluble"]); W.attr["vit"].v["Vitamin C"] = ["Water","Collagen hydroxylation","Scurvy"]; W.inCourse.y1["Vitamin C"] = "histo1-connective";
  W.lists["vit"].push(["Vitamin A",["retinol"],"Fat-soluble"]); W.attr["vit"].v["Vitamin A"] = ["Fat","Vision and growth","Night blindness, poor growth"]; W.inCourse.y1["Vitamin A"] = "histo1-bone";
  W.lists["vit"].push(["Vitamin K",["phylloquinone"],"Fat-soluble"]); W.attr["vit"].v["Vitamin K"] = ["Fat","Clotting factors II, VII, IX, X","Bleeding"]; W.inCourse.y1["Vitamin K"] = "hemato1-coagulation";
  W.lists["vit"].push(["Vitamin B12",["cobalamin","B12"],"Water-soluble"]); W.attr["vit"].v["Vitamin B12"] = ["Water","DNA synthesis and myelin","Megaloblastic anaemia, neuropathy"]; W.inCourse.y1["Vitamin B12"] = "hemato1-b9-b12";
  W.lists["hormone"].push(["ADH",["antidiuretic hormone","vasopressin","arginine vasopressin","AVP"],"Hypothalamus and pituitary"]); W.attr["hormone"].v["ADH"] = ["Hypothalamus, released from the posterior pituitary","Peptide","Water reabsorption"]; W.inCourse.y1["ADH"] = "physio1-hypothalamus-pituitary";
  W.lists["hormone"].push(["Oxytocin",[],"Hypothalamus and pituitary"]); W.attr["hormone"].v["Oxytocin"] = ["Hypothalamus, released from the posterior pituitary","Peptide","Uterine contraction, milk ejection"]; W.inCourse.y1["Oxytocin"] = "physio1-hypothalamus-pituitary";
  W.lists["hormone"].push(["Aldosterone",[],"Liver and kidney"]); W.attr["hormone"].v["Aldosterone"] = ["Adrenal cortex","Steroid","Sodium retention"];
  W.lists["hormone"].push(["Hepcidin",[],"Liver and kidney"]); W.attr["hormone"].v["Hepcidin"] = ["Liver","Peptide","Blocks iron absorption"]; W.inCourse.y1["Hepcidin"] = "hemato1-iron";
  W.lists["hormone"].push(["Erythropoietin",["EPO"],"Liver and kidney"]); W.attr["hormone"].v["Erythropoietin"] = ["Kidney","Glycoprotein","Red cell production"]; W.inCourse.y1["Erythropoietin"] = "hemato1-haematopoiesis";
  W.lists["hormone"].push(["Parathyroid hormone",["PTH","parathormone"],"Liver and kidney"]); W.attr["hormone"].v["Parathyroid hormone"] = ["Parathyroid glands","Peptide","Raises blood calcium"]; W.inCourse.y1["Parathyroid hormone"] = "histo1-bone";
  W.lists["hormone"].push(["Gastrin",[],"Gut"]); W.attr["hormone"].v["Gastrin"] = ["Antral G cells","Peptide","Acid secretion"]; W.inCourse.y1["Gastrin"] = "physio1-gastric-secretion";
  W.lists["hormone"].push(["Insulin",[],"Gut"]); W.attr["hormone"].v["Insulin"] = ["Pancreatic beta cells","Peptide","Lowers glucose"]; W.inCourse.y1["Insulin"] = "physio1-endocrine-intro";
  W.lists["test"].push(["Serum and urine osmolality",["osmolality","urine osmolality","plasma osmolality"],"Blood"]); W.attr["test"].v["Serum and urine osmolality"] = ["Blood","No","Hormones"]; W.inCourse.y1["Serum and urine osmolality"] = "physio1-hypothalamus-pituitary";
  W.lists["test"].push(["Ferritin and transferrin saturation",["ferritin","transferrin saturation","iron studies"],"Blood"]); W.attr["test"].v["Ferritin and transferrin saturation"] = ["Blood","No","Blood"]; W.inCourse.y1["Ferritin and transferrin saturation"] = "hemato1-iron";
  W.lists["test"].push(["Wrist X-ray",["X-ray of the wrists","knee X-ray"],"Imaging"]); W.attr["test"].v["Wrist X-ray"] = ["Imaging","Low","Bone"]; W.inCourse.y1["Wrist X-ray"] = "histo1-bone";
  W.lists["test"].push(["Serum calcium, phosphate and ALP",["calcium and phosphate","alkaline phosphatase","bone profile"],"Blood"]); W.attr["test"].v["Serum calcium, phosphate and ALP"] = ["Blood","No","Bone"]; W.inCourse.y1["Serum calcium, phosphate and ALP"] = "histo1-bone";
  W.lists["test"].push(["Ischaemic forearm exercise test",["forearm exercise test","lactate rise test"],"Function test"]); W.attr["test"].v["Ischaemic forearm exercise test"] = ["Function test","Minimal","Muscle"];
  W.lists["test"].push(["Creatine kinase",["CK","CPK"],"Blood"]); W.attr["test"].v["Creatine kinase"] = ["Blood","No","Muscle"]; W.inCourse.y1["Creatine kinase"] = "histo1-muscle";
  W.lists["test"].push(["Muscle biopsy",["ragged red fibres on biopsy"],"Sample"]); W.attr["test"].v["Muscle biopsy"] = ["Sample","Minimal","Muscle"]; W.inCourse.y1["Muscle biopsy"] = "histo1-muscle";
  W.lists["test"].push(["Sputum culture",["sputum Gram stain and culture"],"Sample"]); W.attr["test"].v["Sputum culture"] = ["Sample","No","Infection"]; W.inCourse.y1["Sputum culture"] = "bacterio1-enterobacteria-1";
  W.lists["act"].push(["Fluid restriction",["restrict fluids","water restriction"],"Treat now"]); W.attr["act"].v["Fluid restriction"] = ["Treatment","Days","Reversible"]; W.inCourse.y1["Fluid restriction"] = "physio1-hypothalamus-pituitary";
  W.lists["act"].push(["Rapid hypertonic saline to normal sodium",["fast correction"],"Treat now"]); W.attr["act"].v["Rapid hypertonic saline to normal sodium"] = ["Treatment","Hours","Dangerous"];
  W.lists["abx"].push(["IV carbapenem",["meropenem","imipenem","carbapenem"],"IV"]); W.attr["abx"].v["IV carbapenem"] = ["IV","Beta-lactam","Severe ESBL Gram-negatives"]; W.inCourse.y1["IV carbapenem"] = "bacterio1-enterobacteria-1";
  W.lists["cerr"].push(["Nondisjunction in meiosis",["meiotic nondisjunction","nondisjunction"],"Meiosis"]); W.attr["cerr"].v["Nondisjunction in meiosis"] = ["Meiosis","Gamete with n+1 or n-1","Yes"]; W.inCourse.y1["Nondisjunction in meiosis"] = "genetics1-chromosomal";
  W.lists["cerr"].push(["Post-zygotic nondisjunction",["mitotic nondisjunction"],"After fertilisation"]); W.attr["cerr"].v["Post-zygotic nondisjunction"] = ["After fertilisation","Mosaicism","No"]; W.inCourse.y1["Post-zygotic nondisjunction"] = "genetics1-chromosomal";
  W.lists["cerr"].push(["Robertsonian translocation",["centric fusion"],"Structural"]); W.attr["cerr"].v["Robertsonian translocation"] = ["Meiosis or inherited","Fused acrocentrics","No"]; W.inCourse.y1["Robertsonian translocation"] = "genetics1-chromosomal";
  W.lists["cerr"].push(["Interstitial deletion",["deletion"],"Structural"]); W.attr["cerr"].v["Interstitial deletion"] = ["Any","Lost segment","No"]; W.inCourse.y1["Interstitial deletion"] = "genetics1-chromosomal";
  W.lists["dx"].push(["Rickets",["vitamin D deficiency rickets","nutritional rickets"],"Joints"]); W.attr["dx"].v["Rickets"] = ["Musculoskeletal","Deficiency","Chronic"]; W.inCourse.y1["Rickets"] = "histo1-bone";
  W.lists["dx"].push(["Osteomalacia",[],"Joints"]); W.attr["dx"].v["Osteomalacia"] = ["Musculoskeletal","Deficiency","Chronic"]; W.inCourse.y1["Osteomalacia"] = "histo1-bone";
  W.lists["dx"].push(["Dumping syndrome",["early dumping"],"Digestive"]); W.attr["dx"].v["Dumping syndrome"] = ["Digestive","Functional","Chronic"]; W.inCourse.y1["Dumping syndrome"] = "physio1-gastric-motility";
  W.lists["dx"].push(["Hereditary haemochromatosis",["HFE haemochromatosis","primary iron overload"],"Endocrine"]); W.attr["dx"].v["Hereditary haemochromatosis"] = ["Metabolic","Genetic","Chronic"]; W.inCourse.y1["Hereditary haemochromatosis"] = "hemato1-iron";
  W.lists["dx"].push(["Klebsiella pneumonia",["Friedländer pneumonia"],"Respiratory"]); W.attr["dx"].v["Klebsiella pneumonia"] = ["Respiratory","Infective","Acute"]; W.inCourse.y1["Klebsiella pneumonia"] = "bacterio1-enterobacteria-1";
  W.lists["dx"].push(["Mitochondrial disease",["mitochondrial myopathy","MELAS","respiratory chain disease"],"Neurological"]); W.attr["dx"].v["Mitochondrial disease"] = ["Neuromuscular","Genetic","Chronic"]; W.inCourse.y1["Mitochondrial disease"] = "genetics1-heredity";
  W.lists["dx"].push(["Tarui disease",["phosphofructokinase deficiency","glycogen storage disease VII","PFK deficiency"],"Neurological"]); W.attr["dx"].v["Tarui disease"] = ["Neuromuscular","Genetic","Chronic"]; W.inCourse.y1["Tarui disease"] = "biochem1-carb-metabolism";
  W.lists["germ"].push(["Klebsiella pneumoniae",["Klebsiella"],"Bacterium"]); W.attr["germ"].v["Klebsiella pneumoniae"] = ["Gram-negative rod","Capsule","Lungs, urine"]; W.inCourse.y1["Klebsiella pneumoniae"] = "bacterio1-enterobacteria-1";
  W.lists["abx"].push(["Oral fosfomycin",["fosfomycin","nitrofurantoin","oral nitrofurantoin"],"Oral"]); W.attr["abx"].v["Oral fosfomycin"] = ["Oral","Other","Uncomplicated cystitis"]; W.inCourse.y1["Oral fosfomycin"] = "bacterio1-enterobacteria-1";
  W.lists["abx"].push(["IV cefotaxime + ampicillin",["cefotaxime and ampicillin","ampicillin + cefotaxime"],"IV"]); W.attr["abx"].v["IV cefotaxime + ampicillin"] = ["IV","Beta-lactam","Neonatal meningitis"];
  W.lists["test"].push(["Urine culture",["urine culture and antibiogram","ECBU"],"Sample"]); W.attr["test"].v["Urine culture"] = ["Sample","No","Infection"]; W.inCourse.y1["Urine culture"] = "bacterio1-enterobacteria-1";
  W.lists["test"].push(["Newborn TSH screening",["heel-prick TSH","neonatal screening","Guthrie test"],"Blood"]); W.attr["test"].v["Newborn TSH screening"] = ["Blood","Minimal","Hormones"]; W.inCourse.y1["Newborn TSH screening"] = "physio1-thyroid";
  W.lists["test"].push(["Ankle-brachial index",["ABI","ankle brachial pressure index"],"Bedside"]); W.attr["test"].v["Ankle-brachial index"] = ["Bedside","No","Vessels"]; W.inCourse.y1["Ankle-brachial index"] = "physics1-circulation";
  W.lists["test"].push(["Lymph node biopsy",["excision biopsy of the node","node biopsy"],"Sample"]); W.attr["test"].v["Lymph node biopsy"] = ["Sample","Minimal","Blood"]; W.inCourse.y1["Lymph node biopsy"] = "hemato1-lymphadenopathy";
  W.lists["test"].push(["Urine ketones and blood glucose",["ketones and glucose","capillary ketones"],"Bedside"]); W.attr["test"].v["Urine ketones and blood glucose"] = ["Bedside","No","Metabolism"]; W.inCourse.y1["Urine ketones and blood glucose"] = "biochem1-lipid-metabolism";
  W.lists["edrug"].push(["Venesection",["phlebotomy","bloodletting"],"Procedure"]); W.attr["edrug"].v["Venesection"] = ["Procedure","Vein","No"]; W.inCourse.y1["Venesection"] = "physics1-viscosity";
  W.lists["law"].push(["Bernoulli's principle",["Bernoulli","Bernoulli law"],"Circulation"]); W.attr["law"].v["Bernoulli's principle"] = ["Energy conservation","ρgh + ½ρv² + P = constant","Murmur at a stenosis"]; W.inCourse.y1["Bernoulli's principle"] = "physics1-circulation";
  W.lists["hormone"].push(["Thyroxine",["T4","thyroid hormone","levothyroxine"],"Hypothalamus and pituitary"]); W.attr["hormone"].v["Thyroxine"] = ["Thyroid follicular cells","Amine (tyrosine)","Metabolism, brain and bone growth"]; W.inCourse.y1["Thyroxine"] = "physio1-thyroid";
  W.lists["cload"].push(["Afterload",[],"Stroke volume factors"]); W.attr["cload"].v["Afterload"] = ["Ejection","Aortic stenosis, hypertension","Wall thickens"]; W.inCourse.y1["Afterload"] = "physio1-cardiac-cycle";
  W.lists["cload"].push(["Preload",["end-diastolic volume"],"Stroke volume factors"]); W.attr["cload"].v["Preload"] = ["Filling","More venous return","Starling: stronger beat"]; W.inCourse.y1["Preload"] = "physio1-cardiac-cycle";
  W.lists["cload"].push(["Contractility",["inotropy"],"Stroke volume factors"]); W.attr["cload"].v["Contractility"] = ["Contraction","Sympathetic drive","Stronger beat at the same preload"]; W.inCourse.y1["Contractility"] = "physio1-cardiac-cycle";
  W.lists["cload"].push(["Heart rate",["chronotropy"],"Stroke volume factors"]); W.attr["cload"].v["Heart rate"] = ["Whole cycle","Sympathetic drive","Shorter diastole"]; W.inCourse.y1["Heart rate"] = "physio1-cardiac-cycle";
  W.lists["visc"].push(["Haematocrit",["Ht","hematocrit","red cell volume"],"Blood"]); W.attr["visc"].v["Haematocrit"] = ["Raises it most","Polycythaemia","η = ηplasma(1 + 2.6 Ht)"]; W.inCourse.y1["Haematocrit"] = "physics1-viscosity";
  W.lists["visc"].push(["Plasma proteins",["plasma viscosity"],"Blood"]); W.attr["visc"].v["Plasma proteins"] = ["Raises it","Myeloma","ηplasma"]; W.inCourse.y1["Plasma proteins"] = "physics1-viscosity";
  W.lists["visc"].push(["Temperature",["cold"],"Blood"]); W.attr["visc"].v["Temperature"] = ["Cold raises it","Hypothermia","Not in the formula"]; W.inCourse.y1["Temperature"] = "physics1-viscosity";
  W.lists["visc"].push(["Platelet count",["platelets"],"Blood"]); W.attr["visc"].v["Platelet count"] = ["Small effect","Thrombocytosis","Not in the formula"];
  W.lists["tx"].push(["Valve replacement",["aortic valve replacement","TAVI","valve surgery"],"Other"]); W.attr["tx"].v["Valve replacement"] = ["Device","Valve","Implant"];
  W.lists["dx"].push(["Cystitis",["lower urinary tract infection","bladder infection","UTI"],"Kidney"]); W.attr["dx"].v["Cystitis"] = ["Urinary","Infective","Acute"]; W.inCourse.y1["Cystitis"] = "bacterio1-enterobacteria-1";
  W.lists["dx"].push(["Neonatal meningitis",["newborn meningitis"],"Neurological"]); W.attr["dx"].v["Neonatal meningitis"] = ["Neurological","Infective","Acute"]; W.inCourse.y1["Neonatal meningitis"] = "bacterio1-enterobacteria-1";
  W.lists["dx"].push(["Congenital hypothyroidism",["cretinism","neonatal hypothyroidism"],"Endocrine"]); W.attr["dx"].v["Congenital hypothyroidism"] = ["Endocrine","Hormonal","Chronic"]; W.inCourse.y1["Congenital hypothyroidism"] = "physio1-thyroid";
  W.lists["dx"].push(["Tuberculous lymphadenitis",["scrofula","TB lymphadenitis","nodal tuberculosis"],"Blood"]); W.attr["dx"].v["Tuberculous lymphadenitis"] = ["Lymph nodes","Infective","Chronic"]; W.inCourse.y1["Tuberculous lymphadenitis"] = "bacterio1-mycobacteria";
  W.lists["dx"].push(["Starvation ketoacidosis",["fasting ketosis","starvation ketosis"],"Endocrine"]); W.attr["dx"].v["Starvation ketoacidosis"] = ["Metabolic","Deficiency","Acute"]; W.inCourse.y1["Starvation ketoacidosis"] = "biochem1-lipid-metabolism";
  W.lists["dx"].push(["Secondary polycythaemia",["secondary erythrocytosis","polycythaemia"],"Blood"]); W.attr["dx"].v["Secondary polycythaemia"] = ["Blood","Reactive","Chronic"]; W.inCourse.y1["Secondary polycythaemia"] = "physics1-viscosity";
  W.lists["valve"].push(["Aortic stenosis",[],"Systolic"]); W.attr["valve"].v["Aortic stenosis"] = ["Systolic","Left heart","Ejection"]; W.inCourse.y1["Aortic stenosis"] = "physio1-cardiac-cycle";
  W.lists["valve"].push(["Mitral regurgitation",[],"Systolic"]); W.attr["valve"].v["Mitral regurgitation"] = ["Systolic","Left heart","Pansystolic"]; W.inCourse.y1["Mitral regurgitation"] = "physio1-cardiac-cycle";
  W.lists["valve"].push(["Mitral stenosis",[],"Diastolic"]); W.attr["valve"].v["Mitral stenosis"] = ["Diastolic","Left heart","Rumbling"]; W.inCourse.y1["Mitral stenosis"] = "physio1-cardiac-cycle";
  W.lists["valve"].push(["Aortic regurgitation",[],"Diastolic"]); W.attr["valve"].v["Aortic regurgitation"] = ["Diastolic","Left heart","Blowing"]; W.inCourse.y1["Aortic regurgitation"] = "physio1-cardiac-cycle";
  W.lists["path"].push(["Urea cycle",["ornithine cycle"],"Metabolic pathways"]); W.attr["path"].v["Urea cycle"] = ["Liver, mitochondria and cytosol","Ammonia","Urea"]; W.inCourse.y1["Urea cycle"] = "biochem1-aa-metabolism";
  W.lists["path"].push(["Glycolysis",[],"Metabolic pathways"]); W.attr["path"].v["Glycolysis"] = ["Cytosol","Glucose","Pyruvate and ATP"]; W.inCourse.y1["Glycolysis"] = "biochem1-carb-metabolism";
  W.lists["path"].push(["Krebs cycle",["citric acid cycle","TCA cycle"],"Metabolic pathways"]); W.attr["path"].v["Krebs cycle"] = ["Mitochondria","Acetyl-CoA","NADH, FADH2, CO₂"]; W.inCourse.y1["Krebs cycle"] = "biochem1-carb-metabolism";
  W.lists["path"].push(["Beta-oxidation",["fatty acid oxidation"],"Metabolic pathways"]); W.attr["path"].v["Beta-oxidation"] = ["Mitochondria","Fatty acids","Acetyl-CoA"]; W.inCourse.y1["Beta-oxidation"] = "biochem1-lipid-metabolism";
  W.lists["path"].push(["Ketogenesis",[],"Metabolic pathways"]); W.attr["path"].v["Ketogenesis"] = ["Liver mitochondria","Acetyl-CoA","Ketone bodies"]; W.inCourse.y1["Ketogenesis"] = "biochem1-lipid-metabolism";
  W.lists["dx"].push(["Megaloblastic anaemia",["macrocytic anaemia","megaloblastic anemia"],"Blood"]); W.attr["dx"].v["Megaloblastic anaemia"] = ["Blood","Deficiency","Chronic"]; W.inCourse.y1["Megaloblastic anaemia"] = "hemato1-b9-b12";
  W.lists["test"].push(["Anti-DNase B",["anti-DNase B antibodies","antideoxyribonuclease B"],"Blood"]); W.attr["test"].v["Anti-DNase B"] = ["Blood","No","Infection"]; W.inCourse.y1["Anti-DNase B"] = "bacterio1-pyogenes";
  W.lists["gconcept"].push(["Heteroplasmy",["mtDNA heteroplasmy"],"Concept"]); W.attr["gconcept"].v["Heteroplasmy"] = ["Expression","Severity varies, maternal line","Mitochondrial disease"]; W.inCourse.y1["Heteroplasmy"] = "genetics1-heredity";
  W.lists["act"].push(["Slow the transfusion and give paracetamol",["slow it down"],"Treat now"]); W.attr["act"].v["Slow the transfusion and give paracetamol"] = ["Treatment","Minutes","Dangerous"];
  W.lists["act"].push(["Alcohol gel only",["hand gel"],"Treat now"]); W.attr["act"].v["Alcohol gel only"] = ["Prevention","Immediate","Fails against spores"];
  W.lists["act"].push(["Stop all antibiotics on the ward",[],"Treat now"]); W.attr["act"].v["Stop all antibiotics on the ward"] = ["Prevention","Days","Not targeted"];
  W.lists["act"].push(["Suture the wound tightly at once",["stitch the wound"],"Treat now"]); W.attr["act"].v["Suture the wound tightly at once"] = ["Treatment","Immediate","Traps virus"];
  W.lists["act"].push(["Wait to watch the dog first",["observe the dog"],"Treat now"]); W.attr["act"].v["Wait to watch the dog first"] = ["Treatment","Days","Dangerous delay"];
  W.lists["act"].push(["Tilt the head back",["head back"],"Treat now"]); W.attr["act"].v["Tilt the head back"] = ["First aid","Immediate","Blood swallowed"];
  W.lists["act"].push(["Lie him flat",["lie flat"],"Treat now"]); W.attr["act"].v["Lie him flat"] = ["First aid","Immediate","Blood swallowed"];
  W.lists["thy"].push(["Thyrotoxicosis of thyroid origin",["primary thyrotoxicosis","thyroid thyrotoxicosis"],"Thyroid pattern"]); W.attr["thy"].v["Thyrotoxicosis of thyroid origin"] = ["Low","High","Thyroid"];
  W.lists["dx"].push(["Subacute thyroiditis",["de Quervain thyroiditis","granulomatous thyroiditis"],"Endocrine"]); W.attr["dx"].v["Subacute thyroiditis"] = ["Endocrine","Inflammatory","Acute"]; W.inCourse.y2["Subacute thyroiditis"] = "semio-endo-thyroid";
  W.lists["dx"].push(["Central diabetes insipidus",["cranial diabetes insipidus","neurogenic diabetes insipidus"],"Endocrine"]); W.attr["dx"].v["Central diabetes insipidus"] = ["Endocrine","Hormonal","Acute"]; W.inCourse.y1["Central diabetes insipidus"] = "physio1-hypothalamus-pituitary"; W.inCourse.y2["Central diabetes insipidus"] = "physio-renal-nephron";
  W.lists["dx"].push(["Nephrogenic diabetes insipidus",[],"Kidney"]); W.attr["dx"].v["Nephrogenic diabetes insipidus"] = ["Urinary","Hormonal","Chronic"]; W.inCourse.y1["Nephrogenic diabetes insipidus"] = "physio1-hypothalamus-pituitary"; W.inCourse.y2["Nephrogenic diabetes insipidus"] = "physio-renal-nephron";
  W.lists["dx"].push(["Posterior epistaxis",[],"Whole body"]); W.attr["dx"].v["Posterior epistaxis"] = ["ENT","Vascular","Acute"]; W.inCourse.y2["Posterior epistaxis"] = "anat3-nasal-cavity";
  W.lists["dx"].push(["Light-chain cast nephropathy",["myeloma kidney","cast nephropathy"],"Kidney"]); W.attr["dx"].v["Light-chain cast nephropathy"] = ["Urinary","Tumour","Acute"]; W.added.push("Light-chain cast nephropathy");
  W.lists["test"].push(["Urine protein/creatinine ratio",["UPCR","spot urine protein","protein creatinine ratio"],"Sample"]); W.attr["test"].v["Urine protein/creatinine ratio"] = ["Urine","No","Kidney"];
  W.lists["edrug"].push(["IV isotonic saline",["0.9% saline","normal saline"],"Fluid"]); W.attr["edrug"].v["IV isotonic saline"] = ["Fluid","IV","No"];
  W.inCourse.y2["Visceral leishmaniasis"] = "parasito-leishmaniasis";
  W.inCourse.y2["Cerebral toxoplasmosis"] = "parasito-toxoplasmosis";
  W.inCourse.y2["Paracetamol overdose"] = "fa-digestive";
  W.inCourse.y2["HIV infection"] = "infect-hiv";
  W.inCourse.y2["Acute kidney injury"] = "fa-renal";
  W.inCourse.y2["Extradural haematoma"] = "fa-neural";
  W.inCourse.y2["Myasthenia gravis"] = "physio-muscle-2";
  W.inCourse.y2["Multiple myeloma"] = "biochem-spe";
  W.inCourse.y2["Nephrotic syndrome"] = "biochem-spe";
  W.inCourse.y2["Subarachnoid haemorrhage"] = "anat3-ventricles";
  W.inCourse.y2["Malaria"] = "parasito-malaria";
  W.inCourse.y2["Hyperkalaemia"] = "biochem-water";
  W.inCourse.y1["Blood count"] = "hemato1-cbc";
  W.inCourse.y1["Bone marrow aspirate"] = "hemato1-haematopoiesis";
  W.inCourse.y1["Hodgkin lymphoma"] = "hemato1-lymphadenopathy";
  W.inCourse.y1["Pernicious anaemia"] = "hemato1-b9-b12";
  W.inCourse.y1["Hereditary spherocytosis"] = "hemato1-rbc";
  W.inCourse.y1["Immune thrombocytopenia"] = "hemato1-platelets";
  W.inCourse.y1["Chronic lymphocytic leukaemia"] = "hemato1-wbc-2";
  W.inCourse.y1["Infectious mononucleosis"] = "viro1-herpesviruses";
  W.inCourse.y1["Disseminated intravascular coagulation"] = "hemato1-platelets";
  W.inCourse.y1["Haemolytic anaemia"] = "hemato1-anaemias";
  W.inCourse.y1["Iron-deficiency anaemia"] = "hemato1-iron";
  W.inCourse.y1["Sepsis"] = "immuno1-inflammation";
  W.inCourse.y1["Streptococcus pneumoniae"] = "bacterio1-pneumoniae";
  W.inCourse.y1["Haemophilus influenzae type b"] = "bacterio1-haemophilus";
  W.inCourse.y1["Mycobacterium tuberculosis"] = "bacterio1-mycobacteria";
  W.inCourse.y1["Escherichia coli"] = "bacterio1-enterobacteria-1";
  W.inCourse.y1["Neisseria meningitidis"] = "bacterio1-host";
  W.inCourse.y1["Blood cultures"] = "bacterio1-enterobacteria-2";
  W.inCourse.y1["Stool culture"] = "bacterio1-enterobacteria-1";
  W.inCourse.y1["Chest X-ray"] = "physio1-respiratory";
  W.inCourse.y1["Oral azithromycin"] = "bacterio1-mycoplasma";
  W.inCourse.y1["IV ceftriaxone"] = "bacterio1-haemophilus";
  W.inCourse.y1["Oral ciprofloxacin"] = "bacterio1-enterobacteria-2";
  W.inCourse.y1["Rheumatic fever"] = "bacterio1-pyogenes";
  W.inCourse.y1["Epiglottitis"] = "bacterio1-haemophilus";
  W.inCourse.y1["Whooping cough"] = "bacterio1-bordetella";
  W.inCourse.y1["Typhoid fever"] = "bacterio1-enterobacteria-2";
  W.inCourse.y1["Pulmonary tuberculosis"] = "bacterio1-mycobacteria";
  W.inCourse.y1["Acute kidney injury"] = "histo1-urinary";
  W.inCourse.y1["Viral hepatitis serology"] = "viro1-hepatitis";
  W.inCourse.y1["HIV test"] = "viro1-retroviruses";
  W.inCourse.y1["CD4 count"] = "viro1-retroviruses";
  W.inCourse.y1["Lumbar puncture"] = "bacterio1-host";
  W.inCourse.y1["Influenza"] = "viro1-orthomyxo-paramyxo";
  W.inCourse.y1["Gastroenteritis"] = "viro1-gastroenteritis";
  W.inCourse.y1["Meningitis"] = "bacterio1-host";
  W.inCourse.y1["Hepatocellular carcinoma"] = "viro1-hepatitis";
  W.inCourse.y1["Cirrhosis"] = "viro1-hepatitis";
  W.inCourse.y1["Oral rehydration solution"] = "physio1-absorption";
  W.inCourse.y1["ECG"] = "physio1-ecg";
  W.inCourse.y1["Upper GI endoscopy"] = "physio1-gastric-secretion";
  W.inCourse.y1["HbA1c"] = "physio1-endocrine-intro";
  W.inCourse.y1["Metoclopramide"] = "physio1-gastric-motility";
  W.inCourse.y1["IV proton pump inhibitor"] = "physio1-gastric-secretion";
  W.inCourse.y1["Permanent pacemaker"] = "physio1-ecg";
  W.inCourse.y1["Complete heart block"] = "physio1-ecg";
  W.inCourse.y1["Sinus rhythm"] = "physio1-ecg";
  W.inCourse.y1["Atrial fibrillation"] = "physio1-ecg";
  W.inCourse.y1["Chronic pancreatitis"] = "physio1-pancreas";
  W.inCourse.y1["Hirschsprung disease"] = "physio1-colon-motility";
  W.inCourse.y1["Gastroparesis"] = "physio1-gastric-motility";
  W.inCourse.y1["Zollinger-Ellison syndrome"] = "physio1-gastric-secretion";
  W.inCourse.y1["Emphysema"] = "physio1-lung-volumes";
  W.inCourse.y1["Familial hypercholesterolaemia"] = "biochem1-lipids";
  W.inCourse.y1["Peptic ulcer"] = "physio1-gastric-secretion";
  W.inCourse.y1["Type 1 diabetes"] = "physio1-endocrine-intro";
  W.inCourse.y1["Ectopic pregnancy"] = "embryo1-implantation";
  W.inCourse.y1["Appendicitis"] = "anat2-colon";
  W.inCourse.y1["Pneumothorax"] = "physics1-gases";
  W.inCourse.y1["Pulmonary embolism"] = "physio1-pulmonary-vascular";
  W.inCourse.y1["Electrolytes"] = "physio1-hypothalamus-pituitary";
  W.inCourse.y1["Chest X-ray"] = "bacterio1-enterobacteria-1";
  W.inCourse.y1["SIADH"] = "physio1-hypothalamus-pituitary";
  W.inCourse.y1["Lung cancer"] = "physio1-hypothalamus-pituitary";
  W.inCourse.y1["Hypoglycaemia"] = "biochem1-carb-metabolism";
  W.inCourse.y1["Edwards syndrome"] = "genetics1-chromosomal";
  W.inCourse.y1["Patau syndrome"] = "genetics1-chromosomal";
  W.inCourse.y1["Down syndrome"] = "genetics1-chromosomal";
  W.inCourse.y1["Haemochromatosis"] = "hemato1-iron";
  W.inCourse.y1["Pneumonia"] = "bacterio1-pneumoniae";
  W.inCourse.y1["Urine dipstick"] = "bacterio1-enterobacteria-1";
  W.inCourse.y1["Lumbar puncture"] = "bacterio1-enterobacteria-1";
  W.inCourse.y1["Echocardiography"] = "physio1-cardiac-cycle";
  W.inCourse.y1["TSH and FT4"] = "physio1-thyroid";
  W.inCourse.y1["Blood count"] = "hemato1-cbc";
  W.inCourse.y1["IGRA"] = "bacterio1-mycobacteria";
  W.inCourse.y1["Arterial blood gas"] = "physics1-acid-base";
  W.inCourse.y1["Levothyroxine"] = "physio1-thyroid";
  W.inCourse.y1["IV glucose"] = "biochem1-lipid-metabolism";
  W.inCourse.y1["Aortic stenosis"] = "physio1-cardiac-cycle";
  W.inCourse.y1["Peripheral artery disease"] = "physics1-circulation";
  W.inCourse.y1["Diabetic ketoacidosis"] = "biochem1-lipid-metabolism";
  W.inCourse.y1["Hodgkin lymphoma"] = "hemato1-lymphadenopathy";
  W.inCourse.y1["Sepsis"] = "bacterio1-enterobacteria-1";
})(SINA.wardle);
SINA.wardle.tracks.y1.cases = SINA.wardle.tracks.y1.cases.concat([
 {
  "title": "Pins and needles and pale",
  "who": "Woman, 58",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "96"
   ],
   [
    "BP",
    "122/74"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Tired and breathless on stairs for months. Tingling in both feet, now unsteady in the dark. Her tongue is sore and smooth. She has hypothyroidism.",
  "dx": "Pernicious anaemia: B12 deficiency from loss of intrinsic factor, with spinal cord damage",
  "outcome": "B12 injections for life. The anaemia corrected within weeks. The tingling improved slowly.",
  "takeaways": [
   "Large red cells plus nerve signs: think B12.",
   "Autoimmune gastritis destroys parietal cells and intrinsic factor.",
   "B12 is absorbed in the terminal ileum only when bound to intrinsic factor, so it is usually injected."
  ],
  "stages": [
   {
    "id": "a",
    "label": "Blood",
    "list": "dx",
    "q": "Hb 8.2 g/dL, MCV 118 fL. Which kind of anaemia?",
    "ev": "The red cells are large.",
    "hints": [
     "Large red cells.",
     "Hypersegmented neutrophils.",
     "DNA synthesis is slowed.",
     "Low reticulocytes.",
     "Nerve symptoms too."
    ],
    "key": 4,
    "why": "A macrocytic, megaloblastic anaemia with nerve signs: think vitamin B12 deficiency. The cause comes later.",
    "contenders": [
     [
      "Megaloblastic anaemia",
      "Large cells, slowed DNA synthesis."
     ],
     [
      "Iron-deficiency anaemia",
      "Small cells."
     ],
     [
      "Haemolytic anaemia",
      "High reticulocytes."
     ],
     [
      "Pernicious anaemia",
      "A cause, not proven yet."
     ]
    ],
    "src": [
     [
      "hemato1-anaemias",
      "Anaemias",
      1
     ],
     [
      "hemato1-b9-b12",
      "Vitamin B9 and B12 metabolism",
      1
     ]
    ],
    "answer": "Megaloblastic anaemia"
   },
   {
    "id": "s",
    "label": "Smear",
    "list": "test",
    "q": "Which test shows hypersegmented neutrophils and oval macrocytes?",
    "ev": "You look at the cells themselves.",
    "hints": [
     "A drop of blood on a slide.",
     "Stained.",
     "Under the microscope.",
     "Shows cell shapes.",
     "Neutrophils with 6 lobes."
    ],
    "key": 4,
    "why": "The blood smear shows oval macrocytes and hypersegmented neutrophils, typical of megaloblastic anaemia.",
    "contenders": [
     [
      "Blood smear",
      "Cell morphology."
     ],
     [
      "Reticulocyte count",
      "Marrow response only."
     ],
     [
      "Coagulation screen",
      "Clotting."
     ],
     [
      "Haemoglobin electrophoresis",
      "Hb types."
     ]
    ],
    "src": [
     [
      "hemato1-cbc",
      "The complete blood count",
      1
     ]
    ],
    "answer": "Blood smear"
   },
   {
    "id": "b",
    "label": "Level",
    "list": "test",
    "q": "Which test names the missing vitamin?",
    "ev": "She eats meat.",
    "hints": [
     "A blood level.",
     "Two vitamins checked together.",
     "Both cause big red cells.",
     "One of them also damages nerves.",
     "Cobalamin."
    ],
    "key": 3,
    "why": "Serum B12 and folate: here B12 is low, folate normal.",
    "contenders": [
     [
      "Vitamin B12 and folate",
      "Names the deficiency."
     ],
     [
      "Liver tests",
      "Not diagnostic."
     ],
     [
      "TSH and FT4",
      "Already known hypothyroid."
     ],
     [
      "HbA1c",
      "Diabetes."
     ]
    ],
    "src": [
     [
      "hemato1-b9-b12",
      "Vitamin B9 and B12 metabolism",
      1
     ]
    ],
    "answer": "Vitamin B12 and folate"
   },
   {
    "id": "c",
    "label": "Cause",
    "list": "test",
    "q": "She eats a normal diet. Which antibody finds the cause?",
    "ev": "She has another autoimmune disease.",
    "hints": [
     "Autoimmune gastritis.",
     "Against parietal cells.",
     "Or against the factor they make.",
     "Blocks B12 binding.",
     "Very specific."
    ],
    "key": 4,
    "why": "Anti-intrinsic factor antibodies are specific for pernicious anaemia. Anti-parietal cell antibodies support it but are less specific.",
    "contenders": [
     [
      "Intrinsic factor antibodies",
      "Pernicious anaemia."
     ],
     [
      "Anti-TPO antibodies",
      "Hashimoto, already known."
     ],
     [
      "Anti-transglutaminase antibodies",
      "Coeliac."
     ],
     [
      "Direct antiglobulin test",
      "Immune haemolysis."
     ]
    ],
    "src": [
     [
      "hemato1-b9-b12",
      "Vitamin B9 and B12 metabolism",
      1
     ],
     [
      "physio1-gastric-secretion",
      "Gastric secretion",
      1
     ]
    ],
    "answer": "Intrinsic factor antibodies",
    "enrich": "Intrinsic factor antibodies are beyond the slides."
   },
   {
    "id": "n",
    "label": "Nerves",
    "list": "tract",
    "q": "Vibration and position sense are lost in her feet. Romberg is positive. Which pathway is damaged?",
    "ev": "B12 is needed for myelin.",
    "hints": [
     "Vibration lost.",
     "Position sense lost.",
     "Worse with eyes closed.",
     "Posterior part of the cord.",
     "Myelin damaged."
    ],
    "key": 3,
    "why": "B12 deficiency demyelinates the dorsal columns (and lateral corticospinal tracts): subacute combined degeneration, with lost vibration and position sense.",
    "contenders": [
     [
      "Dorsal columns",
      "Vibration and position."
     ],
     [
      "Spinothalamic tract",
      "Pain and temperature."
     ],
     [
      "Spinocerebellar tracts",
      "Unconscious proprioception."
     ],
     [
      "Lateral corticospinal tract",
      "Also hit later: weakness, brisk reflexes."
     ]
    ],
    "src": [
     [
      "hemato1-b9-b12",
      "Vitamin B9 and B12 metabolism",
      1
     ]
    ],
    "answer": "Dorsal columns",
    "enrich": "Dorsal column damage in B12 deficiency is beyond the haematology slides."
   }
  ],
  "n": 30
 },
 {
  "title": "Tired in the third trimester",
  "who": "Woman, 26",
  "tag": "Maternity",
  "vit": [
   [
    "HR",
    "98"
   ],
   [
    "BP",
    "108/66"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Pregnant with twins, 30 weeks. Exhausted, pale. She stopped her vitamins months ago because of nausea. Eats few greens.",
  "dx": "Folate deficiency anaemia in a twin pregnancy",
  "outcome": "Folic acid tablets. Her haemoglobin recovered before delivery.",
  "takeaways": [
   "Pregnancy raises folate needs, especially with twins.",
   "Folate deficiency gives a megaloblastic anaemia without nerve damage.",
   "Folic acid before conception prevents neural tube defects."
  ],
  "stages": [
   {
    "id": "a",
    "label": "Blood",
    "list": "dx",
    "q": "Hb 8.9 g/dL, MCV 112 fL, twin pregnancy. Diagnosis?",
    "ev": "No neurological signs.",
    "hints": [
     "Large red cells.",
     "B12 normal.",
     "Folate low.",
     "Pregnancy, twins.",
     "No nerve signs."
    ],
    "key": 2,
    "why": "Macrocytic anaemia with low folate and normal B12 in a twin pregnancy: folate deficiency.",
    "contenders": [
     [
      "Folate deficiency",
      "Low folate."
     ],
     [
      "Pernicious anaemia",
      "Low B12, nerves."
     ],
     [
      "Iron-deficiency anaemia",
      "Small cells."
     ],
     [
      "Haemolytic anaemia",
      "Reticulocytes high."
     ]
    ],
    "src": [
     [
      "hemato1-b9-b12",
      "Vitamin B9 and B12 metabolism",
      1
     ]
    ],
    "answer": "Folate deficiency"
   },
   {
    "id": "r",
    "label": "Marrow",
    "list": "test",
    "q": "Is the marrow responding? Which test?",
    "ev": "You want to know if new red cells are being made.",
    "hints": [
     "Young red cells.",
     "Released from the marrow.",
     "Count is low in deficiency.",
     "High in bleeding or haemolysis.",
     "Reticulocytes."
    ],
    "key": 4,
    "why": "Reticulocytes are low in megaloblastic anaemia: ineffective erythropoiesis.",
    "contenders": [
     [
      "Reticulocyte count",
      "Marrow output."
     ],
     [
      "Haemoglobin electrophoresis",
      "Hb types."
     ],
     [
      "Osmotic fragility test",
      "Spherocytosis."
     ],
     [
      "Coagulation screen",
      "Clotting."
     ]
    ],
    "src": [
     [
      "hemato1-rbc",
      "Red blood cells and erythropoiesis",
      1
     ]
    ],
    "answer": "Reticulocyte count"
   },
   {
    "id": "m",
    "label": "Which vitamin",
    "list": "test",
    "q": "Which test tells B12 deficiency from folate deficiency?",
    "ev": "Both give large cells.",
    "hints": [
     "Two vitamins.",
     "Both needed for DNA synthesis.",
     "Both give megaloblastic anaemia.",
     "Only one damages nerves.",
     "Measured together."
    ],
    "key": 3,
    "why": "Serum B12 and folate separate the two causes of megaloblastic anaemia.",
    "contenders": [
     [
      "Vitamin B12 and folate",
      "Separates the causes."
     ],
     [
      "Blood smear",
      "Same picture in both."
     ],
     [
      "Haemoglobin electrophoresis",
      "Hb types."
     ],
     [
      "Intrinsic factor antibodies",
      "Only for B12 malabsorption."
     ]
    ],
    "src": [
     [
      "hemato1-b9-b12",
      "Vitamin B9 and B12 metabolism",
      1
     ]
    ],
    "answer": "Vitamin B12 and folate"
   },
   {
    "id": "p",
    "label": "Prevention",
    "list": "dx",
    "q": "Her sister plans a pregnancy. Folate before conception prevents which defect?",
    "ev": "She is not yet pregnant.",
    "hints": [
     "Before most women know they are pregnant.",
     "Folic acid lowers the risk.",
     "Spine or brain.",
     "The neural tube closes by day 28.",
     "Spina bifida, anencephaly."
    ],
    "key": 3,
    "why": "Folic acid before and early in pregnancy lowers the risk of neural tube defects. The tube closes in the fourth week.",
    "contenders": [
     [
      "Neural tube defect",
      "Folate prevents it."
     ],
     [
      "Hirschsprung disease",
      "Neural crest, not folate."
     ],
     [
      "Septal defect",
      "Heart, not folate."
     ],
     [
      "Pyloric stenosis",
      "Not folate."
     ]
    ],
    "src": [
     [
      "embryo1-gastrulation",
      "Gastrulation and neurulation",
      1
     ],
     [
      "hemato1-b9-b12",
      "Vitamin B9 and B12 metabolism",
      1
     ]
    ],
    "answer": "Neural tube defect"
   },
   {
    "id": "d",
    "label": "Drug",
    "list": "abx",
    "q": "Which antibiotic she took last month blocks folate metabolism and can worsen this?",
    "ev": "Prescribed for a urine infection.",
    "hints": [
     "Blocks dihydrofolate reductase.",
     "And a sulfonamide.",
     "Mostly bacterial, a little human.",
     "Contains trimethoprim.",
     "Worse when folate is low."
    ],
    "key": 0,
    "why": "Cotrimoxazole contains trimethoprim (dihydrofolate reductase) and a sulfonamide. It can worsen a borderline folate deficiency.",
    "contenders": [
     [
      "Cotrimoxazole",
      "Antifolate."
     ],
     [
      "Oral amoxicillin",
      "Cell wall."
     ],
     [
      "Oral azithromycin",
      "Ribosome."
     ],
     [
      "Oral ciprofloxacin",
      "DNA gyrase."
     ]
    ],
    "src": [
     [
      "bacterio1-antibiotics",
      "Antibiotics",
      1
     ],
     [
      "hemato1-b9-b12",
      "Vitamin B9 and B12 metabolism",
      1
     ]
    ],
    "answer": "Cotrimoxazole"
   }
  ],
  "n": 31
 },
 {
  "title": "Small cells but plenty of iron",
  "who": "Man, 24",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "72"
   ],
   [
    "BP",
    "118/72"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Blood test before donating: Hb 11.8 g/dL, MCV 63 fL. Feels fine. His parents are cousins from Fès. His mother was told she had \"small blood cells\".",
  "dx": "Beta-thalassaemia trait (carrier)",
  "outcome": "No treatment. Iron is not needed. Genetic counselling before he starts a family.",
  "takeaways": [
   "Very small cells with a near-normal haemoglobin and normal ferritin: think thalassaemia trait.",
   "Haemoglobin electrophoresis shows a raised HbA2.",
   "Two carriers have a 1 in 4 chance of a child with beta-thalassaemia major."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Not iron",
    "list": "dx",
    "q": "Ferritin 145 µg/L. What does it exclude?",
    "ev": "His red cell count is high for his Hb.",
    "hints": [
     "Ferritin normal.",
     "Iron stores full.",
     "Very small cells.",
     "Red cell count high.",
     "So not this."
    ],
    "key": 4,
    "why": "A normal ferritin excludes iron deficiency. Very small cells with a high red cell count suggest thalassaemia trait.",
    "contenders": [
     [
      "Iron-deficiency anaemia",
      "Excluded by ferritin."
     ],
     [
      "Pernicious anaemia",
      "Large cells."
     ],
     [
      "Folate deficiency",
      "Large cells."
     ],
     [
      "Hereditary spherocytosis",
      "Normal-sized, round cells."
     ]
    ],
    "src": [
     [
      "hemato1-iron",
      "Iron metabolism",
      1
     ],
     [
      "hemato1-anaemias",
      "Anaemias",
      1
     ]
    ],
    "answer": "Iron-deficiency anaemia"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test confirms the suspicion?",
    "ev": "You want to see his haemoglobin types.",
    "hints": [
     "Separates haemoglobin types.",
     "HbA, HbA2, HbF.",
     "HbA2 is raised.",
     "Above 3.5%.",
     "Beta-thalassaemia carriers."
    ],
    "key": 3,
    "why": "Haemoglobin electrophoresis shows a raised HbA2 (α₂δ₂) in beta-thalassaemia trait.",
    "contenders": [
     [
      "Haemoglobin electrophoresis",
      "HbA2 raised."
     ],
     [
      "Osmotic fragility test",
      "Spherocytosis."
     ],
     [
      "Blood smear",
      "Supports, does not confirm."
     ],
     [
      "Coagulation screen",
      "Clotting."
     ]
    ],
    "src": [
     [
      "hemato1-rbc",
      "Red blood cells and erythropoiesis",
      1
     ]
    ],
    "answer": "Haemoglobin electrophoresis"
   },
   {
    "id": "g",
    "label": "Gene",
    "list": "gdx",
    "q": "Which disease does he carry?",
    "ev": "HbA2 4.8%.",
    "hints": [
     "Reduced beta-globin chains.",
     "Gene on chromosome 11.",
     "Carrier: mild microcytosis.",
     "Two copies: severe anaemia.",
     "Common in the Mediterranean."
    ],
    "key": 1,
    "why": "Reduced beta-globin synthesis (chromosome 11): one faulty gene gives the trait, two give thalassaemia major.",
    "contenders": [
     [
      "Beta-thalassaemia",
      "Beta chains reduced."
     ],
     [
      "Sickle cell disease",
      "Abnormal beta chain, not fewer."
     ],
     [
      "G6PD deficiency",
      "Enzyme, haemolysis."
     ],
     [
      "Iron-deficiency anaemia",
      "Not inherited."
     ]
    ],
    "src": [
     [
      "hemato1-rbc",
      "Red blood cells and erythropoiesis",
      1
     ],
     [
      "genetics1-mutation",
      "Gene mutations",
      1
     ]
    ],
    "answer": "Beta-thalassaemia"
   },
   {
    "id": "i",
    "label": "Inheritance",
    "list": "inh",
    "q": "How is it inherited?",
    "ev": "His parents are cousins.",
    "hints": [
     "Both parents may carry it.",
     "Carriers are healthy.",
     "Boys and girls equally.",
     "Consanguinity raises the risk.",
     "Two faulty copies for disease."
    ],
    "key": 4,
    "why": "Beta-thalassaemia is autosomal recessive: two carriers can have an affected child.",
    "contenders": [
     [
      "Autosomal recessive",
      "Two copies needed."
     ],
     [
      "Autosomal dominant",
      "One copy, every generation."
     ],
     [
      "X-linked recessive",
      "Mostly boys."
     ],
     [
      "Mitochondrial",
      "From the mother only."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ],
    "answer": "Autosomal recessive"
   },
   {
    "id": "r",
    "label": "Risk",
    "list": "risk",
    "q": "His fiancée is also a carrier. What is the risk for each child to have the major form?",
    "ev": "They ask before marrying.",
    "hints": [
     "Each parent passes one gene.",
     "Each has one faulty copy.",
     "The child needs two.",
     "Half times half.",
     "For each pregnancy."
    ],
    "key": 4,
    "why": "Two carriers: 25% affected, 50% carriers, 25% unaffected, for each child.",
    "contenders": [
     [
      "25%",
      "Two carriers."
     ],
     [
      "50%",
      "The chance a child is a carrier."
     ],
     [
      "0%",
      "Only if one parent were not a carrier."
     ],
     [
      "100%",
      "Only if both were affected."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ],
    "answer": "25%"
   }
  ],
  "n": 32
 },
 {
  "title": "Yellow with a big spleen",
  "who": "Boy, 9",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "104"
   ],
   [
    "BP",
    "104/64"
   ],
   [
    "RR",
    "20"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "37.0"
   ]
  ],
  "line": "Episodes of yellow eyes since infancy, worse with colds. His spleen is felt 4 cm below the ribs. His father had his spleen removed as a teenager.",
  "dx": "Hereditary spherocytosis",
  "outcome": "Folic acid. Splenectomy planned when older, after vaccinations.",
  "takeaways": [
   "Haemolysis, splenomegaly and a family history: hereditary spherocytosis.",
   "Round, small, dense red cells without central pallor.",
   "The spleen traps the rigid cells. Splenectomy helps."
  ],
  "stages": [
   {
    "id": "j",
    "label": "Jaundice",
    "list": "jaund",
    "q": "Which jaundice?",
    "ev": "His urine is normal coloured. Stools are dark.",
    "hints": [
     "Unconjugated bilirubin high.",
     "Urine colour normal.",
     "Stools dark.",
     "Anaemia.",
     "Liver enzymes normal."
    ],
    "key": 1,
    "why": "Unconjugated hyperbilirubinaemia with normal urine colour, dark stools and anaemia: haemolytic jaundice.",
    "contenders": [
     [
      "Haemolytic jaundice",
      "Unconjugated, anaemia."
     ],
     [
      "Cholestatic jaundice",
      "Pale stools, dark urine."
     ],
     [
      "Hepatocellular jaundice",
      "High transaminases."
     ],
     [
      "Carotenaemia",
      "Sclerae white."
     ]
    ],
    "src": [
     [
      "hemato1-anaemias",
      "Anaemias",
      1
     ],
     [
      "hemato1-splenomegaly",
      "Splenomegaly",
      1
     ]
    ],
    "answer": "Haemolytic jaundice"
   },
   {
    "id": "r",
    "label": "Marrow",
    "list": "test",
    "q": "Is the marrow keeping up?",
    "ev": "Hb 9.8 g/dL.",
    "hints": [
     "Young red cells.",
     "High in haemolysis.",
     "Shows marrow response.",
     "Bluish on the smear.",
     "Here 9%."
    ],
    "key": 1,
    "why": "A high reticulocyte count shows the marrow is compensating for destruction.",
    "contenders": [
     [
      "Reticulocyte count",
      "High in haemolysis."
     ],
     [
      "Vitamin B12 and folate",
      "Production problems."
     ],
     [
      "Haemoglobin electrophoresis",
      "Hb types."
     ],
     [
      "Coagulation screen",
      "Clotting."
     ]
    ],
    "src": [
     [
      "hemato1-rbc",
      "Red blood cells and erythropoiesis",
      1
     ]
    ],
    "answer": "Reticulocyte count"
   },
   {
    "id": "s",
    "label": "Shape",
    "list": "test",
    "q": "Which test confirms the membrane defect?",
    "ev": "The smear shows small round cells.",
    "hints": [
     "Cells put in diluted saline.",
     "Round cells burst sooner.",
     "Or a dye binding test.",
     "Confirms the membrane problem.",
     "Fragility."
    ],
    "key": 0,
    "why": "Spherocytes have less surface for their volume and burst sooner in hypotonic saline: increased osmotic fragility.",
    "contenders": [
     [
      "Osmotic fragility test",
      "Spherocytes burst early."
     ],
     [
      "Direct antiglobulin test",
      "Positive in immune haemolysis."
     ],
     [
      "Haemoglobin electrophoresis",
      "Hb types."
     ],
     [
      "Bone marrow aspirate",
      "Not needed."
     ]
    ],
    "src": [
     [
      "hemato1-rbc",
      "Red blood cells and erythropoiesis",
      1
     ],
     [
      "physics1-osmosis",
      "Osmotic phenomena and oncotic pressure",
      1
     ]
    ],
    "answer": "Osmotic fragility test",
    "enrich": "The osmotic fragility test is beyond the slides."
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Negative antiglobulin test, spherocytes, father splenectomised. Diagnosis?",
    "ev": "Inherited, dominant.",
    "hints": [
     "Family history.",
     "Spherocytes.",
     "Antiglobulin test negative: not immune.",
     "Cytoskeleton protein defect.",
     "The commonest inherited membrane disorder."
    ],
    "key": 3,
    "why": "Inherited spherocytes with a negative antiglobulin test: hereditary spherocytosis, a cytoskeletal (spectrin, ankyrin) defect.",
    "contenders": [
     [
      "Hereditary spherocytosis",
      "Membrane, inherited."
     ],
     [
      "Immune thrombocytopenia",
      "Platelets, not red cells."
     ],
     [
      "Haemolytic anaemia",
      "The process, not the named disease."
     ],
     [
      "Iron-deficiency anaemia",
      "Small pale cells, no haemolysis."
     ]
    ],
    "src": [
     [
      "hemato1-rbc",
      "Red blood cells and erythropoiesis",
      1
     ],
     [
      "cellbio1-cytoskeleton",
      "The cytosol and the cytoskeleton",
      1
     ]
    ],
    "answer": "Hereditary spherocytosis"
   },
   {
    "id": "o",
    "label": "Spleen",
    "list": "dx",
    "q": "Why is the spleen big?",
    "ev": "It traps cells.",
    "hints": [
     "Rigid round cells.",
     "Cannot squeeze through the splenic cords.",
     "Macrophages remove them.",
     "The spleen works harder and grows.",
     "Removing it reduces haemolysis."
    ],
    "key": 4,
    "why": "Rigid spherocytes are trapped and destroyed in the splenic cords: extravascular haemolysis, and the spleen enlarges.",
    "contenders": [
     [
      "Haemolytic anaemia",
      "Extravascular, splenic."
     ],
     [
      "Infectious mononucleosis",
      "Viral."
     ],
     [
      "Cirrhosis",
      "Portal hypertension."
     ],
     [
      "Chronic lymphocytic leukaemia",
      "Old age, lymphocytes."
     ]
    ],
    "src": [
     [
      "hemato1-splenomegaly",
      "Splenomegaly",
      1
     ],
     [
      "anat2-spleen",
      "The spleen",
      1
     ]
    ],
    "answer": "Haemolytic anaemia"
   }
  ],
  "n": 33
 },
 {
  "title": "Spots after a cold",
  "who": "Girl, 5",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "102"
   ],
   [
    "BP",
    "98/60"
   ],
   [
    "RR",
    "20"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "Three weeks after a cold, tiny red spots on her legs and bruises on her arms. Her gums bled when brushing. She is well and playing.",
  "dx": "Immune thrombocytopenia (ITP) after a viral infection",
  "outcome": "Watched closely. Platelets recovered in six weeks without treatment.",
  "takeaways": [
   "Isolated low platelets in a well child after a virus: immune thrombocytopenia.",
   "Petechiae and purpura are signs of a primary haemostasis problem.",
   "Most children recover without treatment."
  ],
  "stages": [
   {
    "id": "t",
    "label": "First test",
    "list": "test",
    "q": "Which test first?",
    "ev": "The spots do not fade when pressed.",
    "hints": [
     "Counts all cells.",
     "Platelets.",
     "Red cells.",
     "White cells.",
     "First in any bleeding child."
    ],
    "key": 1,
    "why": "A blood count shows platelets 9,000/mm³ with normal red and white cells.",
    "contenders": [
     [
      "Blood count",
      "Platelets low."
     ],
     [
      "Coagulation screen",
      "Normal in ITP."
     ],
     [
      "VWF antigen and activity",
      "Normal platelet count disorders."
     ],
     [
      "Bone marrow aspirate",
      "Not needed in typical ITP."
     ]
    ],
    "src": [
     [
      "hemato1-cbc",
      "The complete blood count",
      1
     ],
     [
      "hemato1-bleeding",
      "Approach to the bleeding patient",
      1
     ]
    ],
    "answer": "Blood count"
   },
   {
    "id": "s",
    "label": "Smear",
    "list": "test",
    "q": "Which test excludes clumping and abnormal cells?",
    "ev": "Only the platelets are low.",
    "hints": [
     "A slide.",
     "Checks for platelet clumps.",
     "Large platelets.",
     "No blasts.",
     "No fragments."
    ],
    "key": 2,
    "why": "The smear excludes pseudothrombocytopenia, blasts and fragments, and shows large young platelets.",
    "contenders": [
     [
      "Blood smear",
      "Excludes other causes."
     ],
     [
      "Osmotic fragility test",
      "Spherocytosis."
     ],
     [
      "Haemoglobin electrophoresis",
      "Hb types."
     ],
     [
      "Reticulocyte count",
      "Red cells."
     ]
    ],
    "src": [
     [
      "hemato1-platelets",
      "Thrombocytopenia and thrombocytosis",
      1
     ]
    ],
    "answer": "Blood smear",
    "enrich": "Smear findings in ITP are beyond the slides."
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Platelets 9,000, everything else normal. Diagnosis?",
    "ev": "She had a cold three weeks ago.",
    "hints": [
     "Isolated low platelets.",
     "After a virus.",
     "Well child.",
     "No big spleen.",
     "Antibodies against platelets."
    ],
    "key": 2,
    "why": "Isolated thrombocytopenia in a well child after a viral illness: immune thrombocytopenia.",
    "contenders": [
     [
      "Immune thrombocytopenia",
      "Isolated, post-viral."
     ],
     [
      "Acute myeloid leukaemia",
      "Blasts, other cytopenias."
     ],
     [
      "Disseminated intravascular coagulation",
      "Sick, abnormal clotting."
     ],
     [
      "Von Willebrand disease",
      "Mucosal bleeding too, but platelets normal."
     ]
    ],
    "src": [
     [
      "hemato1-platelets",
      "Thrombocytopenia and thrombocytosis",
      1
     ]
    ],
    "answer": "Immune thrombocytopenia"
   },
   {
    "id": "h",
    "label": "Clotting",
    "list": "test",
    "q": "Which test is normal in ITP but long in haemophilia?",
    "ev": "No joint swelling.",
    "hints": [
     "Clotting factors.",
     "Normal when only platelets are low.",
     "aPTT long in haemophilia.",
     "PT and aPTT.",
     "Separates primary from secondary haemostasis."
    ],
    "key": 2,
    "why": "Petechiae and mucosal bleeding mean primary haemostasis. The coagulation screen (PT, aPTT) stays normal in ITP but the aPTT is long in haemophilia.",
    "contenders": [
     [
      "Coagulation screen",
      "Normal in ITP."
     ],
     [
      "VWF antigen and activity",
      "Second line, for normal platelets."
     ],
     [
      "Reticulocyte count",
      "Red cells."
     ],
     [
      "Osmotic fragility test",
      "Spherocytosis."
     ]
    ],
    "src": [
     [
      "hemato1-primary",
      "Primary haemostasis",
      1
     ],
     [
      "hemato1-bleeding",
      "Approach to the bleeding patient",
      1
     ]
    ],
    "answer": "Coagulation screen"
   },
   {
    "id": "m",
    "label": "Mechanism",
    "list": "ig",
    "q": "Antibodies coat her platelets and the spleen removes them. Which class mainly?",
    "ev": "The child of a mother with ITP can be affected at birth.",
    "hints": [
     "Opsonises platelets.",
     "Recognised by Fc receptors on splenic macrophages.",
     "Crosses the placenta.",
     "The main serum class.",
     "Gamma."
    ],
    "key": 2,
    "why": "IgG autoantibodies coat platelets, which splenic macrophages remove through Fc receptors. IgG crosses the placenta.",
    "contenders": [
     [
      "IgG",
      "Opsonises, crosses placenta."
     ],
     [
      "IgM",
      "Pentamer, does not cross."
     ],
     [
      "IgE",
      "Allergy."
     ],
     [
      "IgA",
      "Mucosa."
     ]
    ],
    "src": [
     [
      "immuno1-immunoglobulins",
      "Immunoglobulins and antibody functions",
      1
     ]
    ],
    "answer": "IgG"
   }
  ],
  "n": 34
 },
 {
  "title": "Heavy periods and nosebleeds",
  "who": "Woman, 19",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "84"
   ],
   [
    "BP",
    "112/70"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Heavy periods since her first one. Long nosebleeds as a child. She bled for hours after a tooth extraction. Her mother bruises easily.",
  "dx": "Von Willebrand disease type 1",
  "outcome": "Desmopressin before dental work. Tranexamic acid and hormonal treatment for her periods.",
  "takeaways": [
   "Mucosal bleeding in a young woman, with a family history: von Willebrand disease.",
   "VWF bridges collagen to platelet GPIb and carries factor VIII.",
   "Platelet count is normal. APTT may be long."
  ],
  "stages": [
   {
    "id": "t",
    "label": "First test",
    "list": "test",
    "q": "Platelets 245,000. Which screening test next?",
    "ev": "You check clotting.",
    "hints": [
     "Fibrinogen.",
     "First line in bleeding.",
     "aPTT can be long here.",
     "PT and aPTT.",
     "Factor VIII low too."
    ],
    "key": 2,
    "why": "First line: blood count, PT, aPTT and fibrinogen. The aPTT can be prolonged because VWF carries factor VIII.",
    "contenders": [
     [
      "Coagulation screen",
      "First line."
     ],
     [
      "Blood smear",
      "Platelets normal."
     ],
     [
      "Haemoglobin electrophoresis",
      "No."
     ],
     [
      "Osmotic fragility test",
      "No."
     ]
    ],
    "src": [
     [
      "hemato1-bleeding",
      "Approach to the bleeding patient",
      1
     ]
    ],
    "answer": "Coagulation screen"
   },
   {
    "id": "v",
    "label": "Second line",
    "list": "test",
    "q": "Which test confirms the suspicion?",
    "ev": "Second line.",
    "hints": [
     "Measures the factor itself.",
     "And how well it works.",
     "Second-line test.",
     "Low in type 1.",
     "Bridges collagen and platelets."
    ],
    "key": 2,
    "why": "VWF antigen and activity are the second-line tests. Both are low in type 1 von Willebrand disease.",
    "contenders": [
     [
      "VWF antigen and activity",
      "Confirms it."
     ],
     [
      "Bone marrow aspirate",
      "No."
     ],
     [
      "Direct antiglobulin test",
      "Immune haemolysis."
     ],
     [
      "Reticulocyte count",
      "Red cells."
     ]
    ],
    "src": [
     [
      "hemato1-bleeding",
      "Approach to the bleeding patient",
      1
     ]
    ],
    "answer": "VWF antigen and activity"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "VWF 28%. Diagnosis?",
    "ev": "Her mother is low too.",
    "hints": [
     "Mucosal bleeding.",
     "Heavy periods.",
     "Normal platelet count.",
     "Low VWF.",
     "The commonest inherited bleeding disorder."
    ],
    "key": 3,
    "why": "Mucosal bleeding with a low VWF: von Willebrand disease, the commonest inherited bleeding disorder.",
    "contenders": [
     [
      "Von Willebrand disease",
      "Low VWF."
     ],
     [
      "Acute myeloid leukaemia",
      "Blasts and low counts."
     ],
     [
      "Immune thrombocytopenia",
      "Low platelets."
     ],
     [
      "Disseminated intravascular coagulation",
      "Acute illness."
     ]
    ],
    "src": [
     [
      "hemato1-primary",
      "Primary haemostasis",
      1
     ]
    ],
    "answer": "Von Willebrand disease"
   },
   {
    "id": "i",
    "label": "Inheritance",
    "list": "inh",
    "q": "How is type 1 usually inherited?",
    "ev": "Her mother has it.",
    "hints": [
     "Mother affected.",
     "Women and men.",
     "One copy is enough.",
     "Every generation.",
     "Variable severity."
    ],
    "key": 0,
    "why": "Type 1 von Willebrand disease is usually autosomal dominant with variable severity.",
    "contenders": [
     [
      "Autosomal dominant",
      "Mother and daughter."
     ],
     [
      "X-linked recessive",
      "Haemophilia."
     ],
     [
      "Autosomal recessive",
      "Type 3."
     ],
     [
      "Mitochondrial",
      "No."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ],
     [
      "hemato1-primary",
      "Primary haemostasis",
      1
     ]
    ],
    "answer": "Autosomal dominant",
    "enrich": "Inheritance of von Willebrand types is beyond the course."
   },
   {
    "id": "a",
    "label": "Anaemia",
    "list": "dx",
    "q": "Hb 10.2, MCV 72, ferritin 6. Why?",
    "ev": "From the heavy periods.",
    "hints": [
     "Small cells.",
     "Low ferritin.",
     "Chronic blood loss.",
     "Heavy periods.",
     "Stores empty."
    ],
    "key": 1,
    "why": "Chronic menstrual blood loss emptied her iron stores: iron-deficiency anaemia.",
    "contenders": [
     [
      "Iron-deficiency anaemia",
      "Blood loss."
     ],
     [
      "Pernicious anaemia",
      "Large cells."
     ],
     [
      "Haemolytic anaemia",
      "High reticulocytes."
     ],
     [
      "Folate deficiency",
      "Large cells."
     ]
    ],
    "src": [
     [
      "hemato1-iron",
      "Iron metabolism",
      1
     ]
    ],
    "answer": "Iron-deficiency anaemia"
   }
  ],
  "n": 35
 },
 {
  "title": "Fever during the transfusion",
  "who": "Man, 67",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "124"
   ],
   [
    "BP",
    "82/50"
   ],
   [
    "RR",
    "24"
   ],
   [
    "SpO₂",
    "95%"
   ],
   [
    "T",
    "38.9"
   ]
  ],
  "line": "Ten minutes into a blood transfusion after hip surgery: chills, back pain, a burning arm, then low blood pressure. His urine turns red. The bag was meant for the patient in the next bed.",
  "dx": "Acute haemolytic transfusion reaction from ABO incompatibility",
  "outcome": "Transfusion stopped, fluids, close kidney monitoring. He recovered. The error was reported.",
  "takeaways": [
   "Fever, back pain and low blood pressure minutes into a transfusion: stop it at once.",
   "Preformed anti-A or anti-B destroys the donor cells in the vessels.",
   "Bedside identity checks prevent it."
  ],
  "stages": [
   {
    "id": "a",
    "label": "Act",
    "list": "act",
    "q": "What do you do first?",
    "ev": "The bag is still running.",
    "hints": [
     "Do not wait.",
     "Stop what is going in.",
     "Keep the line open with saline.",
     "Check the patient and bag identity.",
     "Call the doctor and blood bank."
    ],
    "key": 1,
    "why": "Stop the transfusion at once, keep the vein open with saline, support the circulation, check identities and alert the blood bank.",
    "contenders": [
     [
      "Stop the transfusion",
      "First, always."
     ],
     [
      "Two large IV lines and fluids",
      "Next, after stopping the blood."
     ],
     [
      "Wait for the haemoglobin result",
      "Dangerous delay."
     ],
     [
      "Slow the transfusion and give paracetamol",
      "This is not a mild fever reaction."
     ]
    ],
    "src": [
     [
      "hemato1-transfusion",
      "Blood groups and transfusion",
      1
     ]
    ],
    "answer": "Stop the transfusion",
    "enrich": "The bedside steps of a transfusion reaction are beyond the slides."
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What happened?",
    "ev": "He is group O. The bag was group A.",
    "hints": [
     "Minutes after starting.",
     "Fever, back pain.",
     "Red urine.",
     "Low blood pressure.",
     "Wrong patient's bag."
    ],
    "key": 4,
    "why": "Fever, back pain, shock and haemoglobinuria minutes into a transfusion with a group mismatch: an acute haemolytic transfusion reaction.",
    "contenders": [
     [
      "Acute haemolytic transfusion reaction",
      "ABO mismatch."
     ],
     [
      "Anaphylaxis",
      "Rash, wheeze, no haemoglobinuria."
     ],
     [
      "Sepsis",
      "Slower."
     ],
     [
      "Acute left heart failure",
      "Volume overload, crackles."
     ]
    ],
    "src": [
     [
      "hemato1-transfusion",
      "Blood groups and transfusion",
      1
     ]
    ],
    "answer": "Acute haemolytic transfusion reaction"
   },
   {
    "id": "g",
    "label": "Group",
    "list": "abo",
    "q": "His plasma contains anti-A and anti-B. Which is his blood group?",
    "ev": "Natural antibodies, without prior transfusion.",
    "hints": [
     "Natural antibodies against both A and B.",
     "So his cells carry neither antigen.",
     "IgM mostly.",
     "Can receive only his own group of red cells.",
     "Universal red cell donor."
    ],
    "key": 1,
    "why": "Group O people have no A or B antigens and natural anti-A and anti-B. They can only receive group O red cells.",
    "contenders": [
     [
      "Group O",
      "Anti-A and anti-B."
     ],
     [
      "Group AB",
      "No antibodies."
     ],
     [
      "Group A",
      "Anti-B only."
     ],
     [
      "Group B",
      "Anti-A only."
     ]
    ],
    "src": [
     [
      "hemato1-transfusion",
      "Blood groups and transfusion",
      1
     ]
    ],
    "answer": "Group O"
   },
   {
    "id": "i",
    "label": "Antibody",
    "list": "ig",
    "q": "Which class are the natural anti-A antibodies?",
    "ev": "They fix complement strongly.",
    "hints": [
     "Strong complement activation.",
     "Natural, without prior exposure.",
     "Does not cross the placenta.",
     "Pentamer.",
     "Destroys cells inside vessels."
    ],
    "key": 3,
    "why": "Natural anti-A and anti-B are mostly IgM pentamers that fix complement and lyse red cells inside the vessels.",
    "contenders": [
     [
      "IgM",
      "Pentamer, complement."
     ],
     [
      "IgG",
      "Crosses placenta, rhesus."
     ],
     [
      "IgE",
      "Allergy."
     ],
     [
      "IgA",
      "Mucosa."
     ]
    ],
    "src": [
     [
      "hemato1-transfusion",
      "Blood groups and transfusion",
      1
     ],
     [
      "immuno1-complement",
      "The complement system",
      1
     ]
    ],
    "answer": "IgM"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test shows antibodies on his red cells after the reaction?",
    "ev": "Done on a fresh sample.",
    "hints": [
     "Detects antibody on red cells.",
     "Positive after immune haemolysis.",
     "Direct.",
     "Coombs.",
     "Also used in haemolytic disease of the newborn."
    ],
    "key": 3,
    "why": "The direct antiglobulin (Coombs) test detects antibody or complement on red cells after immune haemolysis.",
    "contenders": [
     [
      "Direct antiglobulin test",
      "Antibody on cells."
     ],
     [
      "Osmotic fragility test",
      "Spherocytosis."
     ],
     [
      "Haemoglobin electrophoresis",
      "Hb types."
     ],
     [
      "Coagulation screen",
      "Clotting, though DIC can follow."
     ]
    ],
    "src": [
     [
      "hemato1-transfusion",
      "Blood groups and transfusion",
      1
     ],
     [
      "immuno1-testing",
      "Immunological testing: diagnostic techniques",
      1
     ]
    ],
    "answer": "Direct antiglobulin test"
   }
  ],
  "n": 36
 },
 {
  "title": "Lymph nodes on a routine check",
  "who": "Man, 72",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "78"
   ],
   [
    "BP",
    "136/82"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Routine blood test: white cells 38,000/mm³, mostly small mature lymphocytes. Painless rubbery nodes in his neck and armpits. Two chest infections this winter.",
  "dx": "Chronic lymphocytic leukaemia (CLL)",
  "outcome": "Watch and wait. Vaccinations. Treatment started years later when the counts fell.",
  "takeaways": [
   "A high count of small mature lymphocytes in an older adult: CLL.",
   "Smudge cells on the smear. Immunophenotyping confirms CD5+ B cells.",
   "Low immunoglobulins cause infections."
  ],
  "stages": [
   {
    "id": "s",
    "label": "Smear",
    "list": "test",
    "q": "Which test first looks at these cells?",
    "ev": "Small, mature lymphocytes.",
    "hints": [
     "Morphology.",
     "Small mature lymphocytes.",
     "Smudge cells that break on the slide.",
     "No blasts.",
     "Simple."
    ],
    "key": 2,
    "why": "The smear shows small mature lymphocytes and smudge cells.",
    "contenders": [
     [
      "Blood smear",
      "Smudge cells."
     ],
     [
      "Bone marrow aspirate",
      "Not needed first."
     ],
     [
      "Haemoglobin electrophoresis",
      "Hb types."
     ],
     [
      "Coagulation screen",
      "Clotting."
     ]
    ],
    "src": [
     [
      "hemato1-wbc-2",
      "White blood cells, part II: monocytes and lymphocytes",
      1
     ]
    ],
    "answer": "Blood smear",
    "enrich": "Smudge cells are beyond the slides."
   },
   {
    "id": "i",
    "label": "Confirm",
    "list": "test",
    "q": "Which test proves they are one clone?",
    "ev": "Surface markers.",
    "hints": [
     "Surface CD markers.",
     "B cells that also carry CD5.",
     "One light chain only.",
     "Flow cytometry.",
     "Clonal."
    ],
    "key": 1,
    "why": "Immunophenotyping shows clonal B cells expressing CD5, typical of CLL.",
    "contenders": [
     [
      "Immunophenotyping",
      "CD5+ B clone."
     ],
     [
      "Monospot test",
      "EBV."
     ],
     [
      "Direct antiglobulin test",
      "Haemolysis."
     ],
     [
      "Reticulocyte count",
      "Red cells."
     ]
    ],
    "src": [
     [
      "hemato1-wbc-2",
      "White blood cells, part II: monocytes and lymphocytes",
      1
     ]
    ],
    "answer": "Immunophenotyping"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "CD5+ B lymphocytes over 5,000/mm³. Diagnosis?",
    "ev": "He feels well.",
    "hints": [
     "Older adult.",
     "Lymphocytosis.",
     "Painless nodes.",
     "CD5+ B cells.",
     "Slow course."
    ],
    "key": 3,
    "why": "A clonal CD5+ B lymphocytosis over 5,000/mm³ in an older adult: chronic lymphocytic leukaemia.",
    "contenders": [
     [
      "Chronic lymphocytic leukaemia",
      "CD5+ B clone."
     ],
     [
      "Infectious mononucleosis",
      "Young, atypical reactive cells."
     ],
     [
      "Acute myeloid leukaemia",
      "Blasts, acute."
     ],
     [
      "Hodgkin lymphoma",
      "Nodes, but no blood lymphocytosis."
     ]
    ],
    "src": [
     [
      "hemato1-wbc-2",
      "White blood cells, part II: monocytes and lymphocytes",
      1
     ],
     [
      "hemato1-lymphadenopathy",
      "Lymphadenopathy",
      1
     ]
    ],
    "answer": "Chronic lymphocytic leukaemia"
   },
   {
    "id": "n",
    "label": "Another patient",
    "list": "dx",
    "q": "A 22-year-old with painless rubbery neck nodes, night sweats, weight loss and itching. Lymphocytes normal in blood. Which lymphoma must a node biopsy look for?",
    "ev": "The chest X-ray shows mediastinal nodes.",
    "hints": [
     "Young adult.",
     "Painless nodes.",
     "Night sweats, weight loss.",
     "Itching.",
     "Blood normal."
    ],
    "key": 3,
    "why": "Painless nodes with B symptoms in a young adult and normal blood: Hodgkin lymphoma until a node biopsy says otherwise.",
    "contenders": [
     [
      "Hodgkin lymphoma",
      "Node biopsy."
     ],
     [
      "Chronic lymphocytic leukaemia",
      "Older, blood lymphocytosis."
     ],
     [
      "Infectious mononucleosis",
      "Sore throat, tender nodes."
     ],
     [
      "Pulmonary tuberculosis",
      "Not a lymphoma, though the biopsy also looks for TB."
     ]
    ],
    "src": [
     [
      "hemato1-lymphadenopathy",
      "Lymphadenopathy",
      1
     ]
    ],
    "answer": "Hodgkin lymphoma"
   },
   {
    "id": "ig",
    "label": "Infections",
    "list": "ig",
    "q": "Which antibody class fights his chest infections most?",
    "ev": "He has had two pneumonias.",
    "hints": [
     "Most abundant in serum.",
     "Opsonises bacteria.",
     "Memory responses.",
     "Low in CLL.",
     "Gamma."
    ],
    "key": 2,
    "why": "Low IgG (hypogammaglobulinaemia) in CLL leaves patients open to bacterial chest infections.",
    "contenders": [
     [
      "IgG",
      "Opsonises, main serum class."
     ],
     [
      "IgE",
      "Allergy, parasites."
     ],
     [
      "IgD",
      "B-cell receptor."
     ],
     [
      "IgM",
      "Early response."
     ]
    ],
    "src": [
     [
      "immuno1-immunoglobulins",
      "Immunoglobulins and antibody functions",
      1
     ]
    ],
    "answer": "IgG"
   }
  ],
  "n": 37
 },
 {
  "title": "Sore throat and exhausted",
  "who": "Man, 18",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "96"
   ],
   [
    "BP",
    "118/72"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "38.6"
   ]
  ],
  "line": "A week of sore throat, fever and huge tiredness. Swollen tender nodes at the back of his neck. His girlfriend had the same last month. Prescribed amoxicillin by a friend, then a rash.",
  "dx": "Infectious mononucleosis (EBV)",
  "outcome": "Rest. No contact sport for a month because of the spleen. Better in three weeks, tired for longer.",
  "takeaways": [
   "Sore throat, fever, posterior neck nodes and fatigue in a teenager: glandular fever.",
   "Atypical lymphocytes (activated T cells) and a positive monospot.",
   "Splenic rupture is a rare but serious risk: avoid contact sport."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is your leading diagnosis?",
    "ev": "The spleen tip is felt.",
    "hints": [
     "Teenager.",
     "Sore throat with exudate.",
     "Posterior neck nodes.",
     "Big tiredness.",
     "Spread by kissing."
    ],
    "key": 3,
    "why": "Fever, exudative pharyngitis, posterior cervical nodes, fatigue and splenomegaly in a teenager: infectious mononucleosis.",
    "contenders": [
     [
      "Infectious mononucleosis",
      "Classic triad."
     ],
     [
      "Chronic lymphocytic leukaemia",
      "Older."
     ],
     [
      "Influenza",
      "Cough, no nodes."
     ],
     [
      "Hodgkin lymphoma",
      "No sore throat."
     ]
    ],
    "src": [
     [
      "viro1-herpesviruses",
      "Herpesviruses",
      1
     ],
     [
      "hemato1-lymphadenopathy",
      "Lymphadenopathy",
      1
     ]
    ],
    "answer": "Infectious mononucleosis"
   },
   {
    "id": "v",
    "label": "Virus",
    "list": "virus",
    "q": "Which virus?",
    "ev": "A herpesvirus.",
    "hints": [
     "A herpesvirus.",
     "Infects B cells.",
     "Through saliva.",
     "Stays for life.",
     "Linked to some lymphomas."
    ],
    "key": 1,
    "why": "Epstein-Barr virus infects B cells via saliva and persists for life.",
    "contenders": [
     [
      "Epstein-Barr virus",
      "B cells, saliva."
     ],
     [
      "Cytomegalovirus",
      "Similar picture, but no sore throat."
     ],
     [
      "Herpes simplex virus",
      "Cold sores."
     ],
     [
      "Influenza A virus",
      "Respiratory."
     ]
    ],
    "src": [
     [
      "viro1-herpesviruses",
      "Herpesviruses",
      1
     ]
    ],
    "answer": "Epstein-Barr virus"
   },
   {
    "id": "s",
    "label": "Smear",
    "list": "test",
    "q": "Lymphocytes 62%, many large with abundant cytoplasm. Which test showed that?",
    "ev": "They hug the red cells.",
    "hints": [
     "Morphology.",
     "Large activated lymphocytes.",
     "T cells reacting to infected B cells.",
     "Not leukaemia.",
     "Atypical."
    ],
    "key": 2,
    "why": "The smear shows atypical lymphocytes: activated cytotoxic T cells responding to infected B cells.",
    "contenders": [
     [
      "Blood smear",
      "Atypical lymphocytes."
     ],
     [
      "Immunophenotyping",
      "Clonality, not needed here."
     ],
     [
      "Bone marrow aspirate",
      "Not needed."
     ],
     [
      "Osmotic fragility test",
      "No."
     ]
    ],
    "src": [
     [
      "hemato1-wbc-2",
      "White blood cells, part II: monocytes and lymphocytes",
      1
     ],
     [
      "viro1-herpesviruses",
      "Herpesviruses",
      1
     ]
    ],
    "answer": "Blood smear"
   },
   {
    "id": "m",
    "label": "Confirm",
    "list": "test",
    "q": "Which quick test confirms it?",
    "ev": "Heterophile antibodies.",
    "hints": [
     "Antibodies that agglutinate animal red cells.",
     "Quick card test.",
     "Positive in most teenagers.",
     "May be negative in young children.",
     "Paul-Bunnell."
    ],
    "key": 4,
    "why": "The monospot (Paul-Bunnell) test detects heterophile antibodies. EBV-specific serology confirms in doubtful cases.",
    "contenders": [
     [
      "Monospot test",
      "Heterophile antibodies."
     ],
     [
      "Direct antiglobulin test",
      "Antibodies on red cells."
     ],
     [
      "Blood cultures",
      "Bacteria."
     ],
     [
      "HIV test",
      "A differential, but not this test."
     ]
    ],
    "src": [
     [
      "viro1-herpesviruses",
      "Herpesviruses",
      1
     ]
    ],
    "answer": "Monospot test",
    "enrich": "The monospot test is beyond the slides."
   },
   {
    "id": "r",
    "label": "Spleen",
    "list": "dx",
    "q": "He wants to play rugby next week. What is the danger?",
    "ev": "His spleen is enlarged.",
    "hints": [
     "Spleen enlarged and soft.",
     "Under the left ribs.",
     "A blow can tear it.",
     "Bleeding into the abdomen.",
     "Avoid contact sport for weeks."
    ],
    "key": 4,
    "why": "A soft enlarged spleen can rupture with minor trauma: avoid contact sport for at least 3 to 4 weeks.",
    "contenders": [
     [
      "Splenic rupture",
      "Avoid contact sport."
     ],
     [
      "Pneumothorax",
      "Lungs."
     ],
     [
      "Appendicitis",
      "No link."
     ],
     [
      "Rib fracture",
      "Not the risk here."
     ]
    ],
    "src": [
     [
      "anat2-spleen",
      "The spleen",
      1
     ],
     [
      "hemato1-splenomegaly",
      "Splenomegaly",
      1
     ]
    ],
    "answer": "Splenic rupture",
    "enrich": "Splenic rupture in mononucleosis is beyond the slides."
   }
  ],
  "n": 38
 },
 {
  "title": "Bleeding from every line",
  "who": "Woman, 63",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "128"
   ],
   [
    "BP",
    "78/44"
   ],
   [
    "RR",
    "28"
   ],
   [
    "SpO₂",
    "93%"
   ],
   [
    "T",
    "39.6"
   ]
  ],
  "line": "In intensive care with E. coli sepsis from a kidney infection. Now oozing blood from drip sites and her gums, with purple patches on the skin.",
  "dx": "Disseminated intravascular coagulation from Gram-negative sepsis",
  "outcome": "Antibiotics and treatment of the sepsis, platelets, plasma and fibrinogen. She survived.",
  "takeaways": [
   "Bleeding from many sites in a very sick patient: think DIC.",
   "Low platelets, long PT and aPTT, low fibrinogen, high D-dimers.",
   "Treat the cause. Replace what is consumed."
  ],
  "stages": [
   {
    "id": "s",
    "label": "Cause",
    "list": "dx",
    "q": "What drives her illness?",
    "ev": "Fever, low pressure, kidney infection.",
    "hints": [
     "Infection.",
     "Low blood pressure.",
     "Fast heart and breathing.",
     "Organ failure.",
     "Bacteria in the blood."
    ],
    "key": 4,
    "why": "A dysregulated response to infection with organ dysfunction and low blood pressure: sepsis.",
    "contenders": [
     [
      "Sepsis",
      "Infection, organ failure."
     ],
     [
      "Anaphylaxis",
      "Allergen."
     ],
     [
      "Acute haemolytic transfusion reaction",
      "No transfusion."
     ],
     [
      "Acute left heart failure",
      "Pump."
     ]
    ],
    "src": [
     [
      "immuno1-inflammation",
      "The inflammatory response",
      1
     ],
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "Sepsis"
   },
   {
    "id": "g",
    "label": "Germ",
    "list": "germ",
    "q": "The urine and blood grow a Gram-negative rod that ferments lactose. Which?",
    "ev": "From a kidney infection.",
    "hints": [
     "Gram-negative bacillus.",
     "Lactose fermenter.",
     "Commonest cause of urinary infections.",
     "Lives in the gut.",
     "Endotoxin in its wall."
    ],
    "key": 2,
    "why": "Escherichia coli, the commonest urinary pathogen. Its endotoxin triggers sepsis and coagulation.",
    "contenders": [
     [
      "Escherichia coli",
      "Urinary, endotoxin."
     ],
     [
      "Staphylococcus aureus",
      "Gram-positive."
     ],
     [
      "Streptococcus pneumoniae",
      "Gram-positive."
     ],
     [
      "Neisseria meningitidis",
      "Diplococcus."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "Escherichia coli"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which tests show the clotting problem?",
    "ev": "Platelets are 32,000.",
    "hints": [
     "PT.",
     "aPTT.",
     "Fibrinogen.",
     "Both long, fibrinogen low.",
     "Factors consumed."
    ],
    "key": 3,
    "why": "PT and aPTT are prolonged and fibrinogen low because clotting factors are consumed. D-dimers are high.",
    "contenders": [
     [
      "Coagulation screen",
      "Consumed factors."
     ],
     [
      "VWF antigen and activity",
      "Not the issue."
     ],
     [
      "Haemoglobin electrophoresis",
      "No."
     ],
     [
      "Osmotic fragility test",
      "No."
     ]
    ],
    "src": [
     [
      "hemato1-bleeding",
      "Approach to the bleeding patient",
      1
     ],
     [
      "hemato1-coagulation",
      "Coagulation (secondary haemostasis)",
      1
     ]
    ],
    "answer": "Coagulation screen"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Low platelets, long PT and aPTT, low fibrinogen, high D-dimers. Diagnosis?",
    "ev": "Fragmented red cells on the smear.",
    "hints": [
     "Clots form everywhere.",
     "Platelets and factors used up.",
     "Then bleeding.",
     "Fibrin breakdown products high.",
     "Triggered by sepsis."
    ],
    "key": 1,
    "why": "Widespread clotting consumes platelets and factors, then bleeding follows: disseminated intravascular coagulation.",
    "contenders": [
     [
      "Disseminated intravascular coagulation",
      "Consumption."
     ],
     [
      "Immune thrombocytopenia",
      "Platelets only, clotting normal."
     ],
     [
      "Acute myeloid leukaemia",
      "Blasts. Can cause DIC itself."
     ],
     [
      "Von Willebrand disease",
      "Mild, inherited."
     ]
    ],
    "src": [
     [
      "hemato1-platelets",
      "Thrombocytopenia and thrombocytosis",
      1
     ]
    ],
    "answer": "Disseminated intravascular coagulation"
   },
   {
    "id": "f",
    "label": "Smear",
    "list": "test",
    "q": "Which test shows red cell fragments?",
    "ev": "Cut by fibrin strands.",
    "hints": [
     "A slide.",
     "Fragmented red cells.",
     "Schistocytes.",
     "Cut by fibrin in small vessels.",
     "Microangiopathic."
    ],
    "key": 2,
    "why": "The smear shows schistocytes, red cells cut by fibrin strands in small vessels.",
    "contenders": [
     [
      "Blood smear",
      "Schistocytes."
     ],
     [
      "Reticulocyte count",
      "Marrow response."
     ],
     [
      "Direct antiglobulin test",
      "Negative here."
     ],
     [
      "Immunophenotyping",
      "Lymphocytes."
     ]
    ],
    "src": [
     [
      "hemato1-cbc",
      "The complete blood count",
      1
     ]
    ],
    "answer": "Blood smear"
   }
  ],
  "n": 39
 },
 {
  "title": "Joints after a sore throat",
  "who": "Boy, 11",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "112"
   ],
   [
    "BP",
    "108/66"
   ],
   [
    "RR",
    "20"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "38.4"
   ]
  ],
  "line": "Three weeks ago, a sore throat with fever that he never had treated. Now his knees, then his ankles, swell and hurt one after another. A new murmur at the apex.",
  "dx": "Acute rheumatic fever after untreated group A streptococcal pharyngitis",
  "outcome": "Penicillin, anti-inflammatory treatment, and monthly penicillin injections for years to prevent recurrences.",
  "takeaways": [
   "A sore throat left untreated can be followed weeks later by rheumatic fever.",
   "Antibodies against streptococcal M protein cross-react with heart, joints and brain (molecular mimicry).",
   "Ten days of penicillin for strep throat prevents it."
  ],
  "stages": [
   {
    "id": "p",
    "label": "The throat",
    "list": "dx",
    "q": "What was the sore throat three weeks ago?",
    "ev": "His sister has the same now: fever, exudate on the tonsils, tender neck nodes, no cough.",
    "hints": [
     "Fever.",
     "Exudate on the tonsils.",
     "Tender front neck nodes.",
     "No cough.",
     "School-age child."
    ],
    "key": 3,
    "why": "Fever, tonsillar exudate, tender anterior cervical nodes and no cough in a child: likely streptococcal pharyngitis.",
    "contenders": [
     [
      "Streptococcal pharyngitis",
      "Exudate, no cough."
     ],
     [
      "Infectious mononucleosis",
      "Teenager, posterior nodes, fatigue."
     ],
     [
      "Influenza",
      "Cough, aches."
     ],
     [
      "Epiglottitis",
      "Drooling, toxic, stridor."
     ]
    ],
    "src": [
     [
      "bacterio1-pyogenes",
      "Streptococcus pyogenes",
      1
     ]
    ],
    "answer": "Streptococcal pharyngitis"
   },
   {
    "id": "s",
    "label": "Swab",
    "list": "test",
    "q": "Which test confirms strep in his sister's throat?",
    "ev": "Before antibiotics.",
    "hints": [
     "From the tonsils.",
     "Rapid antigen test or culture.",
     "Beta-haemolytic colonies.",
     "Bacitracin sensitive.",
     "Group A."
    ],
    "key": 1,
    "why": "A throat swab with a rapid antigen test or culture identifies group A streptococcus.",
    "contenders": [
     [
      "Throat swab",
      "Confirms the germ."
     ],
     [
      "Antistreptolysin O",
      "Shows past infection, not current throat."
     ],
     [
      "Blood cultures",
      "Rarely positive."
     ],
     [
      "Monospot test",
      "EBV."
     ]
    ],
    "src": [
     [
      "bacterio1-pyogenes",
      "Streptococcus pyogenes",
      1
     ]
    ],
    "answer": "Throat swab"
   },
   {
    "id": "g",
    "label": "Germ",
    "list": "germ",
    "q": "Gram-positive cocci in chains, beta-haemolytic, bacitracin sensitive. Which germ?",
    "ev": "Catalase negative.",
    "hints": [
     "Gram-positive.",
     "Chains.",
     "Catalase negative.",
     "Complete haemolysis.",
     "Lancefield group A."
    ],
    "key": 3,
    "why": "Beta-haemolytic, bacitracin-sensitive, catalase-negative cocci in chains: Streptococcus pyogenes, group A.",
    "contenders": [
     [
      "Streptococcus pyogenes",
      "Group A."
     ],
     [
      "Streptococcus pneumoniae",
      "Alpha-haemolytic diplococci."
     ],
     [
      "Staphylococcus aureus",
      "Clusters, catalase positive."
     ],
     [
      "Viridans streptococci",
      "Alpha-haemolytic, mouth."
     ]
    ],
    "src": [
     [
      "bacterio1-pyogenes",
      "Streptococcus pyogenes",
      1
     ]
    ],
    "answer": "Streptococcus pyogenes"
   },
   {
    "id": "r",
    "label": "Now",
    "list": "dx",
    "q": "Migrating arthritis, a new murmur and fever, three weeks later. Diagnosis?",
    "ev": "His ASO is very high.",
    "hints": [
     "Weeks after an untreated strep throat.",
     "Large joints, one after another.",
     "Carditis: new murmur.",
     "Fever.",
     "Antibodies cross-react."
    ],
    "key": 4,
    "why": "Migratory polyarthritis and carditis weeks after untreated strep pharyngitis: acute rheumatic fever.",
    "contenders": [
     [
      "Rheumatic fever",
      "Post-strep, joints and heart."
     ],
     [
      "Septic arthritis",
      "One hot joint, does not migrate."
     ],
     [
      "Infective endocarditis",
      "Bacteria on the valve, positive cultures."
     ],
     [
      "Rheumatoid arthritis",
      "Small joints, adults, chronic."
     ]
    ],
    "src": [
     [
      "bacterio1-pyogenes",
      "Streptococcus pyogenes",
      1
     ]
    ],
    "answer": "Rheumatic fever"
   },
   {
    "id": "a",
    "label": "Antibody",
    "list": "test",
    "q": "Which blood test shows a recent strep infection?",
    "ev": "The throat swab is now negative.",
    "hints": [
     "Antibodies.",
     "Against a streptococcal toxin.",
     "Rise weeks after infection.",
     "High in rheumatic fever.",
     "ASO."
    ],
    "key": 2,
    "why": "A raised antistreptolysin O (or anti-DNase B) titre shows a recent streptococcal infection.",
    "contenders": [
     [
      "Antistreptolysin O",
      "Recent strep."
     ],
     [
      "Throat swab",
      "Often negative by now."
     ],
     [
      "Blood cultures",
      "Sterile in rheumatic fever."
     ],
     [
      "IGRA",
      "Tuberculosis."
     ]
    ],
    "src": [
     [
      "bacterio1-pyogenes",
      "Streptococcus pyogenes",
      1
     ]
    ],
    "answer": "Antistreptolysin O"
   }
  ],
  "n": 40
 },
 {
  "title": "Cola-coloured urine",
  "who": "Boy, 7",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "92"
   ],
   [
    "BP",
    "138/90"
   ],
   [
    "RR",
    "20"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "Four weeks after infected scabs on his legs, his urine turned the colour of cola and his eyelids are puffy. He passes less urine.",
  "dx": "Post-streptococcal glomerulonephritis after impetigo",
  "outcome": "Salt and fluid restriction, a diuretic for his blood pressure. Full recovery in weeks.",
  "takeaways": [
   "Dark urine, swelling and high blood pressure weeks after a strep skin or throat infection: post-streptococcal glomerulonephritis.",
   "Immune complexes lodge in the glomeruli and activate complement.",
   "Unlike rheumatic fever, it also follows skin infections."
  ],
  "stages": [
   {
    "id": "s",
    "label": "Skin",
    "list": "dx",
    "q": "What were the crusts on his legs?",
    "ev": "Honey-coloured crusts, spreading.",
    "hints": [
     "Honey-coloured crusts.",
     "Children.",
     "Contagious.",
     "Strep or staph.",
     "Superficial skin."
    ],
    "key": 0,
    "why": "Honey-coloured crusts on a child's skin: impetigo, from Streptococcus pyogenes or Staphylococcus aureus.",
    "contenders": [
     [
      "Impetigo",
      "Honey crusts."
     ],
     [
      "Septic arthritis",
      "Joint, not skin."
     ],
     [
      "Mediterranean spotted fever",
      "Eschar, fever."
     ],
     [
      "Rheumatic fever",
      "Not a skin infection."
     ]
    ],
    "src": [
     [
      "bacterio1-pyogenes",
      "Streptococcus pyogenes",
      1
     ]
    ],
    "answer": "Impetigo"
   },
   {
    "id": "d",
    "label": "Kidneys",
    "list": "dx",
    "q": "Cola urine, puffy face, BP 138/90, red cell casts. Diagnosis?",
    "ev": "A strep infection a few weeks ago is likely.",
    "hints": [
     "Blood in the urine.",
     "Red cell casts.",
     "Swelling.",
     "High blood pressure.",
     "Weeks after a strep infection."
    ],
    "key": 4,
    "why": "Haematuria with casts, oedema and hypertension two weeks after a strep infection: post-streptococcal glomerulonephritis.",
    "contenders": [
     [
      "Post-streptococcal glomerulonephritis",
      "Nephritic, post-strep."
     ],
     [
      "Nephrotic syndrome",
      "Heavy protein, no blood."
     ],
     [
      "Pyelonephritis",
      "Fever, loin pain."
     ],
     [
      "Rheumatic fever",
      "Joints and heart, not kidneys."
     ]
    ],
    "src": [
     [
      "bacterio1-pyogenes",
      "Streptococcus pyogenes",
      1
     ],
     [
      "histo1-urinary",
      "Histology of the urinary system",
      1
     ]
    ],
    "answer": "Post-streptococcal glomerulonephritis"
   },
   {
    "id": "i",
    "label": "Mechanism",
    "list": "ig",
    "q": "Antigen-antibody complexes deposit in the glomeruli. Which antibody class makes most of them?",
    "ev": "They activate complement.",
    "hints": [
     "Main serum class.",
     "Forms immune complexes.",
     "Activates the classical pathway.",
     "Weeks after infection.",
     "Gamma."
    ],
    "key": 4,
    "why": "IgG immune complexes deposit in the glomeruli and activate complement (type III hypersensitivity). C3 falls.",
    "contenders": [
     [
      "IgG",
      "Immune complexes."
     ],
     [
      "IgE",
      "Allergy."
     ],
     [
      "IgA",
      "Mucosal, another nephritis."
     ],
     [
      "IgD",
      "B-cell receptor."
     ]
    ],
    "src": [
     [
      "immuno1-complement",
      "The complement system",
      1
     ],
     [
      "immuno1-immunoglobulins",
      "Immunoglobulins and antibody functions",
      1
     ]
    ],
    "answer": "IgG"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test shows the recent strep infection?",
    "ev": "The skin has healed.",
    "hints": [
     "Antibodies.",
     "Against a streptococcal enzyme.",
     "Rise over weeks.",
     "Better than ASO after a skin infection.",
     "Deoxyribonuclease."
    ],
    "key": 3,
    "why": "Antistreptococcal antibodies show the preceding infection. After impetigo, anti-DNase B is the better test, because ASO often stays low after skin infections.",
    "contenders": [
     [
      "Anti-DNase B",
      "Best after skin infection."
     ],
     [
      "Antistreptolysin O",
      "Often low after impetigo."
     ],
     [
      "Throat swab",
      "Nothing to swab now."
     ],
     [
      "Monospot test",
      "EBV."
     ]
    ],
    "src": [
     [
      "bacterio1-pyogenes",
      "Streptococcus pyogenes",
      1
     ]
    ],
    "answer": "Anti-DNase B"
   },
   {
    "id": "g",
    "label": "Germ",
    "list": "germ",
    "q": "Which germ was in his skin sores?",
    "ev": "Group A.",
    "hints": [
     "Gram-positive chains.",
     "Beta-haemolytic.",
     "Nephritogenic strains.",
     "Skin or throat.",
     "Group A."
    ],
    "key": 4,
    "why": "Nephritogenic strains of Streptococcus pyogenes from skin or throat cause post-streptococcal glomerulonephritis.",
    "contenders": [
     [
      "Streptococcus pyogenes",
      "Group A."
     ],
     [
      "Staphylococcus aureus",
      "Also causes impetigo, but not nephritis."
     ],
     [
      "Escherichia coli",
      "Gut, urinary."
     ],
     [
      "Streptococcus pneumoniae",
      "Lungs."
     ]
    ],
    "src": [
     [
      "bacterio1-pyogenes",
      "Streptococcus pyogenes",
      1
     ]
    ],
    "answer": "Streptococcus pyogenes"
   }
  ],
  "n": 41
 },
 {
  "title": "Drooling and leaning forward",
  "who": "Boy, 4",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "148"
   ],
   [
    "BP",
    "96/60"
   ],
   [
    "RR",
    "34"
   ],
   [
    "SpO₂",
    "93%"
   ],
   [
    "T",
    "39.8"
   ]
  ],
  "line": "High fever for 6 hours, can't swallow, drooling, a muffled voice. He sits leaning forward, chin up. Not vaccinated.",
  "dx": "Acute epiglottitis from Haemophilus influenzae type b",
  "outcome": "Kept calm, intubated in theatre by an expert, IV ceftriaxone. Recovered fully. Vaccination completed.",
  "takeaways": [
   "Sudden high fever, drooling and sitting forward in an unvaccinated child: epiglottitis.",
   "Do not examine the throat or lie him down: the airway can close.",
   "Hib vaccine has made it rare."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is your diagnosis?",
    "ev": "He has a soft stridor.",
    "hints": [
     "Very sudden, very high fever.",
     "Drooling, cannot swallow.",
     "Muffled voice.",
     "Sitting forward.",
     "Unvaccinated."
    ],
    "key": 3,
    "why": "Sudden high fever, drooling, dysphagia, muffled voice and tripod sitting in an unvaccinated child: acute epiglottitis.",
    "contenders": [
     [
      "Epiglottitis",
      "Drooling, toxic."
     ],
     [
      "Whooping cough",
      "Paroxysms, whoop, afebrile."
     ],
     [
      "Streptococcal pharyngitis",
      "Swallows, no stridor."
     ],
     [
      "Asthma",
      "Wheeze."
     ]
    ],
    "src": [
     [
      "bacterio1-haemophilus",
      "Haemophilus influenzae type b",
      1
     ]
    ],
    "answer": "Epiglottitis"
   },
   {
    "id": "a",
    "label": "Action",
    "list": "act",
    "q": "What do you do first?",
    "ev": "He is anxious on his mother's lap.",
    "hints": [
     "Do not lie him flat.",
     "Do not look in his throat.",
     "Do not start with needles.",
     "The airway can close suddenly.",
     "Intubation by an expert in theatre."
    ],
    "key": 3,
    "why": "Keep the child calm and upright and call the most experienced airway team. Examining the throat or upsetting him can close the airway.",
    "contenders": [
     [
      "Keep him calm and call for airway help",
      "Airway first."
     ],
     [
      "Two large IV lines and fluids",
      "Needles can upset him and close the airway."
     ],
     [
      "Wait for the haemoglobin result",
      "Dangerous delay."
     ],
     [
      "Abdominal CT first",
      "No role."
     ]
    ],
    "src": [
     [
      "bacterio1-haemophilus",
      "Haemophilus influenzae type b",
      1
     ]
    ],
    "answer": "Keep him calm and call for airway help",
    "enrich": "Airway management is beyond the slides."
   },
   {
    "id": "g",
    "label": "Germ",
    "list": "germ",
    "q": "Which germ?",
    "ev": "Blood culture grows small Gram-negative coccobacilli.",
    "hints": [
     "Gram-negative coccobacillus.",
     "PRP capsule.",
     "Needs X and V factors.",
     "Capsule type b.",
     "Vaccine-preventable."
    ],
    "key": 3,
    "why": "Haemophilus influenzae type b, with its PRP capsule, causes epiglottitis and meningitis in unvaccinated children.",
    "contenders": [
     [
      "Haemophilus influenzae type b",
      "Capsulated, type b."
     ],
     [
      "Streptococcus pneumoniae",
      "Gram-positive."
     ],
     [
      "Bordetella pertussis",
      "Whooping cough."
     ],
     [
      "Neisseria meningitidis",
      "Diplococcus."
     ]
    ],
    "src": [
     [
      "bacterio1-haemophilus",
      "Haemophilus influenzae type b",
      1
     ]
    ],
    "answer": "Haemophilus influenzae type b"
   },
   {
    "id": "r",
    "label": "Antibiotic",
    "list": "abx",
    "q": "Which IV antibiotic?",
    "ev": "Once the airway is safe.",
    "hints": [
     "IV.",
     "Third-generation cephalosporin.",
     "Covers beta-lactamase producers.",
     "Also for meningitis.",
     "Once daily."
    ],
    "key": 1,
    "why": "IV ceftriaxone covers Hib, including beta-lactamase producers.",
    "contenders": [
     [
      "IV ceftriaxone",
      "Covers Hib."
     ],
     [
      "Oral amoxicillin",
      "Oral, and beta-lactamase can destroy it."
     ],
     [
      "Oral azithromycin",
      "Not for invasive Hib."
     ],
     [
      "IV vancomycin",
      "Gram-positive only."
     ]
    ],
    "src": [
     [
      "bacterio1-haemophilus",
      "Haemophilus influenzae type b",
      1
     ]
    ],
    "answer": "IV ceftriaxone"
   },
   {
    "id": "v",
    "label": "Prevention",
    "list": "ig",
    "q": "Which class-switched antibody does the conjugate vaccine produce that the plain sugar vaccine does not?",
    "ev": "Infants respond poorly to sugars alone.",
    "hints": [
     "Polysaccharides alone are T-independent.",
     "Infants make little antibody to them.",
     "A protein carrier recruits T cells.",
     "Class switching and memory follow.",
     "The protective class is the main serum class."
    ],
    "key": 3,
    "why": "Conjugating the polysaccharide to a protein recruits T helper cells, giving class-switched IgG and memory even in infants.",
    "contenders": [
     [
      "IgG",
      "T-dependent, class-switched."
     ],
     [
      "IgM",
      "What sugars alone give, without memory."
     ],
     [
      "IgE",
      "Allergy."
     ],
     [
      "IgA",
      "Mucosal."
     ]
    ],
    "src": [
     [
      "immuno1-antigens",
      "Antigens",
      1
     ],
     [
      "bacterio1-haemophilus",
      "Haemophilus influenzae type b",
      1
     ]
    ],
    "answer": "IgG"
   }
  ],
  "n": 42
 },
 {
  "title": "Coughing until he vomits",
  "who": "Boy, 3 months",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "164"
   ],
   [
    "BP",
    "84/52"
   ],
   [
    "RR",
    "48"
   ],
   [
    "SpO₂",
    "91%"
   ],
   [
    "T",
    "37.2"
   ]
  ],
  "line": "A runny nose for a week, now bursts of coughing that end with a gasp and vomiting. He turns blue during them. Too young for his second vaccine dose. His mother has had a cough for a month.",
  "dx": "Pertussis (whooping cough) in an infant",
  "outcome": "Admitted, oxygen, azithromycin. The household was treated and the mother vaccinated.",
  "takeaways": [
   "Paroxysms of cough with a whoop, vomiting and cyanosis in a young infant: pertussis.",
   "A marked lymphocytosis is typical.",
   "PCR is first line. Macrolides. Protect babies by vaccinating mothers."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is your diagnosis?",
    "ev": "Between bursts he looks well.",
    "hints": [
     "Catarrhal phase first.",
     "Then paroxysms.",
     "Inspiratory whoop.",
     "Vomiting after coughing.",
     "An adult with a long cough at home."
    ],
    "key": 3,
    "why": "A catarrhal phase then paroxysmal cough with whoop, post-tussive vomiting and cyanosis: whooping cough.",
    "contenders": [
     [
      "Whooping cough",
      "Paroxysms, whoop."
     ],
     [
      "Epiglottitis",
      "Toxic, drooling, high fever."
     ],
     [
      "Acute bronchitis",
      "Cough without paroxysms."
     ],
     [
      "Pneumonia",
      "Fever, crackles."
     ]
    ],
    "src": [
     [
      "bacterio1-bordetella",
      "Bordetella pertussis",
      1
     ]
    ],
    "answer": "Whooping cough"
   },
   {
    "id": "b",
    "label": "Blood",
    "list": "test",
    "q": "White cells 34,000/mm³, mostly lymphocytes. Which test showed this?",
    "ev": "Very high count.",
    "hints": [
     "Counts cells.",
     "Very high white cells.",
     "Lymphocytes, not neutrophils.",
     "Caused by pertussis toxin.",
     "Marker of severity in infants."
    ],
    "key": 2,
    "why": "Pertussis toxin causes a marked lymphocytosis, seen on the blood count.",
    "contenders": [
     [
      "Blood count",
      "Lymphocytosis."
     ],
     [
      "Immunophenotyping",
      "Clonality, not needed."
     ],
     [
      "Blood smear",
      "Not the first test."
     ],
     [
      "IGRA",
      "TB."
     ]
    ],
    "src": [
     [
      "bacterio1-bordetella",
      "Bordetella pertussis",
      1
     ],
     [
      "hemato1-wbc-2",
      "White blood cells, part II: monocytes and lymphocytes",
      1
     ]
    ],
    "answer": "Blood count"
   },
   {
    "id": "t",
    "label": "Confirm",
    "list": "test",
    "q": "Which test confirms it?",
    "ev": "A swab through the nose.",
    "hints": [
     "From the back of the nose.",
     "Detects bacterial DNA.",
     "Faster than culture.",
     "First line.",
     "Polymerase chain reaction."
    ],
    "key": 3,
    "why": "Nasopharyngeal PCR is the first-line test, faster and more sensitive than culture.",
    "contenders": [
     [
      "Nasopharyngeal PCR",
      "First line."
     ],
     [
      "Throat swab",
      "Strep."
     ],
     [
      "Blood cultures",
      "Negative."
     ],
     [
      "Chest X-ray",
      "Not diagnostic."
     ]
    ],
    "src": [
     [
      "bacterio1-bordetella",
      "Bordetella pertussis",
      1
     ]
    ],
    "answer": "Nasopharyngeal PCR",
    "enrich": "PCR for pertussis is beyond the slides."
   },
   {
    "id": "g",
    "label": "Germ",
    "list": "germ",
    "q": "Which germ?",
    "ev": "A small Gram-negative coccobacillus.",
    "hints": [
     "Gram-negative.",
     "Coccobacillus.",
     "Toxin causes lymphocytosis.",
     "Strict human pathogen.",
     "Droplets."
    ],
    "key": 2,
    "why": "Bordetella pertussis: its toxin causes lymphocytosis and the disease.",
    "contenders": [
     [
      "Bordetella pertussis",
      "Whooping cough."
     ],
     [
      "Haemophilus influenzae type b",
      "Epiglottitis."
     ],
     [
      "Mycoplasma pneumoniae",
      "Atypical pneumonia."
     ],
     [
      "Streptococcus pneumoniae",
      "Pneumonia."
     ]
    ],
    "src": [
     [
      "bacterio1-bordetella",
      "Bordetella pertussis",
      1
     ]
    ],
    "answer": "Bordetella pertussis"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "abx",
    "q": "Which antibiotic?",
    "ev": "For him and the family.",
    "hints": [
     "Shortens contagiousness.",
     "Little effect on the cough once paroxysms start.",
     "For contacts too.",
     "A macrolide.",
     "Once daily for days."
    ],
    "key": 3,
    "why": "A macrolide such as azithromycin reduces transmission. The household is treated too.",
    "contenders": [
     [
      "Oral azithromycin",
      "Macrolide."
     ],
     [
      "Oral amoxicillin",
      "Not for pertussis."
     ],
     [
      "IV vancomycin",
      "Gram-positive."
     ],
     [
      "Oral ciprofloxacin",
      "Not in infants."
     ]
    ],
    "src": [
     [
      "bacterio1-bordetella",
      "Bordetella pertussis",
      1
     ]
    ],
    "answer": "Oral azithromycin"
   }
  ],
  "n": 43
 },
 {
  "title": "A pneumonia that penicillin missed",
  "who": "Woman, 20",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "96"
   ],
   [
    "BP",
    "116/72"
   ],
   [
    "RR",
    "20"
   ],
   [
    "SpO₂",
    "96%"
   ],
   [
    "T",
    "38.0"
   ]
  ],
  "line": "Student in a shared dorm. Two weeks of headache, dry cough and low fever. Amoxicillin for a week did nothing. She looks better than her X-ray.",
  "dx": "Mycoplasma pneumoniae atypical pneumonia",
  "outcome": "Azithromycin. Better within a week.",
  "takeaways": [
   "A young adult with dry cough, headache and an X-ray worse than she looks: atypical pneumonia.",
   "Mycoplasma has no cell wall, so beta-lactams do not work.",
   "Macrolides or doxycycline."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What kind of pneumonia?",
    "ev": "Patchy shadows on both sides.",
    "hints": [
     "Young adult in a dorm.",
     "Gradual onset.",
     "Dry cough, headache.",
     "Looks well.",
     "Did not respond to amoxicillin."
    ],
    "key": 4,
    "why": "Gradual dry cough, headache, a mild illness with patchy X-ray changes in a young adult in close contact with others, not responding to amoxicillin: atypical, Mycoplasma pneumonia.",
    "contenders": [
     [
      "Mycoplasma pneumonia",
      "Atypical, young."
     ],
     [
      "Pneumonia",
      "Typical lobar pneumonia responds to amoxicillin."
     ],
     [
      "Pulmonary tuberculosis",
      "Weeks, sweats, weight loss."
     ],
     [
      "Influenza",
      "Sudden, aches, short."
     ]
    ],
    "src": [
     [
      "bacterio1-mycoplasma",
      "Mycoplasma",
      1
     ]
    ],
    "answer": "Mycoplasma pneumonia"
   },
   {
    "id": "g",
    "label": "Germ",
    "list": "germ",
    "q": "Which germ has no cell wall?",
    "ev": "It does not stain with Gram.",
    "hints": [
     "No peptidoglycan.",
     "Smallest free-living bacteria.",
     "Sterols in the membrane.",
     "Not seen on Gram stain.",
     "Pleomorphic."
    ],
    "key": 0,
    "why": "Mycoplasma pneumoniae has no cell wall and is not seen on Gram stain.",
    "contenders": [
     [
      "Mycoplasma pneumoniae",
      "No wall."
     ],
     [
      "Streptococcus pneumoniae",
      "Gram-positive, wall."
     ],
     [
      "Bordetella pertussis",
      "Gram-negative."
     ],
     [
      "Mycobacterium tuberculosis",
      "Acid-fast wall."
     ]
    ],
    "src": [
     [
      "bacterio1-mycoplasma",
      "Mycoplasma",
      1
     ]
    ],
    "answer": "Mycoplasma pneumoniae"
   },
   {
    "id": "w",
    "label": "Why",
    "list": "abx",
    "q": "Why did amoxicillin fail? Which drug would also fail?",
    "ev": "Both act on the same target.",
    "hints": [
     "Acts on peptidoglycan synthesis.",
     "No wall, no target.",
     "Same class as amoxicillin.",
     "Beta-lactam.",
     "Third-generation."
    ],
    "key": 3,
    "why": "Beta-lactams such as amoxicillin and ceftriaxone block cell wall synthesis. Mycoplasma has no wall.",
    "contenders": [
     [
      "IV ceftriaxone",
      "Beta-lactam, no target."
     ],
     [
      "Oral azithromycin",
      "Works."
     ],
     [
      "Oral doxycycline",
      "Works."
     ],
     [
      "Oral levofloxacin",
      "Works."
     ]
    ],
    "src": [
     [
      "bacterio1-mycoplasma",
      "Mycoplasma",
      1
     ],
     [
      "bacterio1-antibiotics",
      "Antibiotics",
      1
     ]
    ],
    "answer": "IV ceftriaxone"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "abx",
    "q": "Which antibiotic?",
    "ev": "She has no allergies.",
    "hints": [
     "Acts on the ribosome.",
     "Short course.",
     "Also for pertussis.",
     "Azithromycin.",
     "Macrolide."
    ],
    "key": 4,
    "why": "A macrolide such as azithromycin (or doxycycline) treats Mycoplasma.",
    "contenders": [
     [
      "Oral azithromycin",
      "Macrolide."
     ],
     [
      "Oral amoxicillin",
      "Already failed."
     ],
     [
      "IV vancomycin",
      "Gram-positive wall."
     ],
     [
      "Oral metronidazole",
      "Anaerobes."
     ]
    ],
    "src": [
     [
      "bacterio1-mycoplasma",
      "Mycoplasma",
      1
     ]
    ],
    "answer": "Oral azithromycin"
   },
   {
    "id": "h",
    "label": "Blood",
    "list": "dx",
    "q": "Her Hb dropped and her blood clumps in the cold tube. Why?",
    "ev": "Cold agglutinins.",
    "hints": [
     "Autoantibodies.",
     "Against red cells.",
     "Active in the cold.",
     "IgM.",
     "Triggered by Mycoplasma."
    ],
    "key": 3,
    "why": "Mycoplasma can induce cold agglutinins, IgM autoantibodies against red cells, causing haemolysis.",
    "contenders": [
     [
      "Haemolytic anaemia",
      "Cold agglutinins."
     ],
     [
      "Iron-deficiency anaemia",
      "Chronic."
     ],
     [
      "Pernicious anaemia",
      "B12."
     ],
     [
      "Folate deficiency",
      "Diet."
     ]
    ],
    "src": [
     [
      "bacterio1-mycoplasma",
      "Mycoplasma",
      1
     ]
    ],
    "answer": "Haemolytic anaemia",
    "enrich": "Cold agglutinin haemolysis is beyond the slides."
   }
  ],
  "n": 44
 },
 {
  "title": "A slow pulse with a high fever",
  "who": "Man, 23",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "78"
   ],
   [
    "BP",
    "112/70"
   ],
   [
    "RR",
    "18"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "39.8"
   ]
  ],
  "line": "Ten days of a fever climbing each day, headache, abdominal pain and constipation, after eating street food. Faint pink spots on his belly. The pulse stays slow for such a fever.",
  "dx": "Typhoid fever (Salmonella Typhi)",
  "outcome": "Ceftriaxone, then oral treatment. Stool checks to exclude carriage.",
  "takeaways": [
   "Prolonged rising fever, headache, abdominal pain and relative bradycardia: think typhoid.",
   "Blood cultures in the first week.",
   "Strictly human: faecal-oral spread, carriers in the gallbladder."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is your leading diagnosis?",
    "ev": "Rose spots on his abdomen.",
    "hints": [
     "Fever rising stepwise.",
     "Pulse slower than expected.",
     "Rose spots.",
     "Abdominal pain.",
     "Street food."
    ],
    "key": 2,
    "why": "A stepwise rising fever with relative bradycardia, rose spots and abdominal symptoms: typhoid fever.",
    "contenders": [
     [
      "Typhoid fever",
      "Rose spots, slow pulse."
     ],
     [
      "Malaria",
      "Travel, cyclical fever."
     ],
     [
      "Gastroenteritis",
      "Short, diarrhoea first."
     ],
     [
      "Brucellosis",
      "Animals, sweats, joints."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-2",
      "Enterobacteriaceae II: Salmonella, Enterobacter and Proteus",
      1
     ]
    ],
    "answer": "Typhoid fever"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test first, before antibiotics?",
    "ev": "Before antibiotics.",
    "hints": [
     "Bacteria in the blood.",
     "Positive mostly in the first one to two weeks.",
     "Several samples.",
     "Before antibiotics.",
     "Stool later."
    ],
    "key": 1,
    "why": "Blood cultures are positive in the first week. Stool cultures later.",
    "contenders": [
     [
      "Blood cultures",
      "First week."
     ],
     [
      "Stool culture",
      "Later weeks."
     ],
     [
      "Throat swab",
      "No."
     ],
     [
      "IGRA",
      "TB."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-2",
      "Enterobacteriaceae II: Salmonella, Enterobacter and Proteus",
      1
     ]
    ],
    "answer": "Blood cultures"
   },
   {
    "id": "g",
    "label": "Germ",
    "list": "germ",
    "q": "A Gram-negative rod, non-lactose fermenter with H₂S. Which serovar?",
    "ev": "Humans only.",
    "hints": [
     "Enterobacteria.",
     "H₂S black colonies.",
     "Strictly human.",
     "Invades macrophages.",
     "Vi capsule."
    ],
    "key": 2,
    "why": "Salmonella Typhi is strictly human, invades through Peyer's patches and spreads in macrophages.",
    "contenders": [
     [
      "Salmonella Typhi",
      "Typhoid."
     ],
     [
      "Escherichia coli",
      "Lactose fermenter."
     ],
     [
      "Enterohaemorrhagic E. coli",
      "Bloody diarrhoea, HUS."
     ],
     [
      "Streptococcus pneumoniae",
      "Gram-positive."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-2",
      "Enterobacteriaceae II: Salmonella, Enterobacter and Proteus",
      1
     ]
    ],
    "answer": "Salmonella Typhi"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "abx",
    "q": "Which IV antibiotic?",
    "ev": "He is quite unwell.",
    "hints": [
     "IV.",
     "Third-generation cephalosporin.",
     "Resistance to older drugs is common.",
     "Fluoroquinolones are another option.",
     "Once daily."
    ],
    "key": 1,
    "why": "Ceftriaxone (or a fluoroquinolone where sensitive, or azithromycin) treats typhoid.",
    "contenders": [
     [
      "IV ceftriaxone",
      "Typhoid."
     ],
     [
      "Oral metronidazole",
      "Anaerobes."
     ],
     [
      "Oral penicillin V",
      "Strep."
     ],
     [
      "IV vancomycin",
      "Gram-positive."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-2",
      "Enterobacteriaceae II: Salmonella, Enterobacter and Proteus",
      1
     ]
    ],
    "answer": "IV ceftriaxone"
   },
   {
    "id": "c",
    "label": "Carrier",
    "list": "test",
    "q": "His cook has no symptoms. How do you look for chronic carriage in food handlers?",
    "ev": "Carriers shed from the gallbladder, especially with gallstones.",
    "hints": [
     "Asymptomatic.",
     "Shedding from the gallbladder.",
     "Into the gut.",
     "Repeated samples.",
     "Stool."
    ],
    "key": 4,
    "why": "Chronic carriers shed Salmonella Typhi from the gallbladder into stool: repeated stool cultures find them.",
    "contenders": [
     [
      "Stool culture",
      "Finds carriers."
     ],
     [
      "Blood cultures",
      "Negative in carriers."
     ],
     [
      "Throat swab",
      "No."
     ],
     [
      "IGRA",
      "TB."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-2",
      "Enterobacteriaceae II: Salmonella, Enterobacter and Proteus",
      1
     ],
     [
      "anat2-biliary",
      "The biliary system",
      1
     ]
    ],
    "answer": "Stool culture"
   }
  ],
  "n": 45
 },
 {
  "title": "Bloody diarrhoea, then no urine",
  "who": "Girl, 4",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "124"
   ],
   [
    "BP",
    "128/82"
   ],
   [
    "RR",
    "26"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "37.4"
   ]
  ],
  "line": "Bloody diarrhoea a week ago after a barbecue with undercooked minced beef. Now pale, puffy and has passed almost no urine for a day.",
  "dx": "Haemolytic uraemic syndrome from enterohaemorrhagic E. coli (O157:H7)",
  "outcome": "Supportive care with dialysis for a week. Kidney function recovered.",
  "takeaways": [
   "Bloody diarrhoea after undercooked beef, then anaemia, low platelets and kidney failure: HUS.",
   "Shiga toxin damages kidney vessel walls.",
   "Antibiotics can worsen it by releasing more toxin."
  ],
  "stages": [
   {
    "id": "g",
    "label": "Germ",
    "list": "germ",
    "q": "Which germ caused the bloody diarrhoea?",
    "ev": "Stool culture on sorbitol agar.",
    "hints": [
     "From undercooked beef.",
     "Gram-negative rod.",
     "Shiga toxin.",
     "Bloody diarrhoea without high fever.",
     "O157:H7."
    ],
    "key": 2,
    "why": "Enterohaemorrhagic E. coli (O157:H7) produces Shiga toxins: bloody diarrhoea, then HUS.",
    "contenders": [
     [
      "Enterohaemorrhagic E. coli",
      "Shiga toxin."
     ],
     [
      "Salmonella Typhi",
      "Typhoid."
     ],
     [
      "Campylobacter jejuni",
      "Bloody diarrhoea too, but no Shiga toxin or HUS link here."
     ],
     [
      "Staphylococcus aureus",
      "Vomiting toxin."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "Enterohaemorrhagic E. coli"
   },
   {
    "id": "b",
    "label": "Blood",
    "list": "dx",
    "q": "Hb 6.8, platelets 38,000, fragmented red cells. What is happening to the red cells?",
    "ev": "The DAT is negative.",
    "hints": [
     "Hb low.",
     "Fragmented cells.",
     "Not immune.",
     "Cut in small vessels.",
     "High LDH."
    ],
    "key": 2,
    "why": "Fragmented red cells with a negative DAT: a microangiopathic haemolytic anaemia.",
    "contenders": [
     [
      "Haemolytic anaemia",
      "Microangiopathic."
     ],
     [
      "Iron-deficiency anaemia",
      "Small cells, chronic."
     ],
     [
      "Folate deficiency",
      "Large cells."
     ],
     [
      "Hereditary spherocytosis",
      "Spherocytes, inherited."
     ]
    ],
    "src": [
     [
      "hemato1-anaemias",
      "Anaemias",
      1
     ],
     [
      "hemato1-cbc",
      "The complete blood count",
      1
     ]
    ],
    "answer": "Haemolytic anaemia"
   },
   {
    "id": "k",
    "label": "Kidneys",
    "list": "dx",
    "q": "Creatinine five times normal, almost no urine. What else?",
    "ev": "Her blood pressure is up.",
    "hints": [
     "Rapid rise in creatinine.",
     "Little urine.",
     "Swollen.",
     "High potassium.",
     "Days."
    ],
    "key": 4,
    "why": "A rapid creatinine rise with oliguria: acute kidney injury.",
    "contenders": [
     [
      "Acute kidney injury",
      "Oliguria, rapid."
     ],
     [
      "Chronic kidney disease",
      "Months."
     ],
     [
      "Nephrotic syndrome",
      "Protein loss, no anaemia."
     ],
     [
      "Pyelonephritis",
      "Fever, loin pain."
     ]
    ],
    "src": [
     [
      "histo1-urinary",
      "Histology of the urinary system",
      1
     ],
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "Acute kidney injury"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Haemolysis, low platelets and kidney failure after bloody diarrhoea. Diagnosis?",
    "ev": "The toxin damaged the glomerular vessels.",
    "hints": [
     "Triad.",
     "Microangiopathic haemolysis.",
     "Low platelets.",
     "Kidney failure.",
     "After Shiga toxin."
    ],
    "key": 0,
    "why": "Microangiopathic haemolytic anaemia, thrombocytopenia and acute kidney injury after EHEC: haemolytic uraemic syndrome.",
    "contenders": [
     [
      "Haemolytic uraemic syndrome",
      "The triad."
     ],
     [
      "Disseminated intravascular coagulation",
      "Clotting tests deranged, sepsis."
     ],
     [
      "Immune thrombocytopenia",
      "Platelets only."
     ],
     [
      "Post-streptococcal glomerulonephritis",
      "After strep, no haemolysis."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "Haemolytic uraemic syndrome"
   },
   {
    "id": "x",
    "label": "Antibiotics",
    "list": "abx",
    "q": "Should you give antibiotics for the diarrhoea of EHEC?",
    "ev": "Her father asks for \"something strong\".",
    "hints": [
     "Can raise the HUS risk.",
     "Supportive care.",
     "Fluids and kidney support.",
     "Dying bacteria release more toxin.",
     "Not this time."
    ],
    "key": 3,
    "why": "Antibiotics are generally avoided in EHEC: they may increase toxin release and the risk of HUS. Supportive care is the rule.",
    "contenders": [
     [
      "No antibiotic",
      "Supportive care."
     ],
     [
      "Oral ciprofloxacin",
      "May raise the HUS risk."
     ],
     [
      "IV ceftriaxone",
      "Not indicated."
     ],
     [
      "Oral azithromycin",
      "Not indicated."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "No antibiotic",
    "enrich": "Avoiding antibiotics in EHEC is beyond the slides."
   }
  ],
  "n": 46
 },
 {
  "title": "A positive test after her friend's TB",
  "who": "Woman, 19",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "72"
   ],
   [
    "BP",
    "112/70"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Her flatmate was diagnosed with smear-positive pulmonary tuberculosis last month. She feels completely well: no cough, no fever, no weight loss.",
  "dx": "Latent tuberculosis infection in a close contact",
  "outcome": "Normal chest X-ray. Preventive isoniazid for 6 months. She never developed disease.",
  "takeaways": [
   "Close contacts of smear-positive TB are screened.",
   "A positive IGRA or skin test with a normal X-ray and no symptoms: latent infection.",
   "Preventive treatment lowers the risk of reactivation."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Screen",
    "list": "test",
    "q": "Which blood test shows infection with TB?",
    "ev": "She had BCG as a baby.",
    "hints": [
     "A blood test.",
     "T cells release interferon-gamma.",
     "Not affected by BCG.",
     "Cannot tell latent from active.",
     "IGRA."
    ],
    "key": 1,
    "why": "An interferon-gamma release assay shows TB infection and is not affected by BCG, unlike the tuberculin skin test.",
    "contenders": [
     [
      "IGRA",
      "Infection, BCG-proof."
     ],
     [
      "Sputum smear for AFB",
      "For active disease with cough."
     ],
     [
      "Blood cultures",
      "No."
     ],
     [
      "HIV test",
      "Done, but does not show TB."
     ]
    ],
    "src": [
     [
      "bacterio1-mycobacteria",
      "Mycobacteria and tuberculosis",
      1
     ]
    ],
    "answer": "IGRA"
   },
   {
    "id": "x",
    "label": "Next",
    "list": "test",
    "q": "IGRA positive. What next, before deciding?",
    "ev": "She has no symptoms.",
    "hints": [
     "Look for active disease.",
     "Lungs.",
     "Simple image.",
     "Normal here.",
     "Frontal view."
    ],
    "key": 1,
    "why": "A chest X-ray excludes active pulmonary disease before calling it latent.",
    "contenders": [
     [
      "Chest X-ray",
      "Excludes active TB."
     ],
     [
      "Bronchoalveolar lavage",
      "Invasive, not needed."
     ],
     [
      "Brain CT",
      "No."
     ],
     [
      "Echocardiography",
      "No."
     ]
    ],
    "src": [
     [
      "bacterio1-mycobacteria",
      "Mycobacteria and tuberculosis",
      1
     ]
    ],
    "answer": "Chest X-ray"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "No symptoms, normal X-ray, positive IGRA. Diagnosis?",
    "ev": "She is not contagious.",
    "hints": [
     "No symptoms.",
     "Normal X-ray.",
     "Positive IGRA.",
     "Not contagious.",
     "Bacteria walled off in granulomas."
    ],
    "key": 2,
    "why": "Positive IGRA with no symptoms and a normal X-ray: latent tuberculosis infection, held in check by granulomas.",
    "contenders": [
     [
      "Latent tuberculosis infection",
      "Infected, no disease."
     ],
     [
      "Pulmonary tuberculosis",
      "Symptoms, X-ray changes, contagious."
     ],
     [
      "Sarcoidosis",
      "Granulomas without TB."
     ],
     [
      "Pneumonia",
      "Acute."
     ]
    ],
    "src": [
     [
      "bacterio1-mycobacteria",
      "Mycobacteria and tuberculosis",
      1
     ]
    ],
    "answer": "Latent tuberculosis infection"
   },
   {
    "id": "i",
    "label": "Skin test",
    "list": "hyper",
    "q": "Her brother had a tuberculin skin test instead: a hard red lump at 72 hours. Which hypersensitivity?",
    "ev": "T cells react to tuberculin.",
    "hints": [
     "Read at 48 to 72 hours.",
     "Induration, not just redness.",
     "Memory T cells.",
     "Macrophages recruited.",
     "Not antibodies."
    ],
    "key": 0,
    "why": "The tuberculin skin test is a delayed (type IV) hypersensitivity: memory Th1 cells recruit macrophages over 48 to 72 hours.",
    "contenders": [
     [
      "Type IV hypersensitivity",
      "Delayed, T cells."
     ],
     [
      "Type I hypersensitivity",
      "Minutes, IgE."
     ],
     [
      "Type II hypersensitivity",
      "Antibodies on cells."
     ],
     [
      "Type III hypersensitivity",
      "Immune complexes."
     ]
    ],
    "src": [
     [
      "bacterio1-mycobacteria",
      "Mycobacteria and tuberculosis",
      1
     ],
     [
      "immuno1-anti-infectious",
      "Anti-infectious immunity",
      1
     ]
    ],
    "answer": "Type IV hypersensitivity",
    "enrich": "The four types of hypersensitivity are beyond the 1st-year course. The tuberculin skin test is in the TB lecture."
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "abx",
    "q": "What do you offer her?",
    "ev": "To prevent reactivation.",
    "hints": [
     "One drug.",
     "For months.",
     "Prevents latent turning active.",
     "Watch the liver.",
     "Isoniazid."
    ],
    "key": 2,
    "why": "Preventive treatment (isoniazid for 6 months, or regimens with rifampicin) lowers the risk of active TB.",
    "contenders": [
     [
      "Isoniazid preventive therapy",
      "Prevents reactivation."
     ],
     [
      "Rifampicin, isoniazid, pyrazinamide, ethambutol",
      "For active disease."
     ],
     [
      "Oral azithromycin",
      "Not for TB."
     ],
     [
      "No antibiotic until cultures return",
      "Missed chance to prevent."
     ]
    ],
    "src": [
     [
      "bacterio1-mycobacteria",
      "Mycobacteria and tuberculosis",
      1
     ]
    ],
    "answer": "Isoniazid preventive therapy",
    "enrich": "Preventive TB treatment regimens are beyond the slides."
   }
  ],
  "n": 47
 },
 {
  "title": "Abscesses that keep coming back",
  "who": "Boy, 6",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "118"
   ],
   [
    "BP",
    "98/60"
   ],
   [
    "RR",
    "22"
   ],
   [
    "SpO₂",
    "97%"
   ],
   [
    "T",
    "38.9"
   ]
  ],
  "line": "His fourth abscess in two years, now a liver abscess. Pneumonias with unusual germs. An uncle died young of infections. His blood count shows plenty of neutrophils.",
  "dx": "Chronic granulomatous disease (NADPH oxidase defect)",
  "outcome": "Drainage, antibiotics, then lifelong antibacterial and antifungal prophylaxis. Referred for a stem cell transplant.",
  "takeaways": [
   "Recurrent deep abscesses with catalase-positive germs and normal neutrophil numbers: think a killing defect.",
   "NADPH oxidase makes superoxide for the respiratory burst.",
   "The NBT or DHR test shows no burst."
  ],
  "stages": [
   {
    "id": "n",
    "label": "Numbers",
    "list": "test",
    "q": "First, are there enough neutrophils?",
    "ev": "You want the count.",
    "hints": [
     "Counts cells.",
     "Neutrophils.",
     "Normal or high here.",
     "So the problem is function.",
     "First step."
    ],
    "key": 3,
    "why": "His neutrophil count is normal: the defect is in function, not number.",
    "contenders": [
     [
      "Blood count",
      "Normal neutrophils."
     ],
     [
      "Complement levels",
      "Complement, not neutrophils."
     ],
     [
      "IGRA",
      "TB."
     ],
     [
      "Coagulation screen",
      "Clotting."
     ]
    ],
    "src": [
     [
      "hemato1-wbc-1",
      "White blood cells, part I: granulocytes",
      1
     ]
    ],
    "answer": "Blood count"
   },
   {
    "id": "k",
    "label": "Killing",
    "list": "test",
    "q": "Which test checks if his neutrophils can make oxygen radicals?",
    "ev": "Stimulated neutrophils should change colour.",
    "hints": [
     "Stimulated neutrophils.",
     "A dye reduced by superoxide.",
     "Or a fluorescent dye.",
     "Absent burst.",
     "Respiratory burst."
    ],
    "key": 4,
    "why": "The NBT or DHR test measures the respiratory burst. It is absent when NADPH oxidase is missing.",
    "contenders": [
     [
      "NBT or DHR test",
      "Respiratory burst."
     ],
     [
      "Complement levels",
      "Complement."
     ],
     [
      "Direct antiglobulin test",
      "Red cells."
     ],
     [
      "Immunophenotyping",
      "Cell markers."
     ]
    ],
    "src": [
     [
      "immuno1-phagocytosis",
      "Phagocytosis and microbicidal processes",
      1
     ]
    ],
    "answer": "NBT or DHR test",
    "enrich": "The NBT and DHR tests are beyond the course."
   },
   {
    "id": "e",
    "label": "Enzyme",
    "list": "dx",
    "q": "Which disease?",
    "ev": "His neutrophils engulf but cannot kill.",
    "hints": [
     "Engulfing works.",
     "No superoxide.",
     "NADPH oxidase missing.",
     "Catalase-positive germs survive.",
     "Granulomas form."
    ],
    "key": 2,
    "why": "Neutrophils that engulf but cannot make reactive oxygen species: chronic granulomatous disease, from a missing NADPH oxidase.",
    "contenders": [
     [
      "Chronic granulomatous disease",
      "No oxidative burst."
     ],
     [
      "Terminal complement deficiency",
      "Neisseria, not abscesses."
     ],
     [
      "HIV infection",
      "T cells, other infections."
     ],
     [
      "Chronic lymphocytic leukaemia",
      "Older."
     ]
    ],
    "src": [
     [
      "immuno1-phagocytosis",
      "Phagocytosis and microbicidal processes",
      1
     ]
    ],
    "answer": "Chronic granulomatous disease"
   },
   {
    "id": "g",
    "label": "Germs",
    "list": "germ",
    "q": "Which germ grows in his liver abscess, typical of this disease?",
    "ev": "Gram-positive cocci in clusters, catalase positive.",
    "hints": [
     "Gram-positive.",
     "Clusters.",
     "Catalase positive.",
     "Destroys its own hydrogen peroxide.",
     "Abscesses."
    ],
    "key": 2,
    "why": "Catalase-positive germs like Staphylococcus aureus destroy their own H₂O₂, so the neutrophil cannot borrow it: they thrive in CGD.",
    "contenders": [
     [
      "Staphylococcus aureus",
      "Catalase positive."
     ],
     [
      "Streptococcus pyogenes",
      "Catalase negative."
     ],
     [
      "Streptococcus pneumoniae",
      "Catalase negative."
     ],
     [
      "Neisseria meningitidis",
      "Complement deficiency."
     ]
    ],
    "src": [
     [
      "immuno1-phagocytosis",
      "Phagocytosis and microbicidal processes",
      1
     ],
     [
      "bacterio1-structure",
      "Bacterial structure, nutrition and metabolism",
      1
     ]
    ],
    "answer": "Staphylococcus aureus"
   },
   {
    "id": "i",
    "label": "Inheritance",
    "list": "inh",
    "q": "Boys on the mother's side. Commonest inheritance?",
    "ev": "His uncle on the mother's side.",
    "hints": [
     "Mostly boys.",
     "Maternal uncle affected.",
     "Mother healthy.",
     "Gene on the X.",
     "Most common form."
    ],
    "key": 1,
    "why": "The commonest form of CGD is X-linked recessive (gp91phox). There are autosomal recessive forms too.",
    "contenders": [
     [
      "X-linked recessive",
      "Boys, maternal line."
     ],
     [
      "Autosomal dominant",
      "Every generation."
     ],
     [
      "Mitochondrial",
      "Maternal, both sexes."
     ],
     [
      "Y-linked",
      "Father to son."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ],
    "answer": "X-linked recessive",
    "enrich": "The genetics of CGD is beyond the course."
   }
  ],
  "n": 48
 },
 {
  "title": "Meningitis, again",
  "who": "Man, 19",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "124"
   ],
   [
    "BP",
    "96/58"
   ],
   [
    "RR",
    "24"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "39.5"
   ]
  ],
  "line": "Third episode of meningococcal meningitis since age 12. Otherwise healthy. His brother had meningococcal sepsis too.",
  "dx": "Terminal complement (C5-C9) deficiency with recurrent Neisseria meningitidis infections",
  "outcome": "IV ceftriaxone. Recovered. Vaccinated against meningococcus, with antibiotic prophylaxis and a medical alert card.",
  "takeaways": [
   "Recurrent Neisseria infections: check complement.",
   "The membrane attack complex (C5b-C9) is needed to kill Neisseria.",
   "Vaccination and prophylaxis protect."
  ],
  "stages": [
   {
    "id": "g",
    "label": "Germ",
    "list": "germ",
    "q": "Gram-negative diplococci in the CSF. Which germ?",
    "ev": "Purpuric rash.",
    "hints": [
     "Gram-negative.",
     "Diplococci.",
     "Kidney-bean shaped.",
     "Purpuric rash.",
     "Droplets."
    ],
    "key": 1,
    "why": "Gram-negative diplococci with a purpuric rash: Neisseria meningitidis.",
    "contenders": [
     [
      "Neisseria meningitidis",
      "Diplococci."
     ],
     [
      "Streptococcus pneumoniae",
      "Gram-positive diplococci."
     ],
     [
      "Haemophilus influenzae type b",
      "Coccobacilli."
     ],
     [
      "Escherichia coli",
      "Rods."
     ]
    ],
    "src": [
     [
      "bacterio1-host",
      "Host-pathogen interactions",
      1
     ]
    ],
    "answer": "Neisseria meningitidis"
   },
   {
    "id": "t",
    "label": "Why",
    "list": "test",
    "q": "Third episode. Which test looks for the cause?",
    "ev": "He is otherwise well.",
    "hints": [
     "A blood test.",
     "Measures the whole pathway.",
     "CH50.",
     "Low when a late component is missing.",
     "Complement."
    ],
    "key": 3,
    "why": "Recurrent Neisseria infections: complement activity (CH50) screens for a late complement deficiency.",
    "contenders": [
     [
      "Complement levels",
      "CH50 low."
     ],
     [
      "NBT or DHR test",
      "Neutrophil killing."
     ],
     [
      "HIV test",
      "Not the classic link."
     ],
     [
      "Immunophenotyping",
      "Lymphocytes."
     ]
    ],
    "src": [
     [
      "immuno1-complement",
      "The complement system",
      1
     ]
    ],
    "answer": "Complement levels"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "CH50 undetectable. C8 missing. Diagnosis?",
    "ev": "His brother too.",
    "hints": [
     "C5b-C9.",
     "Neisseria survive.",
     "Other infections normal.",
     "No membrane attack complex.",
     "Inherited."
    ],
    "key": 3,
    "why": "Missing C5-C9 means no membrane attack complex: recurrent Neisseria infections.",
    "contenders": [
     [
      "Terminal complement deficiency",
      "No MAC."
     ],
     [
      "Chronic granulomatous disease",
      "Abscesses."
     ],
     [
      "HIV infection",
      "Opportunistic infections."
     ],
     [
      "Meningitis",
      "The infection, not the cause."
     ]
    ],
    "src": [
     [
      "immuno1-complement",
      "The complement system",
      1
     ]
    ],
    "answer": "Terminal complement deficiency",
    "enrich": "Complement deficiencies by name are beyond the course. The MAC is in the lecture."
   },
   {
    "id": "m",
    "label": "Mechanism",
    "list": "ig",
    "q": "Antibodies against the meningococcus still form. Which class best starts the classical pathway?",
    "ev": "One molecule is enough on a surface.",
    "hints": [
     "Binds C1q strongly.",
     "Early antibody.",
     "One molecule activates complement.",
     "A pentamer.",
     "Large."
    ],
    "key": 0,
    "why": "IgM, a pentamer, activates the classical pathway most efficiently. But without C5-C9 the last killing step fails.",
    "contenders": [
     [
      "IgM",
      "Best at C1q."
     ],
     [
      "IgA",
      "Weak complement activator."
     ],
     [
      "IgE",
      "Mast cells."
     ],
     [
      "IgD",
      "B-cell receptor."
     ]
    ],
    "src": [
     [
      "immuno1-complement",
      "The complement system",
      1
     ],
     [
      "immuno1-immunoglobulins",
      "Immunoglobulins and antibody functions",
      1
     ]
    ],
    "answer": "IgM"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "abx",
    "q": "Which antibiotic now?",
    "ev": "In the emergency room.",
    "hints": [
     "IV.",
     "Crosses inflamed meninges.",
     "Third-generation cephalosporin.",
     "Once or twice daily.",
     "Started at once."
    ],
    "key": 2,
    "why": "IV ceftriaxone treats meningococcal meningitis.",
    "contenders": [
     [
      "IV ceftriaxone",
      "Meningitis."
     ],
     [
      "Oral azithromycin",
      "Not for meningitis."
     ],
     [
      "Oral penicillin V",
      "Too weak, oral."
     ],
     [
      "Oral metronidazole",
      "Anaerobes."
     ]
    ],
    "src": [
     [
      "bacterio1-antibiotics",
      "Antibiotics",
      1
     ]
    ],
    "answer": "IV ceftriaxone"
   }
  ],
  "n": 49
 },
 {
  "title": "Flu in the nursing home",
  "who": "Woman, 81",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "112"
   ],
   [
    "BP",
    "108/62"
   ],
   [
    "RR",
    "26"
   ],
   [
    "SpO₂",
    "90%"
   ],
   [
    "T",
    "39.2"
   ]
  ],
  "line": "January. Sudden fever, muscle aches, headache and dry cough five days ago. Five residents are ill. Now worse with green sputum and breathlessness. She missed her yearly vaccine.",
  "dx": "Influenza A complicated by a secondary bacterial pneumonia",
  "outcome": "Oseltamivir and antibiotics. She recovered. The home started antiviral prophylaxis for residents.",
  "takeaways": [
   "Sudden fever, aches and cough in winter outbreaks: influenza.",
   "Getting worse after a few days with purulent sputum: secondary bacterial pneumonia.",
   "The vaccine changes each year because of antigenic drift."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is the outbreak?",
    "ev": "Sudden, many residents, winter.",
    "hints": [
     "Sudden fever.",
     "Muscle aches.",
     "Dry cough.",
     "Winter.",
     "Outbreak."
    ],
    "key": 0,
    "why": "Sudden fever, myalgia, headache and dry cough in a winter outbreak: influenza.",
    "contenders": [
     [
      "Influenza",
      "Sudden, aches, outbreak."
     ],
     [
      "Pneumonia",
      "Comes later here."
     ],
     [
      "Infectious mononucleosis",
      "Young, sore throat."
     ],
     [
      "Measles",
      "Rash, Koplik spots."
     ]
    ],
    "src": [
     [
      "viro1-orthomyxo-paramyxo",
      "Influenza, measles, RSV and parainfluenza",
      1
     ]
    ],
    "answer": "Influenza"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test confirms it quickly?",
    "ev": "A nasopharyngeal swab.",
    "hints": [
     "Swab.",
     "Detects viral RNA.",
     "Fast.",
     "Types A or B.",
     "Nucleic acid."
    ],
    "key": 1,
    "why": "A nasopharyngeal swab for viral RNA (RT-PCR) confirms influenza and types it.",
    "contenders": [
     [
      "Viral PCR",
      "Confirms and types."
     ],
     [
      "Blood cultures",
      "Bacteria."
     ],
     [
      "Monospot test",
      "EBV."
     ],
     [
      "Throat swab",
      "Strep culture."
     ]
    ],
    "src": [
     [
      "viro1-diagnosis",
      "Laboratory diagnosis of viral infections",
      1
     ]
    ],
    "answer": "Viral PCR"
   },
   {
    "id": "v",
    "label": "Virus",
    "list": "virus",
    "q": "Which virus?",
    "ev": "The lab types it.",
    "hints": [
     "Segmented RNA genome.",
     "Envelope with H and N.",
     "Droplets.",
     "Changes every year.",
     "Orthomyxovirus."
    ],
    "key": 0,
    "why": "Influenza A: a segmented RNA orthomyxovirus with haemagglutinin and neuraminidase.",
    "contenders": [
     [
      "Influenza A virus",
      "H and N."
     ],
     [
      "Respiratory syncytial virus",
      "Infants, bronchiolitis."
     ],
     [
      "Measles virus",
      "Rash."
     ],
     [
      "Epstein-Barr virus",
      "Mononucleosis."
     ]
    ],
    "src": [
     [
      "viro1-orthomyxo-paramyxo",
      "Influenza, measles, RSV and parainfluenza",
      1
     ]
    ],
    "answer": "Influenza A virus"
   },
   {
    "id": "r",
    "label": "Antiviral",
    "list": "avir",
    "q": "Which antiviral?",
    "ev": "Ideally within 48 hours.",
    "hints": [
     "Blocks release of new virus.",
     "Neuraminidase inhibitor.",
     "By mouth.",
     "Best early.",
     "Also as prophylaxis."
    ],
    "key": 1,
    "why": "Oseltamivir inhibits neuraminidase, stopping release of new virions. Best within 48 hours, also used as prophylaxis in outbreaks.",
    "contenders": [
     [
      "Oseltamivir",
      "Neuraminidase inhibitor."
     ],
     [
      "Aciclovir",
      "Herpesviruses."
     ],
     [
      "Antiretroviral therapy",
      "HIV."
     ],
     [
      "Tenofovir",
      "Hepatitis B, HIV."
     ]
    ],
    "src": [
     [
      "viro1-vaccines-antivirals",
      "Vaccines and antiviral therapy",
      1
     ]
    ],
    "answer": "Oseltamivir"
   },
   {
    "id": "s",
    "label": "Worse",
    "list": "germ",
    "q": "Today: fever back, green sputum, consolidation. Which germ classically follows flu?",
    "ev": "Gram-positive cocci in clusters on the sputum stain.",
    "hints": [
     "Secondary bacterial pneumonia.",
     "After flu.",
     "Gram-positive clusters.",
     "Can cavitate.",
     "Also pneumococcus."
    ],
    "key": 2,
    "why": "Influenza damages the airway epithelium, opening the way to secondary bacterial pneumonia: pneumococcus and, classically, Staphylococcus aureus.",
    "contenders": [
     [
      "Staphylococcus aureus",
      "Post-flu pneumonia."
     ],
     [
      "Mycoplasma pneumoniae",
      "Young adults."
     ],
     [
      "Bordetella pertussis",
      "Whooping cough."
     ],
     [
      "Salmonella Typhi",
      "Typhoid."
     ]
    ],
    "src": [
     [
      "viro1-orthomyxo-paramyxo",
      "Influenza, measles, RSV and parainfluenza",
      1
     ],
     [
      "bacterio1-pneumoniae",
      "Streptococcus pneumoniae",
      1
     ]
    ],
    "answer": "Staphylococcus aureus",
    "enrich": "Post-influenza staphylococcal pneumonia is beyond the slides."
   }
  ],
  "n": 50
 },
 {
  "title": "Spots in the mouth, then the rash",
  "who": "Girl, 3",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "142"
   ],
   [
    "BP",
    "96/60"
   ],
   [
    "RR",
    "30"
   ],
   [
    "SpO₂",
    "97%"
   ],
   [
    "T",
    "39.8"
   ]
  ],
  "line": "Unvaccinated. Four days of high fever, cough, runny nose and red, watery eyes. Today a red blotchy rash started behind her ears and is spreading down.",
  "dx": "Measles",
  "outcome": "Supportive care and vitamin A. Her baby brother received prophylaxis. The family was offered MMR.",
  "takeaways": [
   "Fever, cough, coryza and conjunctivitis, then a rash spreading from the face down: measles.",
   "Koplik spots are pathognomonic.",
   "MMR is a live vaccine. Two doses protect."
  ],
  "stages": [
   {
    "id": "k",
    "label": "The mouth",
    "list": "dx",
    "q": "Tiny white spots on a red base inside her cheeks, opposite the molars. Diagnosis?",
    "ev": "Before the rash came.",
    "hints": [
     "The 3 Cs: cough, coryza, conjunctivitis.",
     "High fever.",
     "White spots on the buccal mucosa.",
     "Unvaccinated.",
     "Rash from the face down."
    ],
    "key": 2,
    "why": "Koplik spots after cough, coryza and conjunctivitis, with a face-to-body rash: measles.",
    "contenders": [
     [
      "Measles",
      "Koplik spots."
     ],
     [
      "Influenza",
      "No rash."
     ],
     [
      "Infectious mononucleosis",
      "Older, sore throat."
     ],
     [
      "Streptococcal pharyngitis",
      "No Koplik spots."
     ]
    ],
    "src": [
     [
      "viro1-orthomyxo-paramyxo",
      "Influenza, measles, RSV and parainfluenza",
      1
     ]
    ],
    "answer": "Measles"
   },
   {
    "id": "v",
    "label": "Virus",
    "list": "virus",
    "q": "Which virus?",
    "ev": "A paramyxovirus.",
    "hints": [
     "RNA.",
     "Enveloped.",
     "Airborne, very contagious.",
     "Paramyxovirus.",
     "Vaccine-preventable."
    ],
    "key": 2,
    "why": "Measles virus, a highly contagious airborne paramyxovirus.",
    "contenders": [
     [
      "Measles virus",
      "Paramyxovirus."
     ],
     [
      "Respiratory syncytial virus",
      "Bronchiolitis."
     ],
     [
      "Varicella-zoster virus",
      "Vesicles."
     ],
     [
      "Rotavirus",
      "Diarrhoea."
     ]
    ],
    "src": [
     [
      "viro1-orthomyxo-paramyxo",
      "Influenza, measles, RSV and parainfluenza",
      1
     ]
    ],
    "answer": "Measles virus"
   },
   {
    "id": "c",
    "label": "Complication",
    "list": "dx",
    "q": "Day 7: fast breathing, crackles, SpO₂ 89%. Most common serious complication?",
    "ev": "Her chest X-ray is patchy.",
    "hints": [
     "Lungs.",
     "Commonest cause of measles death.",
     "Viral or bacterial.",
     "Young children.",
     "After the rash."
    ],
    "key": 0,
    "why": "Pneumonia is the commonest serious complication of measles.",
    "contenders": [
     [
      "Pneumonia",
      "Commonest serious complication."
     ],
     [
      "Encephalitis",
      "Rarer."
     ],
     [
      "Meningitis",
      "Not typical."
     ],
     [
      "Acute bronchitis",
      "Too mild for this picture."
     ]
    ],
    "src": [
     [
      "viro1-orthomyxo-paramyxo",
      "Influenza, measles, RSV and parainfluenza",
      1
     ]
    ],
    "answer": "Pneumonia"
   },
   {
    "id": "t",
    "label": "Confirm",
    "list": "test",
    "q": "How do you confirm for public health?",
    "ev": "It must be notified.",
    "hints": [
     "Blood or saliva.",
     "IgM antibodies.",
     "Or viral RNA.",
     "Notifiable.",
     "Fast."
    ],
    "key": 1,
    "why": "Measles is confirmed by specific IgM or viral RNA by PCR and is notifiable.",
    "contenders": [
     [
      "Viral PCR",
      "Or IgM serology."
     ],
     [
      "Blood cultures",
      "Bacteria."
     ],
     [
      "Throat swab",
      "Strep."
     ],
     [
      "Monospot test",
      "EBV."
     ]
    ],
    "src": [
     [
      "viro1-diagnosis",
      "Laboratory diagnosis of viral infections",
      1
     ]
    ],
    "answer": "Viral PCR"
   },
   {
    "id": "l",
    "label": "Late",
    "list": "dx",
    "q": "Years after measles, a rare fatal brain disease can follow. Which category?",
    "ev": "Persistent defective virus in neurons.",
    "hints": [
     "Years later.",
     "Progressive.",
     "Brain.",
     "Persistent virus.",
     "Subacute sclerosing panencephalitis."
    ],
    "key": 4,
    "why": "Subacute sclerosing panencephalitis, a late progressive encephalitis years after measles.",
    "contenders": [
     [
      "Encephalitis",
      "SSPE."
     ],
     [
      "Multiple sclerosis",
      "Autoimmune."
     ],
     [
      "Meningitis",
      "Acute."
     ],
     [
      "Stroke",
      "Vascular."
     ]
    ],
    "src": [
     [
      "viro1-orthomyxo-paramyxo",
      "Influenza, measles, RSV and parainfluenza",
      1
     ]
    ],
    "answer": "Encephalitis"
   }
  ],
  "n": 51
 },
 {
  "title": "Born to a carrier mother",
  "who": "Woman, 27",
  "tag": "Maternity",
  "vit": [
   [
    "HR",
    "84"
   ],
   [
    "BP",
    "116/72"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Routine antenatal screen at 12 weeks: HBsAg positive. She feels well. Her mother died of liver cancer. She is worried for her baby.",
  "dx": "Chronic hepatitis B in pregnancy. Prevention of transmission to the newborn",
  "outcome": "Tenofovir in the third trimester. The baby got vaccine and immunoglobulin at birth and was HBsAg negative at 9 months.",
  "takeaways": [
   "HBsAg for more than 6 months: chronic hepatitis B.",
   "Infants infected at birth become chronic carriers in 80 to 95%.",
   "Vaccine plus immunoglobulin within 12 hours of birth prevents most transmission."
  ],
  "stages": [
   {
    "id": "s",
    "label": "Serology",
    "list": "dx",
    "q": "HBsAg positive at 12 weeks and still positive 7 months later. Anti-HBc IgG positive, IgM negative. What is it?",
    "ev": "Normal liver tests.",
    "hints": [
     "Anti-HBc IgG: past contact.",
     "No IgM: not acute.",
     "Mother died of liver cancer.",
     "Probably infected at birth.",
     "HBsAg over 6 months."
    ],
    "key": 4,
    "why": "HBsAg positive for more than 6 months with anti-HBc IgG and no IgM: chronic hepatitis B.",
    "contenders": [
     [
      "Chronic hepatitis B",
      "HBsAg over 6 months."
     ],
     [
      "Viral hepatitis",
      "Too general. Acute would show IgM anti-HBc."
     ],
     [
      "Cirrhosis",
      "Not yet."
     ],
     [
      "Autoimmune hepatitis",
      "Not viral."
     ]
    ],
    "src": [
     [
      "viro1-hepatitis",
      "Viral hepatitis",
      1
     ]
    ],
    "answer": "Chronic hepatitis B"
   },
   {
    "id": "e",
    "label": "Replication",
    "list": "test",
    "q": "Which test measures how much virus she makes?",
    "ev": "Guides treatment in pregnancy.",
    "hints": [
     "Viral DNA.",
     "Quantified.",
     "High load raises transmission risk.",
     "Guides antivirals.",
     "PCR."
    ],
    "key": 1,
    "why": "HBV DNA by PCR measures the viral load. A high load raises the risk to the baby.",
    "contenders": [
     [
      "Viral PCR",
      "Viral load."
     ],
     [
      "Liver tests",
      "Damage, not virus."
     ],
     [
      "Blood count",
      "No."
     ],
     [
      "Monospot test",
      "EBV."
     ]
    ],
    "src": [
     [
      "viro1-hepatitis",
      "Viral hepatitis",
      1
     ]
    ],
    "answer": "Viral PCR"
   },
   {
    "id": "v",
    "label": "Virus",
    "list": "virus",
    "q": "Which virus?",
    "ev": "Partly double-stranded DNA, uses reverse transcription.",
    "hints": [
     "Enveloped.",
     "Blood, sex, mother to child.",
     "Reverse transcribes.",
     "DNA virus.",
     "Hepadnavirus."
    ],
    "key": 3,
    "why": "Hepatitis B virus, a DNA hepadnavirus that replicates through reverse transcription.",
    "contenders": [
     [
      "Hepatitis B virus",
      "DNA, hepadnavirus."
     ],
     [
      "Hepatitis C virus",
      "RNA."
     ],
     [
      "Hepatitis A virus",
      "Never chronic."
     ],
     [
      "HIV",
      "Retrovirus, RNA."
     ]
    ],
    "src": [
     [
      "viro1-hepatitis",
      "Viral hepatitis",
      1
     ]
    ],
    "answer": "Hepatitis B virus"
   },
   {
    "id": "b",
    "label": "Birth",
    "list": "avir",
    "q": "What does the baby need at birth?",
    "ev": "Within 12 hours.",
    "hints": [
     "Ready-made antibodies.",
     "Plus the baby's own immunity.",
     "Within 12 hours.",
     "Both together.",
     "Then the full vaccine schedule."
    ],
    "key": 4,
    "why": "Hepatitis B vaccine plus hepatitis B immunoglobulin within 12 hours of birth gives passive and active protection.",
    "contenders": [
     [
      "Vaccine and immunoglobulin at birth",
      "Passive and active."
     ],
     [
      "Tenofovir",
      "For the mother, not the baby."
     ],
     [
      "Oseltamivir",
      "Influenza."
     ],
     [
      "No antiviral",
      "Leaves the baby at high risk."
     ]
    ],
    "src": [
     [
      "viro1-hepatitis",
      "Viral hepatitis",
      1
     ]
    ],
    "answer": "Vaccine and immunoglobulin at birth",
    "enrich": "Birth-dose immunoglobulin is beyond the slides."
   },
   {
    "id": "r",
    "label": "Risk",
    "list": "dx",
    "q": "What long-term risk did her mother die of?",
    "ev": "Decades of infection.",
    "hints": [
     "Decades of infection.",
     "Can occur even without cirrhosis in HBV.",
     "Liver tumour.",
     "Screened by ultrasound.",
     "Primary."
    ],
    "key": 2,
    "why": "Chronic hepatitis B can lead to cirrhosis and hepatocellular carcinoma.",
    "contenders": [
     [
      "Hepatocellular carcinoma",
      "Primary liver cancer."
     ],
     [
      "Liver metastases",
      "From elsewhere."
     ],
     [
      "Cholangiocarcinoma",
      "Bile ducts."
     ],
     [
      "Pancreatic head cancer",
      "Pancreas."
     ]
    ],
    "src": [
     [
      "viro1-hepatitis",
      "Viral hepatitis",
      1
     ]
    ],
    "answer": "Hepatocellular carcinoma"
   }
  ],
  "n": 52
 },
 {
  "title": "A flu that wasn't",
  "who": "Man, 26",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "104"
   ],
   [
    "BP",
    "118/72"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "38.6"
   ]
  ],
  "line": "Three weeks after unprotected sex with a new partner: fever, sore throat, painful mouth ulcers, swollen nodes and a red rash on his trunk. His previous HIV test, a year ago, was negative.",
  "dx": "Primary HIV infection (seroconversion illness)",
  "outcome": "Fourth-generation test positive with a high viral load. Started antiretrovirals the same week. Partner notified.",
  "takeaways": [
   "A flu-like illness with rash, ulcers and nodes weeks after a risk: think primary HIV.",
   "A fourth-generation test detects antibodies and p24 antigen.",
   "Start treatment early."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Suspect",
    "list": "dx",
    "q": "What do you suspect?",
    "ev": "He is worried about the partner.",
    "hints": [
     "Two to four weeks after exposure.",
     "Fever, sore throat.",
     "Mouth ulcers.",
     "Rash.",
     "Lymph nodes."
    ],
    "key": 2,
    "why": "A mononucleosis-like illness with rash and mouth ulcers weeks after a risk: primary HIV infection.",
    "contenders": [
     [
      "Primary HIV infection",
      "Seroconversion illness."
     ],
     [
      "Infectious mononucleosis",
      "Similar, but no ulcers or risk."
     ],
     [
      "Influenza",
      "No rash, no nodes."
     ],
     [
      "Streptococcal pharyngitis",
      "No rash or ulcers."
     ]
    ],
    "src": [
     [
      "viro1-retroviruses",
      "Retroviruses: HIV and HTLV",
      1
     ]
    ],
    "answer": "Primary HIV infection",
    "enrich": "The seroconversion illness picture of rash and ulcers is beyond the slides."
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test catches it this early?",
    "ev": "Antibodies may still be low.",
    "hints": [
     "Antibodies and antigen together.",
     "p24 antigen appears early.",
     "Fourth generation.",
     "ELISA.",
     "Confirmed by a second test."
    ],
    "key": 1,
    "why": "A fourth-generation ELISA detects antibodies and p24 antigen, shortening the window period.",
    "contenders": [
     [
      "HIV test",
      "Antibody plus p24."
     ],
     [
      "CD4 count",
      "Staging, not diagnosis."
     ],
     [
      "Monospot test",
      "EBV."
     ],
     [
      "IGRA",
      "TB."
     ]
    ],
    "src": [
     [
      "viro1-retroviruses",
      "Retroviruses: HIV and HTLV",
      1
     ],
     [
      "viro1-diagnosis",
      "Laboratory diagnosis of viral infections",
      1
     ]
    ],
    "answer": "HIV test"
   },
   {
    "id": "v",
    "label": "Virus",
    "list": "virus",
    "q": "Which virus?",
    "ev": "An RNA virus with reverse transcriptase.",
    "hints": [
     "RNA.",
     "Reverse transcriptase.",
     "Integrates into host DNA.",
     "Enveloped.",
     "Retrovirus."
    ],
    "key": 1,
    "why": "HIV, a retrovirus that reverse transcribes its RNA and integrates into host DNA.",
    "contenders": [
     [
      "HIV",
      "Retrovirus."
     ],
     [
      "Hepatitis B virus",
      "DNA, but also reverse transcribes."
     ],
     [
      "Epstein-Barr virus",
      "Herpesvirus."
     ],
     [
      "Cytomegalovirus",
      "Herpesvirus."
     ]
    ],
    "src": [
     [
      "viro1-retroviruses",
      "Retroviruses: HIV and HTLV",
      1
     ]
    ],
    "answer": "HIV"
   },
   {
    "id": "c",
    "label": "Target",
    "list": "test",
    "q": "Which cells does it destroy, measured to stage him?",
    "ev": "Through CD4 and CCR5.",
    "hints": [
     "Helper T cells.",
     "Surface CD4.",
     "Co-receptor CCR5 or CXCR4.",
     "Falls over years.",
     "Under 200 is AIDS."
    ],
    "key": 0,
    "why": "HIV enters CD4 T cells via CD4 and CCR5 or CXCR4. The CD4 count stages the infection.",
    "contenders": [
     [
      "CD4 count",
      "Helper T cells."
     ],
     [
      "Blood count",
      "Not specific."
     ],
     [
      "Reticulocyte count",
      "Red cells."
     ],
     [
      "Complement levels",
      "Complement."
     ]
    ],
    "src": [
     [
      "viro1-retroviruses",
      "Retroviruses: HIV and HTLV",
      1
     ]
    ],
    "answer": "CD4 count"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "avir",
    "q": "What do you start?",
    "ev": "He wants to protect his partner.",
    "hints": [
     "Several drugs together.",
     "Blocks reverse transcriptase and integrase.",
     "Lifelong.",
     "Undetectable means untransmittable.",
     "Start early."
    ],
    "key": 3,
    "why": "Combination antiretroviral therapy suppresses the virus. An undetectable load prevents sexual transmission.",
    "contenders": [
     [
      "Antiretroviral therapy",
      "Combination, lifelong."
     ],
     [
      "Aciclovir",
      "Herpes."
     ],
     [
      "Oseltamivir",
      "Flu."
     ],
     [
      "No antiviral",
      "Treatment now is standard."
     ]
    ],
    "src": [
     [
      "viro1-retroviruses",
      "Retroviruses: HIV and HTLV",
      1
     ]
    ],
    "answer": "Antiretroviral therapy"
   }
  ],
  "n": 53
 },
 {
  "title": "A painful band on one side",
  "who": "Man, 74",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "82"
   ],
   [
    "BP",
    "138/80"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "Burning pain around the left side of his chest for three days, now a band of blisters along it that stops at the midline. Had chickenpox as a child.",
  "dx": "Herpes zoster (shingles) of the left T6 dermatome",
  "outcome": "Aciclovir started within 72 hours. Pain relief. A burning pain persisted for some months afterwards.",
  "takeaways": [
   "A painful band of vesicles on one side, along one dermatome: shingles.",
   "VZV hides in sensory ganglia after chickenpox and reactivates with age or weaker immunity.",
   "Antivirals within 72 hours."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is your diagnosis?",
    "ev": "It does not cross the midline.",
    "hints": [
     "Pain first, then rash.",
     "Vesicles on a red base.",
     "One side.",
     "One dermatome.",
     "Older man."
    ],
    "key": 3,
    "why": "A painful, unilateral, dermatomal vesicular rash: herpes zoster.",
    "contenders": [
     [
      "Herpes zoster",
      "Dermatomal vesicles."
     ],
     [
      "Acute coronary syndrome",
      "No rash."
     ],
     [
      "Costochondritis",
      "No rash."
     ],
     [
      "Impetigo",
      "Honey crusts, not dermatomal."
     ]
    ],
    "src": [
     [
      "viro1-herpesviruses",
      "Herpesviruses",
      1
     ]
    ],
    "answer": "Herpes zoster"
   },
   {
    "id": "v",
    "label": "Virus",
    "list": "virus",
    "q": "Which virus reactivated?",
    "ev": "He had chickenpox as a child.",
    "hints": [
     "A herpesvirus.",
     "Causes chickenpox first.",
     "Latent in nerve ganglia.",
     "Reactivates in later life.",
     "Airborne in primary infection."
    ],
    "key": 1,
    "why": "Varicella-zoster virus causes chickenpox, stays latent in sensory ganglia and reactivates as shingles.",
    "contenders": [
     [
      "Varicella-zoster virus",
      "Chickenpox, then shingles."
     ],
     [
      "Herpes simplex virus",
      "Cold sores, genital herpes."
     ],
     [
      "Cytomegalovirus",
      "Not dermatomal."
     ],
     [
      "Measles virus",
      "Generalised rash."
     ]
    ],
    "src": [
     [
      "viro1-herpesviruses",
      "Herpesviruses",
      1
     ]
    ],
    "answer": "Varicella-zoster virus"
   },
   {
    "id": "l",
    "label": "Confirm",
    "list": "test",
    "q": "The rash is atypical in another patient. Which test on vesicle fluid confirms VZV?",
    "ev": "A swab of a fresh blister.",
    "hints": [
     "Swab of a fresh vesicle.",
     "Detects viral DNA.",
     "Fast.",
     "Separates VZV from HSV.",
     "PCR."
    ],
    "key": 3,
    "why": "PCR on vesicle fluid detects VZV DNA and separates it from herpes simplex.",
    "contenders": [
     [
      "Viral PCR",
      "Vesicle fluid."
     ],
     [
      "Blood cultures",
      "Bacteria."
     ],
     [
      "Monospot test",
      "EBV."
     ],
     [
      "Throat swab",
      "Strep."
     ]
    ],
    "src": [
     [
      "viro1-diagnosis",
      "Laboratory diagnosis of viral infections",
      1
     ]
    ],
    "answer": "Viral PCR"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "avir",
    "q": "Which antiviral?",
    "ev": "Within 72 hours of the rash.",
    "hints": [
     "Herpesviruses.",
     "Activated by viral thymidine kinase.",
     "Blocks viral DNA polymerase.",
     "Oral.",
     "Higher dose for zoster."
    ],
    "key": 1,
    "why": "Aciclovir (or valaciclovir) is activated by viral thymidine kinase and blocks viral DNA polymerase.",
    "contenders": [
     [
      "Aciclovir",
      "Herpesviruses."
     ],
     [
      "Oseltamivir",
      "Influenza."
     ],
     [
      "Ganciclovir",
      "CMV."
     ],
     [
      "Tenofovir",
      "HBV, HIV."
     ]
    ],
    "src": [
     [
      "viro1-vaccines-antivirals",
      "Vaccines and antiviral therapy",
      1
     ],
     [
      "viro1-herpesviruses",
      "Herpesviruses",
      1
     ]
    ],
    "answer": "Aciclovir"
   },
   {
    "id": "p",
    "label": "Grandchild",
    "list": "dx",
    "q": "His unvaccinated granddaughter visits. Two weeks later she has itchy blisters in crops, all stages at once, with fever. Diagnosis?",
    "ev": "She caught it from his blisters.",
    "hints": [
     "Itchy vesicles.",
     "In crops, all stages together.",
     "Trunk and face.",
     "Fever.",
     "Primary infection with the same virus."
    ],
    "key": 1,
    "why": "Shingles blisters contain VZV. A non-immune child exposed gets chickenpox, the primary infection: itchy vesicles in crops at different stages.",
    "contenders": [
     [
      "Chickenpox",
      "Primary VZV."
     ],
     [
      "Measles",
      "Blotchy rash, Koplik spots."
     ],
     [
      "Impetigo",
      "Honey crusts."
     ],
     [
      "Herpes zoster",
      "Reactivation, one dermatome."
     ]
    ],
    "src": [
     [
      "viro1-herpesviruses",
      "Herpesviruses",
      1
     ]
    ],
    "answer": "Chickenpox",
    "enrich": "Postherpetic neuralgia, pain lasting after the rash, is the commonest complication of shingles in older adults."
   }
  ],
  "n": 54
 },
 {
  "title": "Vomiting and watery diarrhoea",
  "who": "Boy, 10 months",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "168"
   ],
   [
    "BP",
    "82/50"
   ],
   [
    "RR",
    "40"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "38.2"
   ]
  ],
  "line": "Vomiting since yesterday, then many watery stools. Few wet nappies today, sunken eyes, irritable. Several babies at his nursery are ill. Not vaccinated.",
  "dx": "Rotavirus gastroenteritis with moderate dehydration",
  "outcome": "Oral rehydration via a nasogastric tube. Home after 24 hours.",
  "takeaways": [
   "Vomiting then watery diarrhoea in a nursery outbreak: rotavirus.",
   "Dehydration is the danger: rehydrate.",
   "An oral live vaccine prevents most severe cases."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is it?",
    "ev": "No blood in the stools.",
    "hints": [
     "Vomiting first.",
     "Then watery diarrhoea.",
     "Fever.",
     "Nursery outbreak.",
     "Under 2."
    ],
    "key": 1,
    "why": "Vomiting then watery diarrhoea with fever in an infant during a nursery outbreak: viral gastroenteritis.",
    "contenders": [
     [
      "Gastroenteritis",
      "Viral."
     ],
     [
      "Pyloric stenosis",
      "Projectile vomiting, no diarrhoea."
     ],
     [
      "Intestinal obstruction",
      "Bilious vomiting, no diarrhoea."
     ],
     [
      "Cholera",
      "Rice water, adults too, no fever."
     ]
    ],
    "src": [
     [
      "viro1-gastroenteritis",
      "Viral gastroenteritis",
      1
     ]
    ],
    "answer": "Gastroenteritis"
   },
   {
    "id": "h",
    "label": "Danger",
    "list": "shock",
    "q": "Sunken eyes, few wet nappies, fast pulse. What threatens him?",
    "ev": "His capillary refill is 3 seconds.",
    "hints": [
     "Fluid lost.",
     "Sunken eyes.",
     "Little urine.",
     "Fast heart.",
     "Flat veins."
    ],
    "key": 4,
    "why": "Fluid loss with tachycardia and slow capillary refill: hypovolaemia, which can progress to shock.",
    "contenders": [
     [
      "Hypovolaemic shock",
      "Fluid loss."
     ],
     [
      "Septic shock",
      "Bacterial infection."
     ],
     [
      "Cardiogenic shock",
      "Heart."
     ],
     [
      "Anaphylactic shock",
      "Allergen."
     ]
    ],
    "src": [
     [
      "physio1-cardiovascular",
      "The cardiovascular system",
      1
     ]
    ],
    "answer": "Hypovolaemic shock",
    "enrich": "Grading dehydration is beyond the slides."
   },
   {
    "id": "r",
    "label": "Rehydrate",
    "list": "edrug",
    "q": "He can drink small sips. First treatment?",
    "ev": "Moderate dehydration.",
    "hints": [
     "Mouth or nasogastric tube.",
     "Glucose and sodium.",
     "Small frequent amounts.",
     "Co-transport in the gut.",
     "Cheap."
    ],
    "key": 3,
    "why": "Oral rehydration solution works through glucose-sodium co-transport, even in diarrhoea.",
    "contenders": [
     [
      "Oral rehydration solution",
      "First line."
     ],
     [
      "IV Ringer lactate",
      "For severe dehydration."
     ],
     [
      "IM adrenaline",
      "No."
     ],
     [
      "IV hydrocortisone",
      "No."
     ]
    ],
    "src": [
     [
      "physio1-absorption",
      "Intestinal absorption",
      1
     ],
     [
      "viro1-gastroenteritis",
      "Viral gastroenteritis",
      1
     ]
    ],
    "answer": "Oral rehydration solution"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which quick stool test confirms the virus?",
    "ev": "For the outbreak record.",
    "hints": [
     "Stool.",
     "Minutes.",
     "Specific.",
     "Antigen detection.",
     "Rotavirus."
    ],
    "key": 3,
    "why": "A rapid stool antigen test detects rotavirus.",
    "contenders": [
     [
      "Rapid stool antigen test",
      "Rotavirus antigen."
     ],
     [
      "Stool culture",
      "Bacteria."
     ],
     [
      "Blood cultures",
      "No."
     ],
     [
      "Viral PCR",
      "Possible, but slower here."
     ]
    ],
    "src": [
     [
      "viro1-gastroenteritis",
      "Viral gastroenteritis",
      1
     ]
    ],
    "answer": "Rapid stool antigen test",
    "enrich": "Rapid antigen tests for rotavirus are beyond the slides."
   },
   {
    "id": "v",
    "label": "Virus",
    "list": "virus",
    "q": "Which virus?",
    "ev": "Wheel-like under the electron microscope.",
    "hints": [
     "Double-stranded RNA.",
     "No envelope.",
     "Wheel shape.",
     "Faecal-oral.",
     "Oral live vaccine."
    ],
    "key": 1,
    "why": "Rotavirus, a non-enveloped double-stranded RNA virus with a wheel shape, the commonest cause of severe infant diarrhoea. An oral live vaccine exists.",
    "contenders": [
     [
      "Rotavirus",
      "Infants, vaccine."
     ],
     [
      "Norovirus",
      "All ages, outbreaks, short."
     ],
     [
      "Hepatitis A virus",
      "Liver."
     ],
     [
      "Influenza A virus",
      "Respiratory."
     ]
    ],
    "src": [
     [
      "viro1-gastroenteritis",
      "Viral gastroenteritis",
      1
     ]
    ],
    "answer": "Rotavirus"
   }
  ],
  "n": 55
 },
 {
  "title": "A small baby who failed the hearing test",
  "who": "Boy, newborn",
  "tag": "Maternity",
  "vit": [
   [
    "HR",
    "148"
   ],
   [
    "BP",
    "68/40"
   ],
   [
    "RR",
    "44"
   ],
   [
    "SpO₂",
    "96%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "Born small for dates. Petechiae on his skin, a large liver and spleen, jaundice. He failed his newborn hearing screen. His mother had a flu-like illness early in pregnancy.",
  "dx": "Congenital cytomegalovirus infection",
  "outcome": "Antiviral treatment for six months. Hearing aids and follow-up.",
  "takeaways": [
   "A small baby with petechiae, hepatosplenomegaly, jaundice and hearing loss: think congenital infection, most often CMV.",
   "CMV is the commonest congenital infection and a leading cause of hearing loss.",
   "Ganciclovir or valganciclovir treats symptomatic babies."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is your leading diagnosis?",
    "ev": "Head scan: calcifications around the ventricles.",
    "hints": [
     "Small for dates.",
     "Petechiae.",
     "Big liver and spleen.",
     "Hearing loss.",
     "Brain calcifications."
    ],
    "key": 4,
    "why": "Growth restriction, petechiae, hepatosplenomegaly, hearing loss and periventricular calcifications: congenital CMV.",
    "contenders": [
     [
      "Congenital CMV infection",
      "Commonest congenital infection."
     ],
     [
      "Infectious mononucleosis",
      "Adolescents."
     ],
     [
      "Sepsis",
      "Bacterial, acute."
     ],
     [
      "Haemolytic anaemia",
      "Rhesus or ABO, no calcifications."
     ]
    ],
    "src": [
     [
      "viro1-herpesviruses",
      "Herpesviruses",
      1
     ]
    ],
    "answer": "Congenital CMV infection",
    "enrich": "The clinical picture of congenital CMV is beyond the slides."
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test confirms congenital infection?",
    "ev": "In the first three weeks of life.",
    "hints": [
     "Urine or saliva.",
     "Viral DNA.",
     "Within 21 days.",
     "Later it could be acquired after birth.",
     "PCR."
    ],
    "key": 2,
    "why": "CMV PCR on urine or saliva in the first three weeks confirms congenital infection.",
    "contenders": [
     [
      "Viral PCR",
      "Within 21 days."
     ],
     [
      "Monospot test",
      "EBV, older."
     ],
     [
      "Blood cultures",
      "Bacteria."
     ],
     [
      "Throat swab",
      "Strep."
     ]
    ],
    "src": [
     [
      "viro1-diagnosis",
      "Laboratory diagnosis of viral infections",
      1
     ]
    ],
    "answer": "Viral PCR"
   },
   {
    "id": "v",
    "label": "Virus",
    "list": "virus",
    "q": "Which virus?",
    "ev": "Owl's eye inclusions in cells.",
    "hints": [
     "A herpesvirus.",
     "Owl's eye inclusions.",
     "Crosses the placenta.",
     "Body fluids.",
     "Commonest congenital infection."
    ],
    "key": 1,
    "why": "Cytomegalovirus, a herpesvirus with owl's eye inclusions, crosses the placenta.",
    "contenders": [
     [
      "Cytomegalovirus",
      "Owl's eye."
     ],
     [
      "Epstein-Barr virus",
      "B cells."
     ],
     [
      "Herpes simplex virus",
      "Usually acquired at birth."
     ],
     [
      "Measles virus",
      "Not congenital here."
     ]
    ],
    "src": [
     [
      "viro1-herpesviruses",
      "Herpesviruses",
      1
     ]
    ],
    "answer": "Cytomegalovirus"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "avir",
    "q": "Which antiviral?",
    "ev": "For six months, by mouth after starting IV.",
    "hints": [
     "CMV.",
     "Needs a viral kinase to activate.",
     "IV then oral form.",
     "Watch the neutrophils.",
     "Improves hearing outcomes."
    ],
    "key": 3,
    "why": "Ganciclovir (oral valganciclovir) treats symptomatic congenital CMV and improves hearing outcomes. It can lower neutrophils.",
    "contenders": [
     [
      "Ganciclovir",
      "CMV."
     ],
     [
      "Aciclovir",
      "HSV and VZV."
     ],
     [
      "Oseltamivir",
      "Influenza."
     ],
     [
      "Antiretroviral therapy",
      "HIV."
     ]
    ],
    "src": [
     [
      "viro1-vaccines-antivirals",
      "Vaccines and antiviral therapy",
      1
     ]
    ],
    "answer": "Ganciclovir"
   },
   {
    "id": "p",
    "label": "Placenta",
    "list": "ig",
    "q": "Why did his mother's antibodies not protect him?",
    "ev": "She caught it for the first time in pregnancy.",
    "hints": [
     "Primary infection in pregnancy.",
     "No antibodies yet.",
     "The protective antibody crosses the placenta.",
     "Later in pregnancy.",
     "Main serum class."
    ],
    "key": 2,
    "why": "A primary maternal infection means no pre-existing IgG. The virus crosses before maternal IgG can protect.",
    "contenders": [
     [
      "IgG",
      "Crosses the placenta."
     ],
     [
      "IgM",
      "Does not cross."
     ],
     [
      "IgA",
      "Breast milk."
     ],
     [
      "IgE",
      "Allergy."
     ]
    ],
    "src": [
     [
      "immuno1-immunoglobulins",
      "Immunoglobulins and antibody functions",
      1
     ],
     [
      "embryo1-placenta",
      "The placenta",
      1
     ]
    ],
    "answer": "IgG"
   }
  ],
  "n": 56
 },
 {
  "title": "Bloated after milk",
  "who": "Woman, 22",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "72"
   ],
   [
    "BP",
    "112/70"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "For a year, bloating, loud gurgling, wind and loose stools an hour or two after milky coffee or ice cream. Yoghurt and hard cheese are fine. No weight loss, no blood.",
  "dx": "Lactose intolerance (lactase deficiency)",
  "outcome": "Reduced milk, lactose-free products. Symptoms gone.",
  "takeaways": [
   "Bloating, gas and loose stools after milk: lactose intolerance.",
   "Undigested lactose draws water in and is fermented in the colon.",
   "The diarrhoea is osmotic: it stops with fasting."
  ],
  "stages": [
   {
    "id": "m",
    "label": "Stools",
    "list": "dmech",
    "q": "What kind of diarrhoea?",
    "ev": "It stops when she fasts.",
    "hints": [
     "After certain foods.",
     "Stops when fasting.",
     "Watery, with gas.",
     "No blood.",
     "Something unabsorbed pulls water."
    ],
    "key": 1,
    "why": "Diarrhoea triggered by a food that stops with fasting: osmotic diarrhoea, from an unabsorbed solute.",
    "contenders": [
     [
      "Osmotic diarrhoea",
      "Stops with fasting."
     ],
     [
      "Secretory diarrhoea",
      "Continues fasting."
     ],
     [
      "Invasive diarrhoea",
      "Blood, fever."
     ],
     [
      "Malabsorptive diarrhoea",
      "Fatty, weight loss."
     ]
    ],
    "src": [
     [
      "physio1-absorption",
      "Intestinal absorption",
      1
     ],
     [
      "physio1-small-intestine-motility",
      "Small intestine motility",
      1
     ]
    ],
    "answer": "Osmotic diarrhoea"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Diagnosis?",
    "ev": "Yoghurt and hard cheese are fine.",
    "hints": [
     "After milk.",
     "Bloating and gas.",
     "Osmotic diarrhoea.",
     "Yoghurt has less lactose.",
     "No weight loss."
    ],
    "key": 3,
    "why": "Symptoms after lactose, with an osmotic diarrhoea, no weight loss, tolerated fermented products: lactose intolerance.",
    "contenders": [
     [
      "Lactose intolerance",
      "Milk sugar."
     ],
     [
      "Coeliac disease",
      "Gluten, weight loss, deficiencies."
     ],
     [
      "Irritable bowel syndrome",
      "No clear food trigger."
     ],
     [
      "Giardiasis",
      "Infection, travellers."
     ]
    ],
    "src": [
     [
      "physio1-absorption",
      "Intestinal absorption",
      1
     ]
    ],
    "answer": "Lactose intolerance"
   },
   {
    "id": "e",
    "label": "Enzyme",
    "list": "enz",
    "q": "Which enzyme is missing?",
    "ev": "On the brush border.",
    "hints": [
     "Brush border enzyme.",
     "Splits a disaccharide.",
     "Into glucose and galactose.",
     "Falls after childhood in many people.",
     "Milk sugar."
    ],
    "key": 2,
    "why": "Lactase on the brush border splits lactose into glucose and galactose. Its activity falls after weaning in many adults.",
    "contenders": [
     [
      "Lactase",
      "Lactose digestion."
     ],
     [
      "Lipase",
      "Fat."
     ],
     [
      "Pyruvate kinase",
      "Glycolysis in red cells."
     ],
     [
      "Glucose-6-phosphate dehydrogenase",
      "Red cells, oxidants."
     ]
    ],
    "src": [
     [
      "physio1-absorption",
      "Intestinal absorption",
      1
     ],
     [
      "biochem1-carbohydrates",
      "Carbohydrates: structure and classification",
      1
     ]
    ],
    "answer": "Lactase"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test confirms it?",
    "ev": "She drinks a dose of lactose.",
    "hints": [
     "Drink lactose.",
     "Breathe into a bag every 30 minutes.",
     "Colonic bacteria ferment it.",
     "A gas rises in the breath.",
     "Hydrogen."
    ],
    "key": 4,
    "why": "After a lactose load, colonic bacteria ferment the undigested sugar and breath hydrogen rises.",
    "contenders": [
     [
      "Hydrogen breath test",
      "Fermentation gas."
     ],
     [
      "Faecal elastase",
      "Pancreas."
     ],
     [
      "Upper GI endoscopy",
      "Not needed."
     ],
     [
      "Stool culture",
      "Infection."
     ]
    ],
    "src": [
     [
      "physio1-absorption",
      "Intestinal absorption",
      1
     ]
    ],
    "answer": "Hydrogen breath test",
    "enrich": "The breath test is beyond the slides."
   },
   {
    "id": "g",
    "label": "Exclude",
    "list": "dx",
    "q": "Her sister has the same milk symptoms, plus weight loss and iron deficiency. Which disease can cause lactase loss and must be excluded?",
    "ev": "It flattens the villi.",
    "hints": [
     "Weight loss.",
     "Iron deficiency.",
     "Villi damaged.",
     "Lactase lives on the villi.",
     "Gluten."
    ],
    "key": 4,
    "why": "Coeliac disease damages the villi and causes malabsorption. Lactase on the brush border is lost with them, so lactose intolerance can be secondary.",
    "contenders": [
     [
      "Coeliac disease",
      "Villous damage."
     ],
     [
      "Lactose intolerance",
      "Does not explain weight loss and iron deficiency."
     ],
     [
      "Irritable bowel syndrome",
      "No weight loss."
     ],
     [
      "Gastroparesis",
      "Upper symptoms."
     ]
    ],
    "src": [
     [
      "physio1-absorption",
      "Intestinal absorption",
      1
     ]
    ],
    "answer": "Coeliac disease"
   }
  ],
  "n": 57
 },
 {
  "title": "Greasy stools and a drinker",
  "who": "Man, 52",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "84"
   ],
   [
    "BP",
    "132/82"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Heavy drinker for 25 years. Recurrent upper abdominal pain into the back. Now pale, bulky, oily stools that float, and he has lost 9 kg. New diabetes.",
  "dx": "Chronic pancreatitis with exocrine insufficiency and diabetes",
  "outcome": "Stopped alcohol, enzyme capsules with meals, insulin. Weight back up.",
  "takeaways": [
   "Alcohol, recurrent pain, steatorrhoea and diabetes: chronic pancreatitis.",
   "Faecal elastase under 200 µg/g means exocrine insufficiency.",
   "Enzymes are taken with every meal."
  ],
  "stages": [
   {
    "id": "m",
    "label": "Stools",
    "list": "dmech",
    "q": "What kind of diarrhoea?",
    "ev": "Oil floats in the toilet.",
    "hints": [
     "Bulky.",
     "Greasy.",
     "Foul.",
     "Floating.",
     "Weight loss."
    ],
    "key": 1,
    "why": "Bulky, greasy, floating stools with weight loss: malabsorptive diarrhoea (steatorrhoea).",
    "contenders": [
     [
      "Malabsorptive diarrhoea",
      "Steatorrhoea."
     ],
     [
      "Osmotic diarrhoea",
      "Watery, stops fasting."
     ],
     [
      "Invasive diarrhoea",
      "Blood."
     ],
     [
      "Secretory diarrhoea",
      "Watery, large volumes."
     ]
    ],
    "src": [
     [
      "physio1-pancreas",
      "Exocrine pancreas",
      1
     ]
    ],
    "answer": "Malabsorptive diarrhoea"
   },
   {
    "id": "e",
    "label": "Enzyme",
    "list": "enz",
    "q": "Which enzyme deficiency causes the fatty stools?",
    "ev": "Made by the acinar cells.",
    "hints": [
     "Pancreatic.",
     "Splits triglycerides.",
     "Needs colipase.",
     "Secreted in active form.",
     "Fat digestion."
    ],
    "key": 1,
    "why": "Pancreatic lipase digests triglycerides. Without it fat passes into the stool.",
    "contenders": [
     [
      "Lipase",
      "Fat digestion."
     ],
     [
      "Lactase",
      "Milk sugar."
     ],
     [
      "LDL receptor",
      "Cholesterol uptake."
     ],
     [
      "Pyruvate kinase",
      "Glycolysis."
     ]
    ],
    "src": [
     [
      "physio1-pancreas",
      "Exocrine pancreas",
      1
     ]
    ],
    "answer": "Lipase"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which stool test shows pancreatic failure?",
    "ev": "A simple sample.",
    "hints": [
     "Stool.",
     "An enzyme not destroyed in the gut.",
     "Under 200 µg/g.",
     "Exocrine insufficiency.",
     "Elastase."
    ],
    "key": 3,
    "why": "Faecal elastase under 200 µg/g indicates exocrine pancreatic insufficiency.",
    "contenders": [
     [
      "Faecal elastase",
      "Pancreatic function."
     ],
     [
      "Hydrogen breath test",
      "Lactose."
     ],
     [
      "Stool culture",
      "Infection."
     ],
     [
      "Faecal occult blood test",
      "Bleeding."
     ]
    ],
    "src": [
     [
      "physio1-pancreas",
      "Exocrine pancreas",
      1
     ]
    ],
    "answer": "Faecal elastase"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Calcifications in the pancreas on CT. Diagnosis?",
    "ev": "Recurrent pain for years.",
    "hints": [
     "Alcohol.",
     "Recurrent pain.",
     "Calcifications.",
     "Exocrine and endocrine failure.",
     "Years."
    ],
    "key": 2,
    "why": "Alcohol, recurrent pain, calcifications, steatorrhoea and diabetes: chronic pancreatitis.",
    "contenders": [
     [
      "Chronic pancreatitis",
      "Calcified, failing gland."
     ],
     [
      "Acute pancreatitis",
      "Single acute episode."
     ],
     [
      "Pancreatic head cancer",
      "Painless jaundice."
     ],
     [
      "Coeliac disease",
      "Gluten."
     ]
    ],
    "src": [
     [
      "physio1-pancreas",
      "Exocrine pancreas",
      1
     ]
    ],
    "answer": "Chronic pancreatitis"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "gdrug",
    "q": "What helps his digestion?",
    "ev": "With every meal.",
    "hints": [
     "Capsules.",
     "Taken with meals.",
     "Replace lipase and proteases.",
     "Improve weight.",
     "Pancreatin."
    ],
    "key": 0,
    "why": "Pancreatic enzyme capsules taken with each meal replace the missing enzymes.",
    "contenders": [
     [
      "Pancreatic enzyme replacement",
      "With meals."
     ],
     [
      "Metoclopramide",
      "Prokinetic."
     ],
     [
      "Oral iron",
      "Iron."
     ],
     [
      "Oral antacid",
      "Acid."
     ]
    ],
    "src": [
     [
      "physio1-pancreas",
      "Exocrine pancreas",
      1
     ]
    ],
    "answer": "Pancreatic enzyme replacement",
    "enrich": "Enzyme replacement is beyond the slides."
   }
  ],
  "n": 58
 },
 {
  "title": "No meconium for two days",
  "who": "Boy, 3 days",
  "tag": "Maternity",
  "vit": [
   [
    "HR",
    "148"
   ],
   [
    "BP",
    "70/42"
   ],
   [
    "RR",
    "44"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "Did not pass meconium in the first 48 hours. Swollen abdomen, green vomiting. When the doctor did a rectal exam, there was an explosive gush of stool and gas.",
  "dx": "Hirschsprung disease (rectosigmoid aganglionosis)",
  "outcome": "Rectal biopsy confirmed it. The aganglionic segment was removed.",
  "takeaways": [
   "Delayed meconium, distension and an explosive stool after rectal exam: Hirschsprung disease.",
   "Absent ganglion cells in the distal bowel: it cannot relax.",
   "Neural crest cells failed to migrate all the way."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is your leading diagnosis?",
    "ev": "A term baby.",
    "hints": [
     "No meconium in 48 hours.",
     "Distension.",
     "Green vomiting.",
     "Explosive stool after the finger.",
     "Boy."
    ],
    "key": 3,
    "why": "Delayed meconium, distension, bilious vomiting and an explosive stool after rectal exam: Hirschsprung disease.",
    "contenders": [
     [
      "Hirschsprung disease",
      "Aganglionic segment."
     ],
     [
      "Pyloric stenosis",
      "Non-bilious vomiting, weeks later."
     ],
     [
      "Gastroenteritis",
      "Diarrhoea, infection."
     ],
     [
      "Intestinal obstruction",
      "True, but name the cause."
     ]
    ],
    "src": [
     [
      "physio1-colon-motility",
      "Colon motility",
      1
     ],
     [
      "physio1-anorectal",
      "Anorectal motility",
      1
     ]
    ],
    "answer": "Hirschsprung disease"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test proves it?",
    "ev": "Tissue from the rectum.",
    "hints": [
     "Tissue sample.",
     "From the rectum.",
     "Looks for nerve cells.",
     "Absent ganglion cells.",
     "Suction."
    ],
    "key": 2,
    "why": "A rectal suction biopsy shows absent ganglion cells.",
    "contenders": [
     [
      "Rectal biopsy",
      "Absent ganglia."
     ],
     [
      "Colonoscopy",
      "Cannot see ganglia."
     ],
     [
      "Stool culture",
      "Infection."
     ],
     [
      "Hydrogen breath test",
      "Lactose."
     ]
    ],
    "src": [
     [
      "physio1-colon-motility",
      "Colon motility",
      1
     ]
    ],
    "answer": "Rectal biopsy"
   },
   {
    "id": "m",
    "label": "Mechanism",
    "list": "dx",
    "q": "Why can't the bowel empty?",
    "ev": "The narrow segment is the diseased one. The dilated bowel above is normal.",
    "hints": [
     "No enteric neurons in the segment.",
     "No relaxation.",
     "Tonic contraction.",
     "Functional obstruction.",
     "Bowel above dilates."
    ],
    "key": 3,
    "why": "Without enteric neurons the distal segment cannot relax: a functional obstruction, with dilated bowel above it.",
    "contenders": [
     [
      "Intestinal obstruction",
      "Functional."
     ],
     [
      "Slow-transit constipation",
      "Adults, no absent neurons."
     ],
     [
      "Gastroparesis",
      "Stomach."
     ],
     [
      "Irritable bowel syndrome",
      "Functional, benign."
     ]
    ],
    "src": [
     [
      "physio1-colon-motility",
      "Colon motility",
      1
     ]
    ],
    "answer": "Intestinal obstruction"
   },
   {
    "id": "e",
    "label": "Embryo",
    "list": "origin",
    "q": "Which embryonic cells failed to reach the rectum?",
    "ev": "They form the enteric nervous system.",
    "hints": [
     "Migrate from cranial to caudal.",
     "Form ganglia.",
     "Neural crest origin.",
     "Stopped short.",
     "Most often in the rectosigmoid."
    ],
    "key": 2,
    "why": "Neural crest cells migrate down the gut to form enteric ganglia. Their arrest leaves the distal segment aganglionic.",
    "contenders": [
     [
      "Neural crest",
      "Forms enteric neurons."
     ],
     [
      "Neural tube",
      "Brain and spinal cord."
     ],
     [
      "Endoderm",
      "Gut lining."
     ],
     [
      "Splanchnic mesoderm",
      "Gut muscle."
     ]
    ],
    "src": [
     [
      "embryo1-git",
      "Development of the digestive system",
      1
     ]
    ],
    "answer": "Neural crest"
   },
   {
    "id": "a",
    "label": "Reflex",
    "list": "test",
    "q": "Which test shows the internal sphincter fails to relax when the rectum is distended?",
    "ev": "A balloon in the rectum and pressure sensors.",
    "hints": [
     "Rectal distension.",
     "Internal anal sphincter should relax.",
     "Here it does not.",
     "Rectoanal inhibitory reflex.",
     "Needs intrinsic neurons."
    ],
    "key": 3,
    "why": "Anorectal manometry shows the rectoanal inhibitory reflex, relaxation of the internal sphincter on rectal distension. It needs intrinsic neurons and is absent in Hirschsprung disease.",
    "contenders": [
     [
      "Anorectal manometry",
      "Reflex absent."
     ],
     [
      "Oesophageal manometry",
      "Oesophagus."
     ],
     [
      "Colonoscopy",
      "Sees the lining only."
     ],
     [
      "Rectal biopsy",
      "Proves it, but does not test the reflex."
     ]
    ],
    "src": [
     [
      "physio1-anorectal",
      "Anorectal motility",
      1
     ]
    ],
    "answer": "Anorectal manometry"
   }
  ],
  "n": 59
 },
 {
  "title": "Full after three bites",
  "who": "Woman, 34",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "78"
   ],
   [
    "BP",
    "118/74"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Type 1 diabetes for 20 years, HbA1c always high. Months of fullness after a few bites, bloating and vomiting of food eaten the day before. Her sugars swing unpredictably. Endoscopy: no blockage.",
  "dx": "Diabetic gastroparesis",
  "outcome": "Better glucose control, small low-fat meals and a short course of a prokinetic.",
  "takeaways": [
   "Early fullness and vomiting of old food without obstruction: gastroparesis.",
   "Long-standing diabetes damages the vagus.",
   "A gastric emptying study confirms it."
  ],
  "stages": [
   {
    "id": "s",
    "label": "Symptom",
    "list": "dx",
    "q": "Food from yesterday in the vomit, no blockage on endoscopy. What is wrong?",
    "ev": "The stomach empties too slowly.",
    "hints": [
     "Early satiety.",
     "Bloating.",
     "Old food vomited.",
     "No obstruction.",
     "Long diabetes."
    ],
    "key": 3,
    "why": "Delayed gastric emptying without mechanical obstruction: gastroparesis.",
    "contenders": [
     [
      "Gastroparesis",
      "No obstruction."
     ],
     [
      "Pyloric stenosis",
      "Mechanical, infants."
     ],
     [
      "Peptic ulcer",
      "Pain, endoscopy finds it."
     ],
     [
      "Gastroenteritis",
      "Acute, diarrhoea."
     ]
    ],
    "src": [
     [
      "physio1-gastric-motility",
      "Gastric motility",
      1
     ]
    ],
    "answer": "Gastroparesis"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test proves slow emptying?",
    "ev": "A meal with a tracer.",
    "hints": [
     "Labelled meal.",
     "Imaging over hours.",
     "Measures what is left.",
     "Over 10% at 4 hours is delayed.",
     "Scintigraphy."
    ],
    "key": 4,
    "why": "A gastric emptying scintigraphy with a labelled meal measures how much stays in the stomach over hours.",
    "contenders": [
     [
      "Gastric emptying study",
      "Measures emptying."
     ],
     [
      "Upper GI endoscopy",
      "Rules out obstruction only."
     ],
     [
      "Barium swallow",
      "Oesophagus."
     ],
     [
      "Oesophageal manometry",
      "Oesophagus."
     ]
    ],
    "src": [
     [
      "physio1-gastric-motility",
      "Gastric motility",
      1
     ]
    ],
    "answer": "Gastric emptying study",
    "enrich": "The 4-hour threshold is beyond the course."
   },
   {
    "id": "n",
    "label": "Nerve",
    "list": "cn",
    "q": "Which nerve damage explains it?",
    "ev": "It drives antral contractions and relaxation of the fundus.",
    "hints": [
     "Parasympathetic.",
     "Damaged by long diabetes.",
     "Like after a vagotomy.",
     "Cranial nerve X.",
     "Controls accommodation and grinding."
    ],
    "key": 2,
    "why": "Diabetic autonomic neuropathy damages the vagus, which controls fundic accommodation and antral grinding, as after a vagotomy.",
    "contenders": [
     [
      "Vagus nerve",
      "Parasympathetic to the stomach."
     ],
     [
      "Glossopharyngeal nerve",
      "Pharynx and parotid."
     ],
     [
      "Hypoglossal nerve",
      "Tongue."
     ],
     [
      "Facial nerve",
      "Face, salivary glands."
     ]
    ],
    "src": [
     [
      "physio1-gastric-motility",
      "Gastric motility",
      1
     ]
    ],
    "answer": "Vagus nerve"
   },
   {
    "id": "h",
    "label": "Why",
    "list": "test",
    "q": "Which test explains why her nerves were damaged?",
    "ev": "Average glucose over three months.",
    "hints": [
     "Blood.",
     "3 months.",
     "Hers is always high.",
     "Glycated haemoglobin.",
     "Diabetes control."
    ],
    "key": 2,
    "why": "HbA1c reflects glucose over about three months: years of poor control cause autonomic neuropathy.",
    "contenders": [
     [
      "HbA1c",
      "3-month average."
     ],
     [
      "Capillary blood glucose",
      "One moment only."
     ],
     [
      "TSH and FT4",
      "Thyroid."
     ],
     [
      "Liver tests",
      "Liver."
     ]
    ],
    "src": [
     [
      "physio1-endocrine-intro",
      "Introduction to endocrine physiology",
      1
     ]
    ],
    "answer": "HbA1c"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "gdrug",
    "q": "Which drug speeds emptying?",
    "ev": "A dopamine antagonist.",
    "hints": [
     "Prokinetic.",
     "Blocks dopamine D2.",
     "Also anti-emetic.",
     "Short courses.",
     "Can cause movement side effects."
    ],
    "key": 1,
    "why": "Metoclopramide, a D2 antagonist, is a prokinetic and anti-emetic, used in short courses.",
    "contenders": [
     [
      "Metoclopramide",
      "Prokinetic."
     ],
     [
      "Oral antacid",
      "Acid only."
     ],
     [
      "IV proton pump inhibitor",
      "Acid."
     ],
     [
      "Ibuprofen",
      "Harms the stomach."
     ]
    ],
    "src": [
     [
      "physio1-gastric-motility",
      "Gastric motility",
      1
     ]
    ],
    "answer": "Metoclopramide"
   }
  ],
  "n": 60
 },
 {
  "title": "Ulcers everywhere",
  "who": "Man, 45",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "96"
   ],
   [
    "BP",
    "124/78"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "Burning epigastric pain for a year despite PPIs, and loose, sometimes greasy stools. Endoscopy: three ulcers, one in the jejunum. H. pylori negative, no NSAIDs.",
  "dx": "Zollinger-Ellison syndrome (gastrinoma)",
  "outcome": "High-dose PPI, then a pancreatic gastrinoma was removed.",
  "takeaways": [
   "Multiple, distal or resistant ulcers without H. pylori or NSAIDs: think gastrinoma.",
   "Gastrin drives massive acid output.",
   "Acid inactivates lipase and floods the gut: diarrhoea."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What do you suspect?",
    "ev": "An ulcer beyond the duodenum.",
    "hints": [
     "Multiple ulcers.",
     "One in the jejunum.",
     "Resistant to treatment.",
     "No H. pylori, no NSAIDs.",
     "Diarrhoea."
    ],
    "key": 1,
    "why": "Multiple, distal, resistant ulcers without the usual causes: Zollinger-Ellison syndrome.",
    "contenders": [
     [
      "Zollinger-Ellison syndrome",
      "Gastrinoma."
     ],
     [
      "Peptic ulcer",
      "Usually single, H. pylori or NSAIDs."
     ],
     [
      "Coeliac disease",
      "No ulcers."
     ],
     [
      "Gastroparesis",
      "No ulcers."
     ]
    ],
    "src": [
     [
      "physio1-gastric-secretion",
      "Gastric secretion",
      1
     ]
    ],
    "answer": "Zollinger-Ellison syndrome"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which blood test supports it?",
    "ev": "Off PPIs if safe.",
    "hints": [
     "Blood.",
     "A hormone.",
     "Very high.",
     "Fasting.",
     "Stimulates parietal cells."
    ],
    "key": 4,
    "why": "A very high fasting gastrin with acid in the stomach suggests a gastrinoma.",
    "contenders": [
     [
      "Fasting gastrin",
      "Hormone level."
     ],
     [
      "Prolactin",
      "Pituitary."
     ],
     [
      "IGF-1",
      "GH."
     ],
     [
      "Liver tests",
      "Liver."
     ]
    ],
    "src": [
     [
      "physio1-gastric-secretion",
      "Gastric secretion",
      1
     ]
    ],
    "answer": "Fasting gastrin"
   },
   {
    "id": "c",
    "label": "Cell",
    "list": "cell",
    "q": "Which gastric cell does gastrin drive to make acid?",
    "ev": "It also makes intrinsic factor.",
    "hints": [
     "Fundus and body.",
     "H⁺/K⁺ ATPase.",
     "Intrinsic factor too.",
     "Gastrin, histamine, ACh.",
     "Many mitochondria."
    ],
    "key": 2,
    "why": "Parietal cells secrete HCl and intrinsic factor, stimulated by gastrin, histamine and ACh.",
    "contenders": [
     [
      "Parietal cell",
      "HCl."
     ],
     [
      "Chief cell",
      "Pepsinogen."
     ],
     [
      "G cell",
      "Makes gastrin, normally."
     ],
     [
      "D cell",
      "Somatostatin."
     ]
    ],
    "src": [
     [
      "physio1-gastric-secretion",
      "Gastric secretion",
      1
     ]
    ],
    "answer": "Parietal cell"
   },
   {
    "id": "b",
    "label": "Brake",
    "list": "cell",
    "q": "Normally, acid in the antrum switches gastrin off. Which cell does that?",
    "ev": "It is the brake.",
    "hints": [
     "Antrum.",
     "Senses acid.",
     "Releases somatostatin.",
     "Inhibits G cells.",
     "Paracrine."
    ],
    "key": 2,
    "why": "D cells release somatostatin when acid rises, inhibiting gastrin. A gastrinoma escapes this brake.",
    "contenders": [
     [
      "D cell",
      "Somatostatin."
     ],
     [
      "G cell",
      "Gastrin."
     ],
     [
      "Parietal cell",
      "Acid."
     ],
     [
      "Chief cell",
      "Pepsinogen."
     ]
    ],
    "src": [
     [
      "physio1-gastric-secretion",
      "Gastric secretion",
      1
     ]
    ],
    "answer": "D cell"
   },
   {
    "id": "r",
    "label": "Diarrhoea",
    "list": "enz",
    "q": "Why the diarrhoea? Acid inactivates which pancreatic enzyme?",
    "ev": "Fat is not digested.",
    "hints": [
     "Duodenum too acidic.",
     "Pancreatic enzyme.",
     "Needs alkaline pH.",
     "Fat digestion fails.",
     "Steatorrhoea."
    ],
    "key": 0,
    "why": "Massive acid lowers the duodenal pH and inactivates pancreatic lipase, so fat is not digested. The sheer volume of acid secretion adds to the diarrhoea.",
    "contenders": [
     [
      "Lipase",
      "Inactivated by acid."
     ],
     [
      "Lactase",
      "Brush border."
     ],
     [
      "Pyruvate kinase",
      "Glycolysis."
     ],
     [
      "LDL receptor",
      "Cholesterol uptake."
     ]
    ],
    "src": [
     [
      "physio1-pancreas",
      "Exocrine pancreas",
      1
     ],
     [
      "physio1-gastric-secretion",
      "Gastric secretion",
      1
     ]
    ],
    "answer": "Lipase",
    "enrich": "Acid inactivating lipase in gastrinoma is beyond the slides."
   }
  ],
  "n": 61
 },
 {
  "title": "Fainting without warning",
  "who": "Man, 78",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "34"
   ],
   [
    "BP",
    "150/60"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "97%"
   ],
   [
    "T",
    "36.6"
   ]
  ],
  "line": "Three sudden blackouts this week, no warning, pale then flushed on waking. Pulse 34 and regular. Cannon waves in his neck.",
  "dx": "Complete (third-degree) heart block with Stokes-Adams attacks",
  "outcome": "Temporary pacing, then a permanent pacemaker. No more blackouts.",
  "takeaways": [
   "Sudden blackouts with a very slow pulse: think complete heart block.",
   "P waves and QRS complexes march independently.",
   "A permanent pacemaker is the treatment."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "First test?",
    "ev": "Check the rhythm.",
    "hints": [
     "Quick.",
     "At the bedside.",
     "12 leads.",
     "Shows P and QRS.",
     "Slow pulse."
    ],
    "key": 3,
    "why": "The ECG shows the rhythm and the relation between P waves and QRS.",
    "contenders": [
     [
      "ECG",
      "Rhythm."
     ],
     [
      "Echocardiography",
      "Structure."
     ],
     [
      "Brain CT",
      "Not first."
     ],
     [
      "Troponin",
      "Damage."
     ]
    ],
    "src": [
     [
      "physio1-ecg",
      "Electrocardiography (ECG)",
      1
     ]
    ],
    "answer": "ECG"
   },
   {
    "id": "r",
    "label": "Rhythm",
    "list": "rhythm",
    "q": "P waves at 80, broad QRS at 34, no relation. Rhythm?",
    "ev": "Atria and ventricles disconnected.",
    "hints": [
     "P waves regular.",
     "QRS regular but slow.",
     "No link between them.",
     "Escape rhythm.",
     "AV dissociation."
    ],
    "key": 2,
    "why": "P waves and QRS complexes at independent rates: complete (third-degree) AV block with a ventricular escape rhythm.",
    "contenders": [
     [
      "Complete heart block",
      "AV dissociation."
     ],
     [
      "Sinus bradycardia",
      "Every P followed by QRS."
     ],
     [
      "Atrial fibrillation",
      "No P waves."
     ],
     [
      "Atrial flutter",
      "Saw-tooth."
     ]
    ],
    "src": [
     [
      "physio1-ecg",
      "Electrocardiography (ECG)",
      1
     ]
    ],
    "answer": "Complete heart block"
   },
   {
    "id": "w",
    "label": "Where",
    "list": "cond",
    "q": "Which structure normally delays the impulse between atria and ventricles?",
    "ev": "Its delay makes the PR interval.",
    "hints": [
     "In the interatrial septum.",
     "Slows conduction.",
     "Makes most of the PR interval.",
     "Here nothing passes.",
     "Between atria and ventricles."
    ],
    "key": 2,
    "why": "The AV node delays the impulse (the PR interval). In complete block no atrial impulse reaches the ventricles. With a broad, slow escape rhythm, the block usually lies below the node, in the His-Purkinje system.",
    "contenders": [
     [
      "Atrioventricular node",
      "AV conduction."
     ],
     [
      "Sinoatrial node",
      "Its P waves are normal."
     ],
     [
      "Bundle of His",
      "Carries the impulse on. In older people the block often lies here."
     ],
     [
      "Purkinje fibres",
      "Ventricles."
     ]
    ],
    "src": [
     [
      "physio1-heart",
      "Physiology of the heart",
      1
     ],
     [
      "physio1-ecg",
      "Electrocardiography (ECG)",
      1
     ]
    ],
    "answer": "Atrioventricular node"
   },
   {
    "id": "m",
    "label": "Escape",
    "list": "cond",
    "q": "Broad QRS at 34 per minute. Where does this escape rhythm come from?",
    "ev": "The slowest pacemaker of the heart.",
    "hints": [
     "Below the block.",
     "Broad QRS.",
     "Very slow.",
     "20 to 40 per minute.",
     "In the ventricles."
    ],
    "key": 3,
    "why": "A broad, very slow escape rhythm comes from the ventricular conduction system. Its pauses stop cardiac output and cause the blackouts.",
    "contenders": [
     [
      "Purkinje fibres",
      "Ventricular escape, 20-40."
     ],
     [
      "Atrioventricular node",
      "Junctional escape is narrow, 40-60."
     ],
     [
      "Sinoatrial node",
      "Drives the P waves."
     ],
     [
      "Bundle of His",
      "Would give a narrow QRS."
     ]
    ],
    "src": [
     [
      "physio1-heart",
      "Physiology of the heart",
      1
     ],
     [
      "physio1-ecg",
      "Electrocardiography (ECG)",
      1
     ]
    ],
    "answer": "Purkinje fibres"
   },
   {
    "id": "x",
    "label": "Treatment",
    "list": "tx",
    "q": "Lasting treatment?",
    "ev": "An electrical device.",
    "hints": [
     "Device.",
     "Under the skin.",
     "Lead in the right ventricle.",
     "Paces when the heart is slow.",
     "Permanent."
    ],
    "key": 4,
    "why": "A permanent pacemaker treats symptomatic complete heart block.",
    "contenders": [
     [
      "Permanent pacemaker",
      "Paces the ventricles."
     ],
     [
      "Beta-blocker",
      "Slows it more."
     ],
     [
      "Primary angioplasty",
      "Coronaries."
     ],
     [
      "Observation on the ward",
      "Dangerous."
     ]
    ],
    "src": [
     [
      "physio1-ecg",
      "Electrocardiography (ECG)",
      1
     ]
    ],
    "answer": "Permanent pacemaker",
    "enrich": "Pacemakers are beyond the slides."
   }
  ],
  "n": 62
 },
 {
  "title": "Yellow lumps on his tendons",
  "who": "Man, 32",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "72"
   ],
   [
    "BP",
    "128/80"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Chest pain on exertion. Yellow lumps on his Achilles tendons and knuckles, a white ring around his irises. His father had a heart attack at 40.",
  "dx": "Heterozygous familial hypercholesterolaemia with early coronary disease",
  "outcome": "High-dose statin. Family screening found his sister affected.",
  "takeaways": [
   "Tendon xanthomas, early arcus and early heart disease in the family: familial hypercholesterolaemia.",
   "A faulty LDL receptor leaves LDL in the blood.",
   "Screen the family."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which blood test first?",
    "ev": "Fasting or not.",
    "hints": [
     "Blood.",
     "Cholesterol.",
     "LDL and HDL.",
     "Triglycerides.",
     "Dyslipidaemia."
    ],
    "key": 1,
    "why": "A lipid profile measures total, LDL and HDL cholesterol and triglycerides.",
    "contenders": [
     [
      "Lipid profile",
      "Cholesterol."
     ],
     [
      "HbA1c",
      "Diabetes."
     ],
     [
      "TSH and FT4",
      "Thyroid."
     ],
     [
      "Liver tests",
      "Liver."
     ]
    ],
    "src": [
     [
      "biochem1-lipids",
      "Lipids: structure, classes and lipoproteins",
      1
     ]
    ],
    "answer": "Lipid profile"
   },
   {
    "id": "l",
    "label": "Which",
    "list": "lipo",
    "q": "Which particle is very high?",
    "ev": "The bad cholesterol.",
    "hints": [
     "Carries cholesterol to tissues.",
     "Atherogenic.",
     "Taken up by a receptor.",
     "Bad cholesterol.",
     "Very high here."
    ],
    "key": 3,
    "why": "LDL, the bad cholesterol, is very high.",
    "contenders": [
     [
      "LDL",
      "Bad cholesterol."
     ],
     [
      "HDL",
      "Good cholesterol."
     ],
     [
      "Chylomicrons",
      "Dietary fat."
     ],
     [
      "VLDL",
      "Triglycerides."
     ]
    ],
    "src": [
     [
      "biochem1-lipids",
      "Lipids: structure, classes and lipoproteins",
      1
     ]
    ],
    "answer": "LDL"
   },
   {
    "id": "e",
    "label": "Defect",
    "list": "enz",
    "q": "Which protein is faulty?",
    "ev": "It pulls LDL out of the blood into the liver.",
    "hints": [
     "On the liver cell surface.",
     "Binds apoB-100.",
     "5 domains.",
     "Endocytosis.",
     "Clears LDL."
    ],
    "key": 2,
    "why": "The LDL receptor, with 5 domains, takes up LDL. When faulty, LDL stays in the blood.",
    "contenders": [
     [
      "LDL receptor",
      "Clears LDL."
     ],
     [
      "Lipase",
      "Digestion."
     ],
     [
      "Lactase",
      "Lactose."
     ],
     [
      "Phenylalanine hydroxylase",
      "Amino acids."
     ]
    ],
    "src": [
     [
      "biochem1-lipids",
      "Lipids: structure, classes and lipoproteins",
      1
     ]
    ],
    "answer": "LDL receptor"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "gdx",
    "q": "Diagnosis?",
    "ev": "His father at 40.",
    "hints": [
     "LDL very high.",
     "Tendon xanthomas.",
     "Early arcus.",
     "Early heart attacks in the family.",
     "Receptor defect."
    ],
    "key": 1,
    "why": "Very high LDL with tendon xanthomas and early coronary disease in the family: familial hypercholesterolaemia.",
    "contenders": [
     [
      "Familial hypercholesterolaemia",
      "LDL receptor."
     ],
     [
      "Type 2 diabetes",
      "Glucose."
     ],
     [
      "Marfan syndrome",
      "Aorta, tall."
     ],
     [
      "Haemochromatosis",
      "Iron."
     ]
    ],
    "src": [
     [
      "biochem1-lipids",
      "Lipids: structure, classes and lipoproteins",
      1
     ]
    ],
    "answer": "Familial hypercholesterolaemia"
   },
   {
    "id": "i",
    "label": "Inheritance",
    "list": "inh",
    "q": "His sister may have it too. Inheritance?",
    "ev": "Each child of an affected parent has a 50% risk.",
    "hints": [
     "Every generation.",
     "Men and women.",
     "One faulty copy enough.",
     "Homozygotes much worse.",
     "50% to each child."
    ],
    "key": 4,
    "why": "FH is autosomal dominant: one faulty copy causes disease, each child has a 50% risk.",
    "contenders": [
     [
      "Autosomal dominant",
      "Every generation."
     ],
     [
      "Autosomal recessive",
      "Skips generations."
     ],
     [
      "X-linked recessive",
      "Mostly men."
     ],
     [
      "Mitochondrial",
      "Maternal."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ],
    "answer": "Autosomal dominant",
    "enrich": "The inheritance of FH is beyond the lipid lecture."
   }
  ],
  "n": 63
 },
 {
  "title": "A drowsy newborn boy",
  "who": "Boy, 3 days",
  "tag": "Maternity",
  "vit": [
   [
    "HR",
    "172"
   ],
   [
    "BP",
    "70/40"
   ],
   [
    "RR",
    "62"
   ],
   [
    "SpO₂",
    "97%"
   ],
   [
    "T",
    "36.5"
   ]
  ],
  "line": "Fed well for two days, then stopped feeding, vomited, and became sleepy and floppy. Breathing fast. Glucose normal, cultures pending. Two of his mother's brothers died in the first week of life.",
  "dx": "Ornithine transcarbamylase deficiency (urea cycle defect) with hyperammonaemia",
  "outcome": "Protein stopped, glucose infusion, ammonia scavengers and dialysis. Survived and was referred for a liver transplant.",
  "takeaways": [
   "A newborn well for a day or two then drowsy, vomiting and breathing fast: check ammonia.",
   "The urea cycle turns toxic ammonia into urea.",
   "OTC deficiency is the commonest urea cycle defect and is X-linked."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Sepsis screen is sent. Which test must not be forgotten?",
    "ev": "Blood, on ice, quickly.",
    "hints": [
     "Blood.",
     "Sent on ice.",
     "Very high.",
     "Toxic to the brain.",
     "From amino acids."
    ],
    "key": 3,
    "why": "Plasma ammonia is very high: ammonia is toxic to the brain.",
    "contenders": [
     [
      "Plasma ammonia",
      "Hyperammonaemia."
     ],
     [
      "Lumbar puncture",
      "Sepsis screen."
     ],
     [
      "Capillary blood glucose",
      "Normal here."
     ],
     [
      "Brain CT",
      "Not first."
     ]
    ],
    "src": [
     [
      "biochem1-aa-metabolism",
      "Amino acid metabolism and the urea cycle",
      1
     ]
    ],
    "answer": "Plasma ammonia"
   },
   {
    "id": "c",
    "label": "Cycle",
    "list": "path",
    "q": "Which pathway is failing?",
    "ev": "In the liver, 5 steps.",
    "hints": [
     "Liver.",
     "5 steps.",
     "2 mitochondrial, 3 cytoplasmic.",
     "Ammonia to urea.",
     "Ornithine cycle."
    ],
    "key": 3,
    "why": "The urea (ornithine) cycle in the liver turns toxic ammonia into urea. A defect lets ammonia build up.",
    "contenders": [
     [
      "Urea cycle",
      "Ammonia to urea."
     ],
     [
      "Glycolysis",
      "Glucose, normal here."
     ],
     [
      "Beta-oxidation",
      "Fatty acids."
     ],
     [
      "Krebs cycle",
      "Acetyl-CoA."
     ]
    ],
    "src": [
     [
      "biochem1-aa-metabolism",
      "Amino acid metabolism and the urea cycle",
      1
     ]
    ],
    "answer": "Urea cycle",
    "enrich": "OTC deficiency is beyond the course."
   },
   {
    "id": "e",
    "label": "Enzyme",
    "list": "enz",
    "q": "Which enzyme is missing in the commonest urea cycle defect?",
    "ev": "It joins carbamoyl phosphate to ornithine.",
    "hints": [
     "Mitochondrial.",
     "Second step.",
     "Makes citrulline.",
     "Uses carbamoyl phosphate.",
     "X-linked gene."
    ],
    "key": 2,
    "why": "Ornithine transcarbamylase joins carbamoyl phosphate and ornithine into citrulline. Its deficiency is the commonest urea cycle defect.",
    "contenders": [
     [
      "Ornithine transcarbamylase",
      "Makes citrulline."
     ],
     [
      "Carbamoyl phosphate synthetase I",
      "First step."
     ],
     [
      "Phenylalanine hydroxylase",
      "PKU."
     ],
     [
      "Pyruvate kinase",
      "Glycolysis."
     ]
    ],
    "src": [
     [
      "biochem1-aa-metabolism",
      "Amino acid metabolism and the urea cycle",
      1
     ]
    ],
    "answer": "Ornithine transcarbamylase",
    "enrich": "OTC deficiency is beyond the course."
   },
   {
    "id": "i",
    "label": "Family",
    "list": "inh",
    "q": "His mother's brothers died. Inheritance?",
    "ev": "Mother healthy.",
    "hints": [
     "Boys severe.",
     "Maternal uncles.",
     "Mother a carrier.",
     "Gene on the X.",
     "Recessive."
    ],
    "key": 1,
    "why": "OTC deficiency is X-linked: affected boys, carrier mothers.",
    "contenders": [
     [
      "X-linked recessive",
      "Boys, maternal line."
     ],
     [
      "Autosomal recessive",
      "Like other urea cycle defects."
     ],
     [
      "Mitochondrial",
      "Both sexes."
     ],
     [
      "Autosomal dominant",
      "Every generation."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ],
    "answer": "X-linked recessive",
    "enrich": "OTC deficiency is beyond the course."
   },
   {
    "id": "b",
    "label": "Breathing",
    "list": "gas",
    "q": "Why is he breathing fast? Blood gas: pH 7.52, low CO₂.",
    "ev": "Ammonia drives the respiratory centre.",
    "hints": [
     "pH high.",
     "CO₂ low.",
     "Bicarbonate normal.",
     "Ammonia stimulates breathing.",
     "Acute."
    ],
    "key": 3,
    "why": "Hyperammonaemia stimulates the respiratory centre: an acute respiratory alkalosis, a classic clue in urea cycle defects.",
    "contenders": [
     [
      "Acute respiratory alkalosis",
      "Low CO₂, high pH."
     ],
     [
      "Metabolic acidosis",
      "Sepsis, organic acidaemias."
     ],
     [
      "Metabolic alkalosis",
      "Vomiting."
     ],
     [
      "Normal blood gas",
      "He is breathing fast."
     ]
    ],
    "src": [
     [
      "physics1-acid-base",
      "Acid-base balance",
      1
     ]
    ],
    "answer": "Acute respiratory alkalosis",
    "enrich": "This link is beyond the course."
   }
  ],
  "n": 64
 },
 {
  "title": "Bleeding gums on a sailor's diet",
  "who": "Man, 66",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "88"
   ],
   [
    "BP",
    "124/76"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.6"
   ]
  ],
  "line": "Lives alone, eats only bread, tea and tinned meat. Swollen, bleeding gums, bruises on his legs, corkscrew hairs with tiny bleeds around them, a leg wound that won't heal.",
  "dx": "Scurvy (vitamin C deficiency)",
  "outcome": "Vitamin C supplements and diet advice. Gums healed within weeks.",
  "takeaways": [
   "Bleeding gums, perifollicular bleeds and poor wound healing on a diet without fruit: scurvy.",
   "Vitamin C is needed to hydroxylate proline and lysine in collagen.",
   "Weak collagen makes fragile vessels."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Diagnosis?",
    "ev": "No fruit or vegetables for months.",
    "hints": [
     "Diet without fruit.",
     "Bleeding gums.",
     "Perifollicular bleeds.",
     "Corkscrew hairs.",
     "Poor healing."
    ],
    "key": 2,
    "why": "Bleeding gums, perifollicular bleeds, corkscrew hairs and poor healing on a fruit-free diet: scurvy.",
    "contenders": [
     [
      "Scurvy",
      "Vitamin C."
     ],
     [
      "Immune thrombocytopenia",
      "Platelets."
     ],
     [
      "Von Willebrand disease",
      "Mucosal bleeding, lifelong."
     ],
     [
      "Disseminated intravascular coagulation",
      "Very ill, abnormal clotting."
     ]
    ],
    "src": [
     [
      "histo1-connective",
      "Connective tissue",
      1
     ]
    ],
    "answer": "Scurvy"
   },
   {
    "id": "m",
    "label": "Protein",
    "list": "enz",
    "q": "Which step needs vitamin C?",
    "ev": "Inside the fibroblast.",
    "hints": [
     "Collagen synthesis.",
     "Inside the cell.",
     "Proline and lysine.",
     "Adds OH groups.",
     "Stabilises the triple helix."
    ],
    "key": 3,
    "why": "Prolyl and lysyl hydroxylases need vitamin C to hydroxylate proline and lysine, stabilising the collagen triple helix.",
    "contenders": [
     [
      "Prolyl hydroxylase",
      "Needs vitamin C."
     ],
     [
      "LDL receptor",
      "Lipids."
     ],
     [
      "Lipase",
      "Fat."
     ],
     [
      "Lactase",
      "Sugar."
     ]
    ],
    "src": [
     [
      "histo1-connective",
      "Connective tissue",
      1
     ]
    ],
    "answer": "Prolyl hydroxylase",
    "enrich": "The enzyme names are beyond the slides, which say hydroxylation needs vitamin C."
   },
   {
    "id": "c",
    "label": "Cell",
    "list": "cell",
    "q": "Which cell makes this collagen?",
    "ev": "Spindle shaped, in connective tissue.",
    "hints": [
     "Connective tissue.",
     "Spindle shaped.",
     "Makes fibres and ground substance.",
     "Wound healing.",
     "Collagen I."
    ],
    "key": 2,
    "why": "Fibroblasts make collagen and ground substance. Without vitamin C their collagen is weak.",
    "contenders": [
     [
      "Fibroblast",
      "Collagen."
     ],
     [
      "Mast cell",
      "Histamine."
     ],
     [
      "Macrophage",
      "Phagocytosis."
     ],
     [
      "Plasma cell",
      "Antibodies."
     ]
    ],
    "src": [
     [
      "histo1-connective",
      "Connective tissue",
      1
     ]
    ],
    "answer": "Fibroblast"
   },
   {
    "id": "b",
    "label": "Bleeding",
    "list": "test",
    "q": "Before blaming the vessel wall, which test rules out low platelets?",
    "ev": "Part of the routine bloods.",
    "hints": [
     "Normal platelets.",
     "Normal clotting.",
     "Weak collagen.",
     "Fragile capillaries.",
     "Vessel wall."
    ],
    "key": 2,
    "why": "The blood count shows normal platelets. With normal clotting, the bleeding comes from fragile capillaries with weak collagen.",
    "contenders": [
     [
      "Blood count",
      "Platelet count."
     ],
     [
      "Coagulation screen",
      "Clotting factors, not platelets."
     ],
     [
      "Liver tests",
      "Liver."
     ],
     [
      "Direct antiglobulin test",
      "Antibodies on red cells."
     ]
    ],
    "src": [
     [
      "histo1-connective",
      "Connective tissue",
      1
     ]
    ],
    "answer": "Blood count"
   },
   {
    "id": "a",
    "label": "Anaemia",
    "list": "dx",
    "q": "He is anaemic too. Vitamin C helps absorb iron. Which anaemia does his diet add?",
    "ev": "Non-haem dietary iron.",
    "hints": [
     "Duodenum.",
     "Non-haem iron.",
     "Poor diet.",
     "Reduces Fe³⁺ to Fe²⁺.",
     "Microcytic."
    ],
    "key": 3,
    "why": "Vitamin C reduces Fe³⁺ to Fe²⁺ and helps non-haem iron absorption. Poor diet and bleeding add iron deficiency.",
    "contenders": [
     [
      "Iron-deficiency anaemia",
      "Vitamin C helps iron absorption."
     ],
     [
      "Pernicious anaemia",
      "B12, intrinsic factor."
     ],
     [
      "Folate deficiency",
      "Macrocytic."
     ],
     [
      "Hereditary spherocytosis",
      "Haemolysis."
     ]
    ],
    "src": [
     [
      "hemato1-iron",
      "Iron metabolism",
      1
     ]
    ],
    "answer": "Iron-deficiency anaemia"
   }
  ],
  "n": 65
 },
 {
  "title": "Jaundiced since birth",
  "who": "Girl, 7",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "104"
   ],
   [
    "BP",
    "98/62"
   ],
   [
    "RR",
    "20"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Pale and mildly jaundiced since birth, needed transfusions as a baby, big spleen. Blood film: no spherocytes. MCV normal, haemoglobin electrophoresis normal. Her parents are cousins and well. G6PD normal.",
  "dx": "Pyruvate kinase deficiency (chronic haemolytic anaemia)",
  "outcome": "Folic acid, transfusion when needed. Splenectomy discussed.",
  "takeaways": [
   "Lifelong haemolysis without spherocytes and with normal G6PD: think pyruvate kinase deficiency.",
   "Red cells have no mitochondria and live on glycolysis.",
   "Autosomal recessive."
  ],
  "stages": [
   {
    "id": "j",
    "label": "Jaundice",
    "list": "jaund",
    "q": "Which kind of jaundice?",
    "ev": "Unconjugated bilirubin, dark stools.",
    "hints": [
     "Unconjugated bilirubin.",
     "No bilirubin in urine.",
     "Dark stools.",
     "Pale.",
     "Big spleen."
    ],
    "key": 0,
    "why": "Unconjugated bilirubin with anaemia and splenomegaly: haemolytic jaundice.",
    "contenders": [
     [
      "Haemolytic jaundice",
      "Red cell breakdown."
     ],
     [
      "Cholestatic jaundice",
      "Pale stools, dark urine."
     ],
     [
      "Hepatocellular jaundice",
      "Liver damage."
     ],
     [
      "Carotenaemia",
      "Skin only."
     ]
    ],
    "src": [
     [
      "hemato1-rbc",
      "Red blood cells and erythropoiesis",
      1
     ]
    ],
    "answer": "Haemolytic jaundice"
   },
   {
    "id": "m",
    "label": "Haemolysis",
    "list": "test",
    "q": "Which test shows her marrow is replacing destroyed red cells?",
    "ev": "Young red cells.",
    "hints": [
     "Young red cells.",
     "Still have RNA.",
     "High in haemolysis.",
     "Shows a regenerative anaemia.",
     "Stained with a special dye."
    ],
    "key": 3,
    "why": "A high reticulocyte count shows a regenerative anaemia: the marrow is replacing red cells destroyed by haemolysis.",
    "contenders": [
     [
      "Reticulocyte count",
      "Regenerative."
     ],
     [
      "Direct antiglobulin test",
      "Immune haemolysis, negative here."
     ],
     [
      "Blood smear",
      "Showed no spherocytes."
     ],
     [
      "Liver tests",
      "Bilirubin, not the marrow."
     ]
    ],
    "src": [
     [
      "hemato1-rbc",
      "Red blood cells and erythropoiesis",
      1
     ]
    ],
    "answer": "Reticulocyte count"
   },
   {
    "id": "e",
    "label": "Enzyme",
    "list": "enz",
    "q": "Which enzyme is missing?",
    "ev": "The last step of glycolysis.",
    "hints": [
     "Glycolysis.",
     "Last step.",
     "Makes ATP.",
     "Irreversible.",
     "Phosphoenolpyruvate to pyruvate."
    ],
    "key": 4,
    "why": "Pyruvate kinase converts phosphoenolpyruvate to pyruvate and makes ATP: the commonest glycolytic cause of haemolytic anaemia.",
    "contenders": [
     [
      "Pyruvate kinase",
      "Last glycolytic step."
     ],
     [
      "Phosphofructokinase-1",
      "Tarui disease, cramps."
     ],
     [
      "Glucose-6-phosphate dehydrogenase",
      "Normal here."
     ],
     [
      "Lactase",
      "Gut."
     ]
    ],
    "src": [
     [
      "biochem1-carb-metabolism",
      "Carbohydrate metabolism",
      1
     ]
    ],
    "answer": "Pyruvate kinase"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "gdx",
    "q": "Diagnosis?",
    "ev": "Parents are cousins.",
    "hints": [
     "Lifelong haemolysis.",
     "No spherocytes.",
     "G6PD normal.",
     "ATP failure.",
     "Recessive."
    ],
    "key": 2,
    "why": "Lifelong haemolysis with no spherocytes and normal G6PD: pyruvate kinase deficiency. Red cells have no mitochondria, so glycolysis is their only ATP source.",
    "contenders": [
     [
      "Pyruvate kinase deficiency",
      "Glycolysis."
     ],
     [
      "G6PD deficiency",
      "Normal here."
     ],
     [
      "Sickle cell disease",
      "Sickle cells, crises."
     ],
     [
      "Beta-thalassaemia",
      "Microcytic, target cells."
     ]
    ],
    "src": [
     [
      "biochem1-carb-metabolism",
      "Carbohydrate metabolism",
      1
     ]
    ],
    "answer": "Pyruvate kinase deficiency"
   },
   {
    "id": "i",
    "label": "Inheritance",
    "list": "inh",
    "q": "Inheritance?",
    "ev": "Parents well, related.",
    "hints": [
     "Both parents carriers.",
     "Both sexes.",
     "Consanguinity.",
     "Skips generations.",
     "25% for each child."
    ],
    "key": 2,
    "why": "PK deficiency is autosomal recessive: consanguinity raises the risk.",
    "contenders": [
     [
      "Autosomal recessive",
      "Carrier parents."
     ],
     [
      "X-linked recessive",
      "Boys, like G6PD."
     ],
     [
      "Autosomal dominant",
      "An affected parent."
     ],
     [
      "Mitochondrial",
      "Maternal."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ],
    "answer": "Autosomal recessive",
    "enrich": "The inheritance of PK deficiency is beyond the course."
   }
  ],
  "n": 66
 },
 {
  "title": "A lump that went back, until today",
  "who": "Man, 24",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "110"
   ],
   [
    "BP",
    "132/80"
   ],
   [
    "RR",
    "20"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "37.6"
   ]
  ],
  "line": "A groin lump for a year that went back when he lay down. Since this morning it is hard, tender, will not go back, and reaches his scrotum. He has vomited twice and has passed no gas.",
  "dx": "Strangulated indirect inguinal hernia",
  "outcome": "Emergency surgery: the bowel was viable after release. The deep ring was repaired.",
  "takeaways": [
   "A groin lump into the scrotum in a young man: indirect inguinal hernia.",
   "Indirect hernias leave through the deep ring, lateral to the inferior epigastric vessels.",
   "A tender irreducible hernia with vomiting is an emergency."
  ],
  "stages": [
   {
    "id": "h",
    "label": "Type",
    "list": "hernia",
    "q": "Which kind of hernia reaches the scrotum in a young man?",
    "ev": "It follows the spermatic cord.",
    "hints": [
     "Young man.",
     "Above the inguinal ligament.",
     "Follows the cord.",
     "Reaches the scrotum.",
     "Enters the deep ring."
    ],
    "key": 3,
    "why": "An indirect inguinal hernia enters the deep ring and follows the cord, so it can reach the scrotum. It is common in young males.",
    "contenders": [
     [
      "Indirect inguinal hernia",
      "Deep ring, scrotum."
     ],
     [
      "Direct inguinal hernia",
      "Posterior wall, older men, rarely scrotal."
     ],
     [
      "Femoral hernia",
      "Below the ligament, women."
     ],
     [
      "Umbilical hernia",
      "Umbilicus."
     ]
    ],
    "src": [
     [
      "anat2-abdominal-wall",
      "Abdominal wall and inguinal canal",
      1
     ]
    ],
    "answer": "Indirect inguinal hernia"
   },
   {
    "id": "v",
    "label": "Landmark",
    "list": "tvessel",
    "q": "At surgery, the sac lies lateral to which vessels?",
    "ev": "They separate direct from indirect hernias.",
    "hints": [
     "Run up the posterior wall.",
     "From the external iliac.",
     "Enter the rectus sheath.",
     "Medial edge of the deep ring.",
     "Direct hernias lie medial to them."
    ],
    "key": 3,
    "why": "Indirect hernias lie lateral to the inferior epigastric vessels, direct hernias medial to them.",
    "contenders": [
     [
      "Inferior epigastric artery",
      "The landmark."
     ],
     [
      "Superior epigastric artery",
      "Higher, in the rectus sheath."
     ],
     [
      "Internal thoracic artery",
      "Thorax."
     ],
     [
      "Intercostal arteries",
      "Chest wall."
     ]
    ],
    "src": [
     [
      "anat2-abdominal-wall",
      "Abdominal wall and inguinal canal",
      1
     ]
    ],
    "answer": "Inferior epigastric artery"
   },
   {
    "id": "d",
    "label": "Today",
    "list": "dx",
    "q": "Hard, tender, irreducible, vomiting, no gas. What has happened?",
    "ev": "The blood supply of the trapped loop is at risk.",
    "hints": [
     "Will not go back.",
     "Tender.",
     "Vomiting.",
     "No gas.",
     "Fever, fast pulse."
    ],
    "key": 3,
    "why": "A tender irreducible hernia with signs of bowel obstruction: strangulation, an emergency.",
    "contenders": [
     [
      "Strangulated inguinal hernia",
      "Trapped, ischaemic bowel."
     ],
     [
      "Hydrocele",
      "Transilluminates, painless."
     ],
     [
      "Appendicitis",
      "Right iliac fossa, no groin lump."
     ],
     [
      "Gastroenteritis",
      "Diarrhoea, no lump."
     ]
    ],
    "src": [
     [
      "anat2-abdominal-wall",
      "Abdominal wall and inguinal canal",
      1
     ]
    ],
    "answer": "Strangulated inguinal hernia",
    "enrich": "Strangulation is beyond the slides."
   },
   {
    "id": "n",
    "label": "Nodes",
    "list": "node",
    "q": "His friend has a painful groin lump below the ligament after a foot infection. Which nodes?",
    "ev": "They drain the lower limb.",
    "hints": [
     "Below the ligament.",
     "Several, mobile.",
     "Tender.",
     "Foot infection.",
     "Drain the lower limb and perineum."
    ],
    "key": 4,
    "why": "Superficial inguinal nodes drain the lower limb, perineum and lower abdominal wall. They swell with a foot infection.",
    "contenders": [
     [
      "Superficial inguinal nodes",
      "Lower limb."
     ],
     [
      "Pectoral axillary nodes",
      "Breast and arm."
     ],
     [
      "Supraclavicular nodes",
      "Neck."
     ],
     [
      "Parasternal nodes",
      "Inside the chest."
     ]
    ],
    "src": [
     [
      "anat2-abdominal-wall",
      "Abdominal wall and inguinal canal",
      1
     ],
     [
      "hemato1-lymphadenopathy",
      "Lymphadenopathy",
      1
     ]
    ],
    "answer": "Superficial inguinal nodes",
    "enrich": "Node drainage of the lower limb is beyond the abdominal wall slides."
   },
   {
    "id": "b",
    "label": "Baby",
    "list": "hernia",
    "q": "His newborn nephew has a soft bulge at the navel that grows when he cries, covered by skin. Which hernia?",
    "ev": "Often closes by itself.",
    "hints": [
     "At the navel.",
     "Covered by skin.",
     "Grows with crying.",
     "Mostly omentum.",
     "Often closes alone."
    ],
    "key": 1,
    "why": "An umbilical hernia is covered by skin, mostly omentum, and often closes by itself, unlike an omphalocele.",
    "contenders": [
     [
      "Umbilical hernia",
      "Skin covered."
     ],
     [
      "Indirect inguinal hernia",
      "Groin."
     ],
     [
      "Direct inguinal hernia",
      "Groin, older men."
     ],
     [
      "Femoral hernia",
      "Thigh, women."
     ]
    ],
    "src": [
     [
      "embryo1-git",
      "Development of the digestive system",
      1
     ]
    ],
    "answer": "Umbilical hernia"
   }
  ],
  "n": 67
 },
 {
  "title": "A lump in the upper outer breast",
  "who": "Woman, 58",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "78"
   ],
   [
    "BP",
    "134/82"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "A hard, painless lump in the upper outer left breast for two months. The skin over it is dimpled like orange peel and the nipple is pulled in. A hard node in her left armpit.",
  "dx": "Breast cancer with skin and axillary node involvement",
  "outcome": "Biopsy-proven carcinoma. Chemotherapy, then surgery with axillary clearance. Her long thoracic nerve was protected.",
  "takeaways": [
   "A hard fixed lump with skin changes and an axillary node: breast cancer until proven otherwise.",
   "About 75% of breast lymph drains to the axillary nodes, mainly the pectoral group.",
   "Peau d'orange comes from blocked lymphatics."
  ],
  "stages": [
   {
    "id": "s",
    "label": "Skin",
    "list": "dx",
    "q": "Dimpled skin like orange peel over the lump. What do you suspect?",
    "ev": "Hard, painless, older woman.",
    "hints": [
     "Hard.",
     "Painless.",
     "Skin dimpling.",
     "Nipple pulled in.",
     "Axillary node."
    ],
    "key": 2,
    "why": "A hard painless lump with peau d'orange and nipple retraction: breast cancer. Blocked lymphatics cause the orange-peel skin.",
    "contenders": [
     [
      "Breast cancer",
      "Hard, skin changes."
     ],
     [
      "Fibroadenoma",
      "Young, mobile, smooth."
     ],
     [
      "Breast abscess",
      "Painful, red, fever."
     ],
     [
      "Chronic lymphocytic leukaemia",
      "Many nodes, no breast lump."
     ]
    ],
    "src": [
     [
      "anat1-thorax-walls",
      "Thorax part 4: thoracic walls and breast",
      1
     ]
    ],
    "answer": "Breast cancer"
   },
   {
    "id": "n",
    "label": "Nodes",
    "list": "node",
    "q": "Which nodes receive most of the breast's lymph?",
    "ev": "Along the lower border of pectoralis minor.",
    "hints": [
     "In the axilla.",
     "About 75% of breast lymph.",
     "Anterior group.",
     "Behind the edge of pectoralis major.",
     "Pectoral."
    ],
    "key": 1,
    "why": "About 75% of breast lymph goes to the axillary nodes, mostly the pectoral group. The medial part drains to parasternal nodes.",
    "contenders": [
     [
      "Pectoral axillary nodes",
      "Most of the breast."
     ],
     [
      "Parasternal nodes",
      "Medial breast."
     ],
     [
      "Supraclavicular nodes",
      "Later spread."
     ],
     [
      "Superficial inguinal nodes",
      "Lower limb."
     ]
    ],
    "src": [
     [
      "anat1-thorax-walls",
      "Thorax part 4: thoracic walls and breast",
      1
     ]
    ],
    "answer": "Pectoral axillary nodes"
   },
   {
    "id": "t",
    "label": "Imaging",
    "list": "test",
    "q": "First imaging test?",
    "ev": "At her age.",
    "hints": [
     "X-ray of the breast.",
     "Two views.",
     "Shows a spiculated mass.",
     "Microcalcifications.",
     "Screening too."
    ],
    "key": 1,
    "why": "Mammography is the first imaging at her age. Ultrasound helps, and a biopsy proves the diagnosis.",
    "contenders": [
     [
      "Mammography",
      "Breast X-ray."
     ],
     [
      "Chest X-ray",
      "Lungs."
     ],
     [
      "Brain CT",
      "Not first."
     ],
     [
      "Abdominal ultrasound",
      "Liver later, for spread."
     ]
    ],
    "src": [
     [
      "anat1-thorax-walls",
      "Thorax part 4: thoracic walls and breast",
      1
     ]
    ],
    "answer": "Mammography",
    "enrich": "Mammography is beyond the anatomy slides."
   },
   {
    "id": "p",
    "label": "Proof",
    "list": "test",
    "q": "What proves the diagnosis?",
    "ev": "Tissue.",
    "hints": [
     "A needle.",
     "Under imaging.",
     "A core of tissue.",
     "Histology.",
     "Receptors tested too."
    ],
    "key": 2,
    "why": "A core needle biopsy gives tissue for histology and receptor testing.",
    "contenders": [
     [
      "Core needle biopsy",
      "Histology."
     ],
     [
      "Fine-needle aspiration",
      "Cells only."
     ],
     [
      "Blood count",
      "Not diagnostic."
     ],
     [
      "Mammography",
      "Images only."
     ]
    ],
    "src": [
     [
      "anat1-thorax-walls",
      "Thorax part 4: thoracic walls and breast",
      1
     ]
    ],
    "answer": "Core needle biopsy",
    "enrich": "Biopsy is beyond the anatomy slides."
   },
   {
    "id": "a",
    "label": "Surgery",
    "list": "nerve",
    "q": "During axillary clearance, which nerve on the medial wall must be protected to avoid a winged scapula?",
    "ev": "It runs on serratus anterior.",
    "hints": [
     "Medial wall of the axilla.",
     "On serratus anterior.",
     "From C5 to C7.",
     "Injury wings the scapula.",
     "Long course."
    ],
    "key": 1,
    "why": "The long thoracic nerve runs on serratus anterior on the medial wall of the axilla. Injury causes a winged scapula.",
    "contenders": [
     [
      "Long thoracic nerve",
      "Serratus anterior."
     ],
     [
      "Thoracodorsal nerve",
      "Latissimus dorsi."
     ],
     [
      "Axillary nerve",
      "Deltoid, surgical neck."
     ],
     [
      "Pectoral nerves",
      "Pectoral muscles."
     ]
    ],
    "src": [
     [
      "anat1-shoulder",
      "The shoulder: pectoral region and axilla",
      1
     ]
    ],
    "answer": "Long thoracic nerve"
   }
  ],
  "n": 68
 },
 {
  "title": "A missed period and sudden pain",
  "who": "Woman, 27",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "126"
   ],
   [
    "BP",
    "88/54"
   ],
   [
    "RR",
    "22"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Six weeks since her last period. Sudden severe right lower abdominal pain, then shoulder-tip pain and dizziness. Some dark spotting. She had pelvic infections in the past.",
  "dx": "Ruptured tubal ectopic pregnancy with haemoperitoneum",
  "outcome": "Fluids, blood and emergency laparoscopy. The ruptured tube was removed.",
  "takeaways": [
   "Missed period, pain and spotting: think ectopic pregnancy first.",
   "The ampulla of the uterine tube is the commonest site.",
   "Shoulder-tip pain and dizziness mean blood in the abdomen."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "First test in any woman of her age with abdominal pain?",
    "ev": "In urine or blood.",
    "hints": [
     "Quick.",
     "Urine or blood.",
     "Pregnancy hormone.",
     "From the trophoblast.",
     "Low for her dates here."
    ],
    "key": 2,
    "why": "Beta-hCG first. A missed period with an abnormally low β-hCG raises suspicion of ectopic pregnancy.",
    "contenders": [
     [
      "Beta-hCG",
      "Pregnancy test."
     ],
     [
      "Abdominal CT",
      "Radiation, not first."
     ],
     [
      "Blood count",
      "Useful, not first."
     ],
     [
      "Urine dipstick",
      "Infection."
     ]
    ],
    "src": [
     [
      "embryo1-implantation",
      "Fertilisation to implantation",
      1
     ]
    ],
    "answer": "Beta-hCG"
   },
   {
    "id": "u",
    "label": "Imaging",
    "list": "test",
    "q": "Positive. Which imaging?",
    "ev": "Is the sac in the uterus?",
    "hints": [
     "Transvaginal.",
     "Looks for a sac in the uterus.",
     "Empty uterus here.",
     "Free fluid.",
     "No radiation."
    ],
    "key": 1,
    "why": "A pelvic (transvaginal) ultrasound shows an empty uterus with free fluid.",
    "contenders": [
     [
      "Pelvic ultrasound",
      "Where is the pregnancy."
     ],
     [
      "Abdominal CT",
      "Radiation."
     ],
     [
      "Chest X-ray",
      "No."
     ],
     [
      "Colonoscopy",
      "No."
     ]
    ],
    "src": [
     [
      "embryo1-membranes",
      "Fetal membranes and fetal assessment",
      1
     ]
    ],
    "answer": "Pelvic ultrasound",
    "enrich": "Ultrasound in ectopic pregnancy is beyond the slides."
   },
   {
    "id": "s",
    "label": "Site",
    "list": "impl",
    "q": "Where is the commonest ectopic site?",
    "ev": "Where fertilisation normally happens.",
    "hints": [
     "Uterine tube.",
     "Widest part.",
     "Fertilisation happens here.",
     "Scarred tubes slow the embryo.",
     "Not the uterus."
    ],
    "key": 2,
    "why": "The uterine tube, usually the ampulla, is the commonest ectopic site. Old infection scars the tube and slows the embryo.",
    "contenders": [
     [
      "Ampulla of the uterine tube",
      "Commonest."
     ],
     [
      "Posterior wall of the uterine body",
      "Normal implantation."
     ],
     [
      "Ovary",
      "Rare."
     ],
     [
      "Cervix",
      "Rare."
     ]
    ],
    "src": [
     [
      "embryo1-implantation",
      "Fertilisation to implantation",
      1
     ]
    ],
    "answer": "Ampulla of the uterine tube"
   },
   {
    "id": "b",
    "label": "Blood",
    "list": "impl",
    "q": "Free blood collects in the lowest part of her peritoneal cavity. Where?",
    "ev": "Behind the uterus.",
    "hints": [
     "Lowest point when standing.",
     "Behind the uterus.",
     "In front of the rectum.",
     "Pouch.",
     "Douglas."
    ],
    "key": 2,
    "why": "Free blood collects in the rectouterine pouch (of Douglas), the lowest point of the female peritoneal cavity.",
    "contenders": [
     [
      "Rectouterine pouch",
      "Lowest point."
     ],
     [
      "Ovary",
      "Not a space."
     ],
     [
      "Cervix",
      "Not a space."
     ],
     [
      "Ampulla of the uterine tube",
      "The source, not where blood collects."
     ]
    ],
    "src": [
     [
      "anat2-perineum",
      "Perineum and pelvic floor",
      1
     ]
    ],
    "answer": "Rectouterine pouch",
    "enrich": "The rectouterine pouch is beyond the embryology slides."
   },
   {
    "id": "k",
    "label": "Shock",
    "list": "shock",
    "q": "Pulse 126, BP 88/54, dizzy. Which shock?",
    "ev": "From the ruptured tube.",
    "hints": [
     "Fast pulse.",
     "Low pressure.",
     "Pale.",
     "Blood lost into the abdomen.",
     "Shoulder-tip pain from blood under the diaphragm."
    ],
    "key": 3,
    "why": "Bleeding into the abdomen causes haemorrhagic shock. Blood under the diaphragm refers pain to the shoulder tip.",
    "contenders": [
     [
      "Haemorrhagic shock",
      "Blood loss."
     ],
     [
      "Septic shock",
      "Infection."
     ],
     [
      "Cardiogenic shock",
      "Heart."
     ],
     [
      "Anaphylactic shock",
      "Allergy."
     ]
    ],
    "src": [
     [
      "physio1-cardiovascular",
      "The cardiovascular system",
      1
     ]
    ],
    "answer": "Haemorrhagic shock",
    "enrich": "Shock is beyond the embryology slides."
   }
  ],
  "n": 69
 },
 {
  "title": "Painless red stools in a toddler",
  "who": "Boy, 2",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "148"
   ],
   [
    "BP",
    "84/50"
   ],
   [
    "RR",
    "28"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "A large painless dark-red stool this morning, then another. Pale but playful. No diarrhoea, no fever.",
  "dx": "Bleeding Meckel diverticulum with ectopic gastric mucosa",
  "outcome": "Transfusion, then the diverticulum was removed.",
  "takeaways": [
   "Painless heavy rectal bleeding in a small child: think Meckel diverticulum.",
   "It is a persistent vitelline duct: the rule of 2s.",
   "Acid from ectopic gastric mucosa ulcerates the ileum next to it."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What do you suspect?",
    "ev": "Painless, large, a young boy.",
    "hints": [
     "Toddler.",
     "Painless.",
     "Large dark-red stools.",
     "Boy.",
     "No fever."
    ],
    "key": 1,
    "why": "Painless heavy rectal bleeding in a young child: Meckel diverticulum.",
    "contenders": [
     [
      "Meckel diverticulum",
      "Painless bleeding."
     ],
     [
      "Gastroenteritis",
      "Diarrhoea, fever."
     ],
     [
      "Appendicitis",
      "Pain, no bleeding."
     ],
     [
      "Anal fissure",
      "Pain, streaks of blood."
     ]
    ],
    "src": [
     [
      "embryo1-git",
      "Development of the digestive system",
      1
     ]
    ],
    "answer": "Meckel diverticulum"
   },
   {
    "id": "o",
    "label": "Origin",
    "list": "origin",
    "q": "Which germ layer lines the diverticulum?",
    "ev": "It links the midgut to the umbilical vesicle.",
    "hints": [
     "A persistent vitelline duct.",
     "A true diverticulum, with all wall layers.",
     "Its lining epithelium.",
     "The same layer that lines the gut.",
     "Inner germ layer."
    ],
    "key": 3,
    "why": "Meckel diverticulum is a persistent proximal vitelline duct, a true diverticulum with all layers of the bowel wall. Its lining comes from the endoderm.",
    "contenders": [
     [
      "Endoderm",
      "Gut lining."
     ],
     [
      "Neural crest",
      "Enteric neurons."
     ],
     [
      "Neural tube",
      "Brain and cord."
     ],
     [
      "Splanchnic mesoderm",
      "Muscle wall."
     ]
    ],
    "src": [
     [
      "embryo1-git",
      "Development of the digestive system",
      1
     ]
    ],
    "answer": "Endoderm"
   },
   {
    "id": "r",
    "label": "Rule of 2s",
    "list": "gutpart",
    "q": "In which part of the bowel do surgeons look for it?",
    "ev": "About 2 feet from the ileocaecal junction.",
    "hints": [
     "Small bowel.",
     "Antimesenteric border.",
     "About 60 cm.",
     "From the ileocaecal junction.",
     "2 inches long."
    ],
    "key": 3,
    "why": "In the ileum, about 2 feet (60 cm) from the ileocaecal junction, about 2 inches long, in about 2% of people.",
    "contenders": [
     [
      "Ileum",
      "60 cm from the ileocaecal junction."
     ],
     [
      "Jejunum",
      "Too proximal."
     ],
     [
      "Caecum",
      "That is where the appendix is."
     ],
     [
      "Hindgut",
      "It comes from the midgut."
     ]
    ],
    "src": [
     [
      "embryo1-git",
      "Development of the digestive system",
      1
     ]
    ],
    "answer": "Ileum"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which scan finds bleeding ectopic gastric mucosa?",
    "ev": "A tracer taken up by gastric mucosa.",
    "hints": [
     "Nuclear scan.",
     "Tracer taken up by gastric mucosa.",
     "Shows a hot spot.",
     "Lower right abdomen.",
     "Technetium."
    ],
    "key": 4,
    "why": "A technetium (pertechnetate) scan lights up gastric mucosa, including ectopic mucosa in the diverticulum.",
    "contenders": [
     [
      "Meckel scan",
      "Gastric mucosa tracer."
     ],
     [
      "Colonoscopy",
      "Cannot reach."
     ],
     [
      "Upper GI endoscopy",
      "Stomach, duodenum."
     ],
     [
      "Abdominal ultrasound",
      "Rarely shows it."
     ]
    ],
    "src": [
     [
      "embryo1-git",
      "Development of the digestive system",
      1
     ]
    ],
    "answer": "Meckel scan",
    "enrich": "The Meckel scan is beyond the course."
   },
   {
    "id": "m",
    "label": "Why",
    "list": "cell",
    "q": "Which cell in the ectopic mucosa causes the ulcer?",
    "ev": "It makes acid.",
    "hints": [
     "Gastric mucosa.",
     "Makes HCl.",
     "H⁺/K⁺ ATPase.",
     "Intrinsic factor too.",
     "Ulcerates the ileum beside it."
    ],
    "key": 1,
    "why": "Parietal cells in ectopic gastric mucosa secrete acid that ulcerates the adjacent ileum.",
    "contenders": [
     [
      "Parietal cell",
      "Acid."
     ],
     [
      "Chief cell",
      "Pepsinogen."
     ],
     [
      "G cell",
      "Gastrin."
     ],
     [
      "D cell",
      "Somatostatin."
     ]
    ],
    "src": [
     [
      "physio1-gastric-secretion",
      "Gastric secretion",
      1
     ],
     [
      "embryo1-git",
      "Development of the digestive system",
      1
     ]
    ],
    "answer": "Parietal cell",
    "enrich": "Ectopic gastric mucosa is beyond the slides."
   }
  ],
  "n": 70
 },
 {
  "title": "Frothy mouth after birth",
  "who": "Girl, 1 hour",
  "tag": "Maternity",
  "vit": [
   [
    "HR",
    "156"
   ],
   [
    "BP",
    "70/42"
   ],
   [
    "RR",
    "56"
   ],
   [
    "SpO₂",
    "93%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Pregnancy with too much amniotic fluid. Since birth she drools frothy saliva, and she coughed and turned blue at her first feed. Her belly is full of air.",
  "dx": "Oesophageal atresia with a distal tracheo-oesophageal fistula",
  "outcome": "Fed by IV, suction of the upper pouch, then surgical repair on day 2.",
  "takeaways": [
   "Polyhydramnios, frothy drooling and choking at the first feed: oesophageal atresia.",
   "An NG tube stops short.",
   "Gas in the stomach means a distal fistula to the trachea, the commonest type."
  ],
  "stages": [
   {
    "id": "p",
    "label": "Pregnancy",
    "list": "dx",
    "q": "Why was there too much amniotic fluid?",
    "ev": "The fetus normally swallows it.",
    "hints": [
     "The fetus swallows amniotic fluid.",
     "Absorbed in the gut.",
     "Here it cannot pass.",
     "Builds up.",
     "Polyhydramnios."
    ],
    "key": 2,
    "why": "The fetus with oesophageal atresia cannot swallow amniotic fluid: polyhydramnios.",
    "contenders": [
     [
      "Oesophageal atresia",
      "Cannot swallow."
     ],
     [
      "Gastroschisis",
      "Gut outside, no swallowing problem."
     ],
     [
      "Hirschsprung disease",
      "Distal, later."
     ],
     [
      "Pyloric stenosis",
      "Weeks after birth."
     ]
    ],
    "src": [
     [
      "embryo1-git",
      "Development of the digestive system",
      1
     ]
    ],
    "answer": "Oesophageal atresia"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Simple bedside test to confirm?",
    "ev": "It stops at about 10 cm.",
    "hints": [
     "Bedside.",
     "Through the nose.",
     "Stops short.",
     "X-ray shows it coiled in a pouch.",
     "Do not feed."
    ],
    "key": 2,
    "why": "A nasogastric tube cannot be passed: it coils in the blind upper pouch.",
    "contenders": [
     [
      "Pass a nasogastric tube",
      "Stops short."
     ],
     [
      "Barium swallow",
      "Risk of aspiration."
     ],
     [
      "Upper GI endoscopy",
      "Not first."
     ],
     [
      "Abdominal ultrasound",
      "No."
     ]
    ],
    "src": [
     [
      "embryo1-git",
      "Development of the digestive system",
      1
     ]
    ],
    "answer": "Pass a nasogastric tube"
   },
   {
    "id": "f",
    "label": "Fistula",
    "list": "gutpart",
    "q": "Air in her stomach means a fistula to the trachea. From which part of the primitive gut do both trachea and oesophagus come?",
    "ev": "The respiratory bud grows from it.",
    "hints": [
     "Cranial part of the gut tube.",
     "Gives the oesophagus and stomach.",
     "The respiratory bud grows from it.",
     "Supplied by the coeliac trunk in the abdomen.",
     "Pharynx to duodenum."
    ],
    "key": 2,
    "why": "About 90% of oesophageal atresias come with a tracheo-oesophageal fistula. The trachea buds from the foregut, and a faulty septum leaves the fistula.",
    "contenders": [
     [
      "Foregut",
      "Oesophagus and respiratory bud."
     ],
     [
      "Midgut",
      "Small bowel."
     ],
     [
      "Hindgut",
      "Distal colon."
     ],
     [
      "Jejunum",
      "Not primitive gut."
     ]
    ],
    "src": [
     [
      "embryo1-git",
      "Development of the digestive system",
      1
     ]
    ],
    "answer": "Foregut"
   },
   {
    "id": "o",
    "label": "Origin",
    "list": "origin",
    "q": "Which germ layer lines both the trachea and the oesophagus?",
    "ev": "The epithelium of the gut tube.",
    "hints": [
     "Foregut.",
     "Respiratory bud.",
     "Tracheo-oesophageal septum.",
     "Lining epithelium.",
     "Inner layer."
    ],
    "key": 2,
    "why": "The respiratory diverticulum buds from the endoderm-lined foregut. A faulty tracheo-oesophageal septum leaves a fistula.",
    "contenders": [
     [
      "Endoderm",
      "Foregut lining."
     ],
     [
      "Splanchnic mesoderm",
      "Muscle and cartilage."
     ],
     [
      "Neural crest",
      "Nerves."
     ],
     [
      "Neural tube",
      "CNS."
     ]
    ],
    "src": [
     [
      "embryo1-git",
      "Development of the digestive system",
      1
     ]
    ],
    "answer": "Endoderm"
   },
   {
    "id": "c",
    "label": "Risk",
    "list": "dx",
    "q": "Before surgery, what is she most at risk of?",
    "ev": "Saliva and acid in the lungs.",
    "hints": [
     "Saliva spills into the airway.",
     "Acid refluxes up the fistula.",
     "Lungs.",
     "Cough, fever.",
     "Hence suction and head up."
    ],
    "key": 1,
    "why": "Saliva from the upper pouch and acid up the fistula cause aspiration pneumonia, so the pouch is suctioned and the head raised.",
    "contenders": [
     [
      "Aspiration pneumonia",
      "Saliva and acid."
     ],
     [
      "Pneumothorax",
      "Not typical."
     ],
     [
      "Pulmonary embolism",
      "No."
     ],
     [
      "Pleurisy",
      "No."
     ]
    ],
    "src": [
     [
      "embryo1-git",
      "Development of the digestive system",
      1
     ]
    ],
    "answer": "Aspiration pneumonia",
    "enrich": "Aspiration is beyond the slides."
   }
  ],
  "n": 71
 },
 {
  "title": "Gut outside at birth",
  "who": "Boy, newborn",
  "tag": "Maternity",
  "vit": [
   [
    "HR",
    "150"
   ],
   [
    "BP",
    "66/40"
   ],
   [
    "RR",
    "48"
   ],
   [
    "SpO₂",
    "97%"
   ],
   [
    "T",
    "36.4"
   ]
  ],
  "line": "Born at term. Bowel and part of the liver sit in a shiny sac at the umbilicus, with the cord coming out of the sac. He also has a heart murmur.",
  "dx": "Omphalocele",
  "outcome": "The sac was kept moist and covered, the heart defect studied, and the wall closed in stages.",
  "takeaways": [
   "Bowel in a membrane-covered sac at the umbilicus: omphalocele.",
   "Half have other anomalies: look for them.",
   "Gastroschisis has no sac and sits beside the umbilicus."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Bowel and liver in a covered sac at the umbilicus. Diagnosis?",
    "ev": "The cord comes out of the sac.",
    "hints": [
     "At the umbilicus.",
     "Membrane covered.",
     "Liver too.",
     "Cord from the sac.",
     "Other anomalies."
    ],
    "key": 1,
    "why": "Gut, even liver, in a membrane-covered sac at the umbilicus: omphalocele.",
    "contenders": [
     [
      "Omphalocele",
      "Covered sac."
     ],
     [
      "Gastroschisis",
      "No sac, beside the umbilicus."
     ],
     [
      "Strangulated inguinal hernia",
      "Groin."
     ],
     [
      "Meckel diverticulum",
      "Inside."
     ]
    ],
    "src": [
     [
      "embryo1-git",
      "Development of the digestive system",
      1
     ]
    ],
    "answer": "Omphalocele"
   },
   {
    "id": "w",
    "label": "Why",
    "list": "gutpart",
    "q": "Which part of the primitive gut normally herniates into the cord and then fails to return here?",
    "ev": "It herniates in week 6.",
    "hints": [
     "Week 6: herniates into the cord.",
     "Rotates.",
     "Week 10: returns to the abdomen.",
     "Here it stayed out.",
     "Covered by amnion."
    ],
    "key": 2,
    "why": "The midgut loop herniates physiologically into the cord, rotates and returns by about week 10. In omphalocele it fails to return.",
    "contenders": [
     [
      "Midgut",
      "Herniates into the cord."
     ],
     [
      "Foregut",
      "Stays in the abdomen."
     ],
     [
      "Hindgut",
      "Stays in the abdomen."
     ],
     [
      "Caecum",
      "Part of it, not the whole loop."
     ]
    ],
    "src": [
     [
      "embryo1-git",
      "Development of the digestive system",
      1
     ]
    ],
    "answer": "Midgut"
   },
   {
    "id": "o",
    "label": "Organ",
    "list": "dx",
    "q": "Half have other anomalies. Which heart lesion is in the list here?",
    "ev": "A murmur at birth.",
    "hints": [
     "Murmur.",
     "Common with omphalocele.",
     "A hole.",
     "Between chambers.",
     "Check with echo."
    ],
    "key": 3,
    "why": "Omphalocele comes with other anomalies in about 50%, heart defects such as septal defects among them.",
    "contenders": [
     [
      "Septal defect",
      "A hole between chambers."
     ],
     [
      "Coarctation of the aorta",
      "Weak leg pulses."
     ],
     [
      "Aortic stenosis",
      "Valve."
     ],
     [
      "Atrial fibrillation",
      "Rhythm."
     ]
    ],
    "src": [
     [
      "embryo1-git",
      "Development of the digestive system",
      1
     ]
    ],
    "answer": "Septal defect",
    "enrich": "The heart association is beyond the slides."
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "How was it found before birth?",
    "ev": "Routine scan in the second trimester.",
    "hints": [
     "Routine.",
     "Second trimester.",
     "Images the fetus.",
     "No radiation.",
     "Also measures fluid."
    ],
    "key": 0,
    "why": "A routine prenatal ultrasound finds abdominal wall defects.",
    "contenders": [
     [
      "Prenatal ultrasound",
      "Fetal imaging."
     ],
     [
      "Echocardiography",
      "Heart, after birth."
     ],
     [
      "Beta-hCG",
      "Pregnancy hormone."
     ],
     [
      "Abdominal CT",
      "Radiation."
     ]
    ],
    "src": [
     [
      "embryo1-membranes",
      "Fetal membranes and fetal assessment",
      1
     ]
    ],
    "answer": "Prenatal ultrasound",
    "enrich": "Prenatal detection is beyond the slides."
   },
   {
    "id": "g",
    "label": "Cousin",
    "list": "dx",
    "q": "A cousin's baby had loops of bowel beside the umbilicus, no covering, a normal cord. Diagnosis?",
    "ev": "The bowel was exposed to amniotic fluid.",
    "hints": [
     "Beside the umbilicus.",
     "No covering.",
     "Cord normal.",
     "Bowel inflamed.",
     "Rarely other anomalies."
    ],
    "key": 1,
    "why": "Gastroschisis is a wall defect beside the umbilicus with no covering. The cord is normal.",
    "contenders": [
     [
      "Gastroschisis",
      "No covering."
     ],
     [
      "Omphalocele",
      "Covered, at the umbilicus."
     ],
     [
      "Strangulated inguinal hernia",
      "Groin."
     ],
     [
      "Meckel diverticulum",
      "Internal."
     ]
    ],
    "src": [
     [
      "embryo1-git",
      "Development of the digestive system",
      1
     ]
    ],
    "answer": "Gastroschisis"
   }
  ],
  "n": 72
 },
 {
  "title": "Strong arms, weak legs",
  "who": "Boy, 14",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "78"
   ],
   [
    "BP",
    "168/94"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Found to have high blood pressure at a school check. Cold feet and calf cramps when he runs. Strong radial pulses, weak, delayed femoral pulses. A murmur heard on his back.",
  "dx": "Coarctation of the aorta",
  "outcome": "Notched ribs on X-ray. The narrowing was opened with a stent, and his blood pressure fell.",
  "takeaways": [
   "High blood pressure in the arms with weak, delayed leg pulses: coarctation.",
   "The narrowing sits just beyond the left subclavian artery.",
   "Blood bypasses it through chest wall collaterals, which notch the ribs."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which simple bedside test?",
    "ev": "Compare two places.",
    "hints": [
     "Bedside.",
     "Cuff.",
     "Arms and legs.",
     "Legs lower here.",
     "Normally legs higher."
    ],
    "key": 2,
    "why": "Blood pressure in the arms is high and in the legs low, a key bedside clue to coarctation.",
    "contenders": [
     [
      "Arm and leg blood pressures",
      "Compare."
     ],
     [
      "ECG",
      "Not diagnostic."
     ],
     [
      "Blood count",
      "No."
     ],
     [
      "Liver tests",
      "No."
     ]
    ],
    "src": [
     [
      "anat1-aorta",
      "Thorax parts 6-7: great vessels and superior mediastinum",
      1
     ]
    ],
    "answer": "Arm and leg blood pressures",
    "enrich": "Comparing arm and leg pressures is beyond the slides."
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Diagnosis?",
    "ev": "Born with it.",
    "hints": [
     "Young.",
     "High arm pressure.",
     "Weak, late femoral pulses.",
     "Cold feet.",
     "Murmur on the back."
    ],
    "key": 2,
    "why": "Hypertension in the arms with weak, delayed femoral pulses: coarctation of the aorta.",
    "contenders": [
     [
      "Coarctation of the aorta",
      "Congenital narrowing."
     ],
     [
      "Peripheral artery disease",
      "Older, smokers."
     ],
     [
      "Aortic dissection",
      "Sudden tearing pain."
     ],
     [
      "Aortic stenosis",
      "Valve, slow pulses everywhere."
     ]
    ],
    "src": [
     [
      "anat1-aorta",
      "Thorax parts 6-7: great vessels and superior mediastinum",
      1
     ]
    ],
    "answer": "Coarctation of the aorta"
   },
   {
    "id": "w",
    "label": "Where",
    "list": "tvessel",
    "q": "Just beyond which branch is the narrowing?",
    "ev": "Last branch of the arch.",
    "hints": [
     "From the arch.",
     "Third branch.",
     "Goes to the left arm.",
     "Narrowing just distal.",
     "Near the ligamentum arteriosum."
    ],
    "key": 2,
    "why": "The narrowing lies just distal to the origin of the left subclavian artery, near the ligamentum arteriosum.",
    "contenders": [
     [
      "Left subclavian artery",
      "Just proximal to it."
     ],
     [
      "Internal thoracic artery",
      "A collateral."
     ],
     [
      "Intercostal arteries",
      "Collaterals."
     ],
     [
      "Inferior epigastric artery",
      "Abdominal wall."
     ]
    ],
    "src": [
     [
      "anat1-aorta",
      "Thorax parts 6-7: great vessels and superior mediastinum",
      1
     ]
    ],
    "answer": "Left subclavian artery"
   },
   {
    "id": "c",
    "label": "Collateral",
    "list": "tvessel",
    "q": "Blood reaches his lower body through the chest wall. Which artery beside the sternum carries it down?",
    "ev": "It joins the inferior epigastric.",
    "hints": [
     "From the subclavian.",
     "Beside the sternum.",
     "Gives anterior intercostals.",
     "Ends as superior epigastric.",
     "Joins the inferior epigastric."
    ],
    "key": 1,
    "why": "The internal thoracic artery runs beside the sternum and joins the epigastric arteries, carrying blood around the narrowing.",
    "contenders": [
     [
      "Internal thoracic artery",
      "Beside the sternum."
     ],
     [
      "Inferior epigastric artery",
      "Receives it below."
     ],
     [
      "Left subclavian artery",
      "Its origin."
     ],
     [
      "Vitelline artery",
      "Embryonic."
     ]
    ],
    "src": [
     [
      "anat1-thorax-walls",
      "Thorax part 4: thoracic walls and breast",
      1
     ]
    ],
    "answer": "Internal thoracic artery"
   },
   {
    "id": "x",
    "label": "X-ray",
    "list": "tvessel",
    "q": "Notches on the lower borders of his ribs. Which enlarged vessels made them?",
    "ev": "They run along the lower rib border.",
    "hints": [
     "Run in the costal groove.",
     "Lower border of the ribs.",
     "Enlarged and tortuous.",
     "Fill from above the narrowing.",
     "Erode the bone."
    ],
    "key": 1,
    "why": "Enlarged intercostal arteries in the costal grooves erode the lower rib borders: rib notching.",
    "contenders": [
     [
      "Intercostal arteries",
      "Costal groove."
     ],
     [
      "Internal thoracic artery",
      "Beside the sternum, not the ribs."
     ],
     [
      "Superior epigastric artery",
      "Rectus sheath."
     ],
     [
      "Left subclavian artery",
      "Arch."
     ]
    ],
    "src": [
     [
      "anat1-thorax-walls",
      "Thorax part 4: thoracic walls and breast",
      1
     ]
    ],
    "answer": "Intercostal arteries",
    "enrich": "Rib notching is beyond the slides."
   }
  ],
  "n": 73
 },
 {
  "title": "Joint pain after the dive",
  "who": "Man, 38",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "104"
   ],
   [
    "BP",
    "128/80"
   ],
   [
    "RR",
    "22"
   ],
   [
    "SpO₂",
    "95%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "Diving at 30 m, he ran out of air and came up fast, skipping his stops. Half an hour later, deep pain in his shoulders and knees, an itchy blotchy rash, and tingling legs.",
  "dx": "Decompression sickness",
  "outcome": "100% oxygen, then recompression in a hyperbaric chamber. Fully recovered.",
  "takeaways": [
   "Pain, rash or neurological signs after a fast ascent: decompression sickness.",
   "Henry's law: gas dissolves in proportion to its pressure.",
   "Fast ascent lets nitrogen form bubbles, hence decompression stops."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Diagnosis?",
    "ev": "Fast ascent, no stops.",
    "hints": [
     "Fast ascent.",
     "Skipped stops.",
     "Joint pain.",
     "Rash.",
     "Tingling legs."
    ],
    "key": 1,
    "why": "Joint pain, rash and tingling after a fast ascent: decompression sickness.",
    "contenders": [
     [
      "Decompression sickness",
      "Bubbles."
     ],
     [
      "Pneumothorax",
      "Chest pain, breathless."
     ],
     [
      "Stroke",
      "No dive link."
     ],
     [
      "Acute mountain sickness",
      "Altitude."
     ]
    ],
    "src": [
     [
      "physics1-gases",
      "Biophysics of the gaseous state",
      1
     ]
    ],
    "answer": "Decompression sickness",
    "enrich": "The clinical signs of decompression sickness are beyond the slides."
   },
   {
    "id": "l",
    "label": "Law",
    "list": "law",
    "q": "Which law explains why so much nitrogen dissolved in his tissues at depth?",
    "ev": "Dissolved gas is proportional to its pressure.",
    "hints": [
     "Gas dissolves in a liquid.",
     "In proportion to its partial pressure.",
     "C = a·P.",
     "At 30 m the pressure is about 4 atm.",
     "Fast ascent lets bubbles form."
    ],
    "key": 2,
    "why": "Henry's law: dissolved gas is proportional to its partial pressure. At 30 m (about 4 atm) much more nitrogen dissolves, then bubbles out on a fast ascent.",
    "contenders": [
     [
      "Henry's law",
      "Solubility and pressure."
     ],
     [
      "Boyle's law",
      "Volume and pressure."
     ],
     [
      "Dalton's law",
      "Partial pressures."
     ],
     [
      "Fick's law",
      "Diffusion."
     ]
    ],
    "src": [
     [
      "physics1-gases",
      "Biophysics of the gaseous state",
      1
     ]
    ],
    "answer": "Henry's law"
   },
   {
    "id": "e",
    "label": "Ears",
    "list": "law",
    "q": "On the way down, his ears hurt until he equalised. Which law?",
    "ev": "The air in his middle ear shrank.",
    "hints": [
     "Pressure rises with depth.",
     "Gas volume falls.",
     "Middle ear air shrinks.",
     "Eardrum pulled in.",
     "PV constant."
    ],
    "key": 4,
    "why": "Boyle's law: PV is constant, so the middle ear air shrinks as pressure rises, pulling the eardrum in.",
    "contenders": [
     [
      "Boyle's law",
      "PV constant."
     ],
     [
      "Henry's law",
      "Solubility."
     ],
     [
      "Laplace's law",
      "Wall tension."
     ],
     [
      "Poiseuille's law",
      "Flow."
     ]
    ],
    "src": [
     [
      "physics1-gases",
      "Biophysics of the gaseous state",
      1
     ]
    ],
    "answer": "Boyle's law"
   },
   {
    "id": "o",
    "label": "First aid",
    "list": "edrug",
    "q": "What do you give at once, before the chamber?",
    "ev": "Helps wash nitrogen out.",
    "hints": [
     "At the scene.",
     "High flow.",
     "Mask.",
     "Speeds nitrogen elimination.",
     "Raises tissue oxygen."
    ],
    "key": 3,
    "why": "100% oxygen at once speeds nitrogen elimination and improves tissue oxygen while transfer is arranged.",
    "contenders": [
     [
      "100% oxygen",
      "First aid."
     ],
     [
      "Recompression in a hyperbaric chamber",
      "Definitive, but needs transfer."
     ],
     [
      "IM adrenaline",
      "Anaphylaxis."
     ],
     [
      "Saline bolus",
      "Support only."
     ]
    ],
    "src": [
     [
      "physics1-gases",
      "Biophysics of the gaseous state",
      1
     ]
    ],
    "answer": "100% oxygen",
    "enrich": "Oxygen as first aid is beyond the slides."
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "edrug",
    "q": "Definitive treatment?",
    "ev": "Push the bubbles back into solution.",
    "hints": [
     "Raise the pressure again.",
     "Then lower it slowly.",
     "Chamber.",
     "With oxygen.",
     "Near the accident site."
    ],
    "key": 2,
    "why": "Recompression in a hyperbaric chamber dissolves the bubbles, then pressure is released slowly.",
    "contenders": [
     [
      "Recompression in a hyperbaric chamber",
      "Dissolves bubbles."
     ],
     [
      "100% oxygen",
      "Given first, not enough alone."
     ],
     [
      "Saline bolus",
      "Support only."
     ],
     [
      "IV hydrocortisone",
      "No role."
     ]
    ],
    "src": [
     [
      "physics1-gases",
      "Biophysics of the gaseous state",
      1
     ]
    ],
    "answer": "Recompression in a hyperbaric chamber"
   }
  ],
  "n": 74
 },
 {
  "title": "Headache at 4000 metres",
  "who": "Woman, 25",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "112"
   ],
   [
    "BP",
    "122/78"
   ],
   [
    "RR",
    "24"
   ],
   [
    "SpO₂",
    "84%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Flew to a high mountain town and started climbing the next day. Now a pounding headache, nausea, poor sleep and breathlessness on effort. SpO₂ 84%.",
  "dx": "Acute mountain sickness",
  "outcome": "Rest and descent of 500 m. She recovered and later climbed slowly.",
  "takeaways": [
   "Headache, nausea and poor sleep after a fast ascent: acute mountain sickness.",
   "Atmospheric pressure, and with it the partial pressure of oxygen, falls with altitude.",
   "Descent is the best treatment. Ascend slowly."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Diagnosis?",
    "ev": "Fast ascent.",
    "hints": [
     "Fast ascent.",
     "Headache.",
     "Nausea.",
     "Poor sleep.",
     "Low SpO₂."
    ],
    "key": 0,
    "why": "Headache, nausea and poor sleep after a fast ascent: acute mountain sickness.",
    "contenders": [
     [
      "Acute mountain sickness",
      "Altitude."
     ],
     [
      "Decompression sickness",
      "Diving."
     ],
     [
      "Meningitis",
      "Fever, neck stiffness."
     ],
     [
      "Pulmonary embolism",
      "Sudden, chest pain."
     ]
    ],
    "src": [
     [
      "physics1-gases",
      "Biophysics of the gaseous state",
      1
     ]
    ],
    "answer": "Acute mountain sickness",
    "enrich": "Acute mountain sickness as a named illness is beyond the slides."
   },
   {
    "id": "p",
    "label": "Physics",
    "list": "law",
    "q": "Oxygen is still 21% of the air. Which law says why she gets less of it?",
    "ev": "Partial pressure equals fraction times total pressure.",
    "hints": [
     "Less air above.",
     "Atmospheric pressure falls.",
     "Oxygen fraction stays 21%.",
     "Partial pressure of O₂ falls.",
     "Less O₂ crosses into blood."
    ],
    "key": 3,
    "why": "Dalton's law: the partial pressure of oxygen is its fraction times the total pressure. Atmospheric pressure falls with altitude, so oxygen's partial pressure falls too.",
    "contenders": [
     [
      "Dalton's law",
      "Partial pressures."
     ],
     [
      "Henry's law",
      "Solubility."
     ],
     [
      "Boyle's law",
      "Volume."
     ],
     [
      "Fick's law",
      "Diffusion, which slows as the gradient falls."
     ]
    ],
    "src": [
     [
      "physics1-gases",
      "Biophysics of the gaseous state",
      1
     ]
    ],
    "answer": "Dalton's law"
   },
   {
    "id": "g",
    "label": "Gas",
    "list": "gas",
    "q": "She breathes fast. Her blood gas?",
    "ev": "Low O₂ drives breathing.",
    "hints": [
     "Low O₂ drives the carotid bodies.",
     "Breathing fast.",
     "CO₂ blown off.",
     "pH rises.",
     "First days."
    ],
    "key": 2,
    "why": "Hypoxia drives hyperventilation, blowing off CO₂: an acute respiratory alkalosis.",
    "contenders": [
     [
      "Acute respiratory alkalosis",
      "Low CO₂."
     ],
     [
      "Acute respiratory acidosis",
      "High CO₂."
     ],
     [
      "Metabolic acidosis",
      "Low bicarbonate."
     ],
     [
      "Normal blood gas",
      "She is breathing fast."
     ]
    ],
    "src": [
     [
      "physics1-acid-base",
      "Acid-base balance",
      1
     ],
     [
      "physics1-respiration",
      "Biophysics of respiration and gas transport",
      1
     ]
    ],
    "answer": "Acute respiratory alkalosis"
   },
   {
    "id": "a",
    "label": "Do",
    "list": "act",
    "q": "Best action if she gets worse?",
    "ev": "Even a few hundred metres help.",
    "hints": [
     "Raises the O₂ partial pressure.",
     "Most effective.",
     "300 to 1000 m.",
     "Go lower.",
     "Do not climb higher."
    ],
    "key": 3,
    "why": "Descent is the most effective treatment: it raises the partial pressure of oxygen.",
    "contenders": [
     [
      "Descend",
      "Raises O₂."
     ],
     [
      "Recovery position",
      "For unconscious patients."
     ],
     [
      "Two large IV lines and fluids",
      "Not the problem."
     ],
     [
      "Chest compressions",
      "No arrest."
     ]
    ],
    "src": [
     [
      "physics1-gases",
      "Biophysics of the gaseous state",
      1
     ]
    ],
    "answer": "Descend",
    "enrich": "Descent is beyond the slides."
   },
   {
    "id": "l",
    "label": "Weeks",
    "list": "test",
    "q": "A climber who stays weeks adapts. Which blood test shows it?",
    "ev": "The kidneys release EPO.",
    "hints": [
     "Weeks.",
     "EPO from the kidneys.",
     "More red cells.",
     "Haemoglobin rises.",
     "Haematocrit too."
    ],
    "key": 3,
    "why": "Chronic hypoxia makes the kidneys release erythropoietin, raising red cells and haemoglobin on the blood count.",
    "contenders": [
     [
      "Blood count",
      "Higher haemoglobin."
     ],
     [
      "Reticulocyte count",
      "Rises early, not the end result."
     ],
     [
      "Liver tests",
      "No."
     ],
     [
      "Coagulation screen",
      "No."
     ]
    ],
    "src": [
     [
      "hemato1-haematopoiesis",
      "Haematopoiesis",
      1
     ],
     [
      "physics1-respiration",
      "Biophysics of respiration and gas transport",
      1
     ]
    ],
    "answer": "Blood count"
   }
  ],
  "n": 75
 },
 {
  "title": "Bowed legs in a toddler",
  "who": "Girl, 2",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "112"
   ],
   [
    "BP",
    "92/58"
   ],
   [
    "RR",
    "26"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Walked late, now bowed legs and thick wrists. Breastfed only, rarely outdoors, always covered. Her teeth came late. A row of bumps along her ribs.",
  "dx": "Nutritional rickets (vitamin D deficiency)",
  "outcome": "Vitamin D and calcium. Her legs straightened over two years.",
  "takeaways": [
   "Bowed legs, wide wrists and a rib rosary in a small child: rickets.",
   "Vitamin D is needed to mineralise bone: rickets in children, osteomalacia in adults.",
   "Sunlight makes vitamin D in the skin."
  ],
  "stages": [
   {
    "id": "v",
    "label": "Vitamin",
    "list": "vit",
    "q": "Which vitamin is lacking?",
    "ev": "Made in the skin by sunlight.",
    "hints": [
     "Fat-soluble.",
     "Made in the skin.",
     "Needs sunlight.",
     "Absorbs calcium.",
     "Mineralises bone."
    ],
    "key": 2,
    "why": "Vitamin D is made in the skin with sunlight and allows calcium absorption and bone mineralisation.",
    "contenders": [
     [
      "Vitamin D",
      "Mineralisation."
     ],
     [
      "Vitamin C",
      "Collagen."
     ],
     [
      "Vitamin A",
      "Growth, vision."
     ],
     [
      "Vitamin K",
      "Clotting."
     ]
    ],
    "src": [
     [
      "histo1-bone",
      "Bone",
      1
     ]
    ],
    "answer": "Vitamin D"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Diagnosis?",
    "ev": "Growing bones.",
    "hints": [
     "Child.",
     "Bowed legs.",
     "Wide wrists.",
     "Rib bumps.",
     "Little sun."
    ],
    "key": 1,
    "why": "Poor mineralisation of growing bone in a child: rickets.",
    "contenders": [
     [
      "Rickets",
      "Child."
     ],
     [
      "Osteomalacia",
      "Same problem in adults."
     ],
     [
      "Scurvy",
      "Bleeding gums."
     ],
     [
      "Folate deficiency",
      "Anaemia."
     ]
    ],
    "src": [
     [
      "histo1-bone",
      "Bone",
      1
     ]
    ],
    "answer": "Rickets"
   },
   {
    "id": "t",
    "label": "Blood",
    "list": "test",
    "q": "Which blood tests?",
    "ev": "Bone minerals and an enzyme from osteoblasts.",
    "hints": [
     "Calcium.",
     "Phosphate low.",
     "Alkaline phosphatase high.",
     "Osteoblasts working hard.",
     "Bone profile."
    ],
    "key": 2,
    "why": "Low or normal calcium, low phosphate and a high alkaline phosphatase from busy osteoblasts.",
    "contenders": [
     [
      "Serum calcium, phosphate and ALP",
      "Bone profile."
     ],
     [
      "Blood count",
      "Not specific."
     ],
     [
      "Liver tests",
      "Not specific."
     ],
     [
      "TSH and FT4",
      "Thyroid."
     ]
    ],
    "src": [
     [
      "histo1-bone",
      "Bone",
      1
     ]
    ],
    "answer": "Serum calcium, phosphate and ALP",
    "enrich": "The biochemistry of rickets is beyond the slides."
   },
   {
    "id": "x",
    "label": "X-ray",
    "list": "test",
    "q": "Which X-ray shows it best?",
    "ev": "Where bones grow fastest.",
    "hints": [
     "Growth plates.",
     "Frayed, cupped ends.",
     "Wide plate.",
     "Fast-growing site.",
     "Distal radius and ulna."
    ],
    "key": 4,
    "why": "The wrist X-ray shows widened, cupped, frayed metaphyses at the fast-growing distal radius and ulna.",
    "contenders": [
     [
      "Wrist X-ray",
      "Growth plates."
     ],
     [
      "Chest X-ray",
      "Shows the rib rosary only."
     ],
     [
      "Brain CT",
      "No."
     ],
     [
      "Abdominal ultrasound",
      "No."
     ]
    ],
    "src": [
     [
      "histo1-bone",
      "Bone",
      1
     ]
    ],
    "answer": "Wrist X-ray",
    "enrich": "Rickets X-ray signs are beyond the slides."
   },
   {
    "id": "h",
    "label": "Hormone",
    "list": "hormone",
    "q": "Low calcium triggers which hormone, which takes calcium out of her bones?",
    "ev": "From four small glands in the neck.",
    "hints": [
     "Neck glands.",
     "Low calcium triggers it.",
     "Raises blood calcium.",
     "Activates osteoclasts indirectly.",
     "Lowers phosphate."
    ],
    "key": 1,
    "why": "Low calcium raises parathyroid hormone, which releases calcium from bone and lowers phosphate.",
    "contenders": [
     [
      "Parathyroid hormone",
      "Raises calcium."
     ],
     [
      "Erythropoietin",
      "Red cells."
     ],
     [
      "ADH",
      "Water."
     ],
     [
      "Insulin",
      "Glucose."
     ]
    ],
    "src": [
     [
      "histo1-bone",
      "Bone",
      1
     ]
    ],
    "answer": "Parathyroid hormone",
    "enrich": "Secondary hyperparathyroidism is beyond the slides."
   }
  ],
  "n": 76
 },
 {
  "title": "Faint after every meal",
  "who": "Woman, 48",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "112"
   ],
   [
    "BP",
    "104/66"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Part of her stomach was removed for an ulcer last year. Within 30 minutes of eating, cramps, diarrhoea, sweating, palpitations and lightheadedness. Two hours after sweet meals she shakes and feels hungry.",
  "dx": "Dumping syndrome after partial gastrectomy (early and late)",
  "outcome": "Small, frequent meals low in sugar, fluids between meals. Symptoms faded.",
  "takeaways": [
   "After gastric surgery, symptoms within 30 minutes of eating: early dumping.",
   "Rapid emptying of hyperosmolar chyme pulls water into the gut.",
   "Late dumping is an insulin overshoot with hypoglycaemia."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Diagnosis?",
    "ev": "After gastric surgery.",
    "hints": [
     "After surgery.",
     "Within 30 minutes.",
     "Cramps, diarrhoea.",
     "Sweating, palpitations.",
     "Worse with sugar."
    ],
    "key": 0,
    "why": "After gastric surgery, rapid emptying of hyperosmolar chyme causes dumping syndrome.",
    "contenders": [
     [
      "Dumping syndrome",
      "Rapid emptying."
     ],
     [
      "Gastroparesis",
      "Slow emptying."
     ],
     [
      "Lactose intolerance",
      "Milk only."
     ],
     [
      "Zollinger-Ellison syndrome",
      "Ulcers, acid."
     ]
    ],
    "src": [
     [
      "physio1-gastric-motility",
      "Gastric motility",
      1
     ]
    ],
    "answer": "Dumping syndrome"
   },
   {
    "id": "m",
    "label": "Mechanism",
    "list": "dmech",
    "q": "Why the early diarrhoea?",
    "ev": "Sugary chyme pulls water.",
    "hints": [
     "Chyme arrives too fast.",
     "Hyperosmolar.",
     "Pulls water into the bowel.",
     "Distension.",
     "Stops when fasting."
    ],
    "key": 2,
    "why": "Hyperosmolar chyme dumped into the small bowel pulls water in: an osmotic diarrhoea.",
    "contenders": [
     [
      "Osmotic diarrhoea",
      "Water drawn in."
     ],
     [
      "Secretory diarrhoea",
      "Continues fasting."
     ],
     [
      "Invasive diarrhoea",
      "Blood, fever."
     ],
     [
      "Malabsorptive diarrhoea",
      "Fatty stools."
     ]
    ],
    "src": [
     [
      "physio1-gastric-motility",
      "Gastric motility",
      1
     ],
     [
      "physics1-osmosis",
      "Osmotic phenomena and oncotic pressure",
      1
     ]
    ],
    "answer": "Osmotic diarrhoea"
   },
   {
    "id": "p",
    "label": "Palpitations",
    "list": "shock",
    "q": "Why does she get faint and tachycardic early? Which shock does it mimic on a small scale?",
    "ev": "Fluid moves into the gut.",
    "hints": [
     "Water shifts into the bowel.",
     "Plasma volume falls.",
     "Pulse rises.",
     "Lightheaded.",
     "Like a small fluid loss."
    ],
    "key": 1,
    "why": "Fluid shifting into the bowel lowers plasma volume: a mild hypovolaemia, not true shock. Gut hormones released into the blood add to the flushing and palpitations.",
    "contenders": [
     [
      "Hypovolaemic shock",
      "Plasma volume falls."
     ],
     [
      "Anaphylactic shock",
      "Allergy."
     ],
     [
      "Cardiogenic shock",
      "Heart."
     ],
     [
      "Septic shock",
      "Infection."
     ]
    ],
    "src": [
     [
      "physio1-gastric-motility",
      "Gastric motility",
      1
     ],
     [
      "physio1-cardiovascular",
      "The cardiovascular system",
      1
     ]
    ],
    "answer": "Hypovolaemic shock",
    "enrich": "The cardiovascular part of dumping is beyond the slides."
   },
   {
    "id": "h",
    "label": "Late",
    "list": "hormone",
    "q": "Two hours later, shaking and hunger. Which hormone overshoots?",
    "ev": "Glucose was absorbed very fast.",
    "hints": [
     "Glucose absorbed fast.",
     "Sharp rise.",
     "Big release from beta cells.",
     "Overshoot.",
     "Glucose falls too low."
    ],
    "key": 3,
    "why": "Fast glucose absorption triggers a large insulin release that overshoots, causing late hypoglycaemia.",
    "contenders": [
     [
      "Insulin",
      "Overshoot."
     ],
     [
      "Gastrin",
      "Acid."
     ],
     [
      "ADH",
      "Water."
     ],
     [
      "Parathyroid hormone",
      "Calcium."
     ]
    ],
    "src": [
     [
      "physio1-endocrine-intro",
      "Introduction to endocrine physiology",
      1
     ]
    ],
    "answer": "Insulin",
    "enrich": "Late dumping is beyond the slides."
   },
   {
    "id": "n",
    "label": "Nerve",
    "list": "cn",
    "q": "Her surgeon also cut a nerve to reduce acid. Which?",
    "ev": "It also controls antral grinding.",
    "hints": [
     "Cut to reduce acid.",
     "Parasympathetic.",
     "Impairs accommodation.",
     "Impairs grinding.",
     "Cranial nerve X."
    ],
    "key": 4,
    "why": "Vagotomy cuts acid secretion but impairs fundic accommodation and antral grinding.",
    "contenders": [
     [
      "Vagus nerve",
      "Vagotomy."
     ],
     [
      "Glossopharyngeal nerve",
      "Pharynx."
     ],
     [
      "Hypoglossal nerve",
      "Tongue."
     ],
     [
      "Facial nerve",
      "Face."
     ]
    ],
    "src": [
     [
      "physio1-gastric-motility",
      "Gastric motility",
      1
     ]
    ],
    "answer": "Vagus nerve"
   }
  ],
  "n": 77
 },
 {
  "title": "Unsteady smoker with low sodium",
  "who": "Man, 66",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "84"
   ],
   [
    "BP",
    "132/80"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "96%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Heavy smoker with a cough and weight loss. Now unsteady and a little slow to answer. Not swollen, not dehydrated. Sodium 118 mmol/L. Small amounts of dark urine.",
  "dx": "SIADH from small cell lung cancer",
  "outcome": "Fluid restriction, the tumour was treated, and the sodium slowly corrected.",
  "takeaways": [
   "Low sodium, concentrated urine and a normal fluid status: think SIADH.",
   "Too much ADH keeps water: the hyponatraemia is dilutional.",
   "Tumours and brain injury are common causes."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which tests separate the causes of low sodium?",
    "ev": "Compare blood and urine.",
    "hints": [
     "Blood.",
     "Urine.",
     "Concentration of particles.",
     "Plasma low.",
     "Urine inappropriately high."
    ],
    "key": 4,
    "why": "Low plasma osmolality with an inappropriately concentrated urine points to SIADH.",
    "contenders": [
     [
      "Serum and urine osmolality",
      "Concentration."
     ],
     [
      "Blood count",
      "No."
     ],
     [
      "Liver tests",
      "No."
     ],
     [
      "Brain CT",
      "Not first."
     ]
    ],
    "src": [
     [
      "physio1-hypothalamus-pituitary",
      "Hypothalamus and pituitary",
      1
     ]
    ],
    "answer": "Serum and urine osmolality"
   },
   {
    "id": "h",
    "label": "Hormone",
    "list": "hormone",
    "q": "Which hormone is in excess?",
    "ev": "Made in the hypothalamus, released from the posterior pituitary.",
    "hints": [
     "Hypothalamus.",
     "Posterior pituitary.",
     "V2 receptors.",
     "Aquaporins.",
     "Keeps water."
    ],
    "key": 1,
    "why": "ADH, made in the supraoptic and paraventricular nuclei and released from the posterior pituitary, inserts aquaporins and keeps water.",
    "contenders": [
     [
      "ADH",
      "Water retention."
     ],
     [
      "Aldosterone",
      "Sodium retention."
     ],
     [
      "Oxytocin",
      "Uterus, milk."
     ],
     [
      "Erythropoietin",
      "Red cells."
     ]
    ],
    "src": [
     [
      "physio1-hypothalamus-pituitary",
      "Hypothalamus and pituitary",
      1
     ]
    ],
    "answer": "ADH"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Diagnosis?",
    "ev": "Concentrated urine, low sodium, normal volume.",
    "hints": [
     "Low sodium.",
     "Concentrated urine.",
     "Not dehydrated.",
     "Not swollen.",
     "Smoker with a cough."
    ],
    "key": 1,
    "why": "Small volumes of concentrated urine with dilutional hyponatraemia: SIADH.",
    "contenders": [
     [
      "SIADH",
      "Too much ADH."
     ],
     [
      "Diabetes insipidus",
      "Too little ADH, dilute urine."
     ],
     [
      "Secondary adrenal insufficiency",
      "Low cortisol, can also lower sodium."
     ],
     [
      "Cirrhosis",
      "Swollen, ascites."
     ]
    ],
    "src": [
     [
      "physio1-hypothalamus-pituitary",
      "Hypothalamus and pituitary",
      1
     ]
    ],
    "answer": "SIADH"
   },
   {
    "id": "c",
    "label": "Cause",
    "list": "dx",
    "q": "Which cause, given his smoking, cough and weight loss?",
    "ev": "The tumour makes the hormone itself.",
    "hints": [
     "Smoker.",
     "Cough.",
     "Weight loss.",
     "Makes ADH.",
     "Central chest mass."
    ],
    "key": 3,
    "why": "Small cell lung cancer can secrete ADH itself. SIADH is caused by tumours and brain injury.",
    "contenders": [
     [
      "Lung cancer",
      "Tumour ADH."
     ],
     [
      "Pneumonia",
      "Possible cause too, but not with weight loss."
     ],
     [
      "Tuberculous pleurisy",
      "Pleura."
     ],
     [
      "COPD",
      "Not a cause."
     ]
    ],
    "src": [
     [
      "physio1-hypothalamus-pituitary",
      "Hypothalamus and pituitary",
      1
     ]
    ],
    "answer": "Lung cancer",
    "enrich": "Small cell lung cancer is beyond the slides."
   },
   {
    "id": "f",
    "label": "First step",
    "list": "act",
    "q": "He is stable. First treatment?",
    "ev": "Less water in, so the sodium rises.",
    "hints": [
     "Simple.",
     "Less water in.",
     "Sodium rises slowly.",
     "Treat the tumour too.",
     "Avoid fast correction."
    ],
    "key": 2,
    "why": "Fluid restriction first when symptoms are mild. Low plasma osmolality makes water enter brain cells, so severe symptoms like drowsiness or seizures need controlled hypertonic saline. The sodium is raised slowly.",
    "contenders": [
     [
      "Fluid restriction",
      "Less water."
     ],
     [
      "Rapid hypertonic saline to normal sodium",
      "Controlled hypertonic saline is for severe symptoms, never fast to normal."
     ],
     [
      "Two large IV lines and fluids",
      "Adds water."
     ],
     [
      "Stop the transfusion",
      "No transfusion."
     ]
    ],
    "src": [
     [
      "physio1-hypothalamus-pituitary",
      "Hypothalamus and pituitary",
      1
     ],
     [
      "physics1-osmosis",
      "Osmotic phenomena and oncotic pressure",
      1
     ]
    ],
    "answer": "Fluid restriction",
    "enrich": "Correction speed is beyond the slides."
   }
  ],
  "n": 78
 },
 {
  "title": "Cramps when she runs",
  "who": "Girl, 15",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "76"
   ],
   [
    "BP",
    "108/68"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Painful cramps and stiffness in her legs within minutes of running, which stop with rest. Once her urine turned dark after a race. Her cousin has the same. She is fine at rest. Her bilirubin and reticulocytes are mildly raised.",
  "dx": "Tarui disease (muscle phosphofructokinase deficiency)",
  "outcome": "Avoids intense exercise. Moderate, steady activity is fine.",
  "takeaways": [
   "Exercise cramps, dark urine after effort, normal at rest: think a muscle glycogen disorder.",
   "PFK-1 is the key, rate-limiting enzyme of glycolysis.",
   "Its deficiency is Tarui disease, glycogen storage disease VII."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Blood",
    "list": "test",
    "q": "Which blood test shows muscle damage after a race?",
    "ev": "Leaks out of injured muscle.",
    "hints": [
     "Muscle enzyme.",
     "Leaks out.",
     "High after effort.",
     "Also in heart.",
     "Creatine."
    ],
    "key": 4,
    "why": "Creatine kinase leaks from damaged muscle and rises after exercise.",
    "contenders": [
     [
      "Creatine kinase",
      "Muscle enzyme."
     ],
     [
      "Troponin",
      "Heart."
     ],
     [
      "Liver tests",
      "Liver."
     ],
     [
      "Blood count",
      "No."
     ]
    ],
    "src": [
     [
      "histo1-muscle",
      "Muscle tissue",
      1
     ]
    ],
    "answer": "Creatine kinase",
    "enrich": "CK is beyond the slides."
   },
   {
    "id": "u",
    "label": "Urine",
    "list": "test",
    "q": "Her dark urine tests positive for blood, but no red cells are seen. Which test showed blood?",
    "ev": "A strip in the urine.",
    "hints": [
     "A strip.",
     "Detects haem.",
     "Myoglobin from muscle gives a positive.",
     "No red cells under the microscope.",
     "Bedside."
    ],
    "key": 4,
    "why": "The dipstick detects haem: myoglobin from broken-down muscle tests positive with no red cells.",
    "contenders": [
     [
      "Urine dipstick",
      "Haem positive."
     ],
     [
      "Urine microscopy",
      "Shows no red cells."
     ],
     [
      "24-hour urine protein",
      "Protein."
     ],
     [
      "Urine dipstick for ketones",
      "Ketones."
     ]
    ],
    "src": [
     [
      "biochem1-carb-metabolism",
      "Carbohydrate metabolism",
      1
     ]
    ],
    "answer": "Urine dipstick",
    "enrich": "Myoglobinuria is beyond the slides."
   },
   {
    "id": "e",
    "label": "Enzyme",
    "list": "enz",
    "q": "Which enzyme is missing?",
    "ev": "The rate-limiting step of glycolysis.",
    "hints": [
     "Glycolysis.",
     "Step 3.",
     "Irreversible.",
     "Uses ATP.",
     "Rate-limiting."
    ],
    "key": 4,
    "why": "PFK-1 is the rate-limiting, irreversible step 3 of glycolysis. Its deficiency is Tarui disease.",
    "contenders": [
     [
      "Phosphofructokinase-1",
      "Rate-limiting."
     ],
     [
      "Pyruvate kinase",
      "Haemolysis."
     ],
     [
      "Glucose-6-phosphate dehydrogenase",
      "Red cells."
     ],
     [
      "Lactase",
      "Gut."
     ]
    ],
    "src": [
     [
      "biochem1-carb-metabolism",
      "Carbohydrate metabolism",
      1
     ]
    ],
    "answer": "Phosphofructokinase-1"
   },
   {
    "id": "l",
    "label": "Lactate",
    "list": "test",
    "q": "Which test shows her muscles cannot make lactate?",
    "ev": "Squeeze a ball with the arm cuffed.",
    "hints": [
     "Forearm work.",
     "Blood samples.",
     "Lactate should rise.",
     "Here it does not.",
     "Ammonia rises."
    ],
    "key": 2,
    "why": "In a forearm exercise test lactate fails to rise because glycolysis is blocked.",
    "contenders": [
     [
      "Ischaemic forearm exercise test",
      "No lactate rise."
     ],
     [
      "Creatine kinase",
      "Damage only."
     ],
     [
      "Muscle biopsy",
      "More invasive."
     ],
     [
      "ECG",
      "Heart."
     ]
    ],
    "src": [
     [
      "biochem1-carb-metabolism",
      "Carbohydrate metabolism",
      1
     ]
    ],
    "answer": "Ischaemic forearm exercise test",
    "enrich": "The forearm test is beyond the course."
   },
   {
    "id": "g",
    "label": "Group",
    "list": "dx",
    "q": "Diagnosis?",
    "ev": "A glycogen storage disease.",
    "hints": [
     "Exercise cramps.",
     "Dark urine.",
     "PFK missing.",
     "Glycogen builds in muscle.",
     "Type VII."
    ],
    "key": 3,
    "why": "Phosphofructokinase deficiency is Tarui disease, glycogen storage disease VII.",
    "contenders": [
     [
      "Tarui disease",
      "PFK."
     ],
     [
      "Mitochondrial disease",
      "Weak at rest too, maternal."
     ],
     [
      "Myasthenia gravis",
      "Fatigable weakness, no cramps."
     ],
     [
      "Guillain-Barré syndrome",
      "Ascending paralysis."
     ]
    ],
    "src": [
     [
      "biochem1-carb-metabolism",
      "Carbohydrate metabolism",
      1
     ]
    ],
    "answer": "Tarui disease"
   }
  ],
  "n": 79
 },
 {
  "title": "A tiny baby with clenched fists",
  "who": "Girl, newborn",
  "tag": "Maternity",
  "vit": [
   [
    "HR",
    "160"
   ],
   [
    "BP",
    "58/34"
   ],
   [
    "RR",
    "50"
   ],
   [
    "SpO₂",
    "95%"
   ],
   [
    "T",
    "36.4"
   ]
  ],
  "line": "Born small at term to a 42-year-old mother. Small head, clenched fists with overlapping fingers, rounded rocker-bottom feet, a heart murmur.",
  "dx": "Edwards syndrome (trisomy 18)",
  "outcome": "Comfort care chosen with the family after discussion. Genetic counselling followed.",
  "takeaways": [
   "Growth restriction, overlapping fingers and rocker-bottom feet: trisomy 18.",
   "Nondisjunction in meiosis, more frequent with maternal age.",
   "Most do not survive the first year."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "gdx",
    "q": "Which syndrome?",
    "ev": "Feet curved like a rocking chair.",
    "hints": [
     "Small.",
     "Small head.",
     "Overlapping fingers.",
     "Rocker-bottom feet.",
     "Heart defect."
    ],
    "key": 3,
    "why": "Growth restriction, microcephaly, overlapping fingers and rocker-bottom feet: Edwards syndrome.",
    "contenders": [
     [
      "Edwards syndrome",
      "Trisomy 18."
     ],
     [
      "Patau syndrome",
      "Trisomy 13: cleft lip, polydactyly."
     ],
     [
      "Down syndrome",
      "Trisomy 21, viable."
     ],
     [
      "Turner syndrome",
      "45,X."
     ]
    ],
    "src": [
     [
      "genetics1-chromosomal",
      "Chromosomal anomalies: detection and characterisation",
      1
     ]
    ],
    "answer": "Edwards syndrome"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "gtest",
    "q": "Which test confirms it?",
    "ev": "Counts chromosomes.",
    "hints": [
     "Banding.",
     "Whole genome view.",
     "Cells cultured.",
     "Count chromosomes.",
     "Classic."
    ],
    "key": 3,
    "why": "A karyotype shows 47 chromosomes with an extra chromosome 18.",
    "contenders": [
     [
      "Karyotype",
      "Counts chromosomes."
     ],
     [
      "NGS",
      "Gene sequence."
     ],
     [
      "MLPA",
      "Small deletions."
     ],
     [
      "FISH",
      "Quick but targeted."
     ]
    ],
    "src": [
     [
      "genetics1-chromosomal",
      "Chromosomal anomalies: detection and characterisation",
      1
     ]
    ],
    "answer": "Karyotype"
   },
   {
    "id": "c",
    "label": "Anomaly",
    "list": "chrom",
    "q": "Which type of anomaly?",
    "ev": "Three copies in every cell.",
    "hints": [
     "Numerical.",
     "One extra.",
     "Every cell.",
     "Not a translocation.",
     "Free."
    ],
    "key": 1,
    "why": "A free trisomy: an extra whole chromosome 18 in every cell.",
    "contenders": [
     [
      "Free trisomy",
      "Extra whole chromosome."
     ],
     [
      "Mosaicism",
      "Only some cells."
     ],
     [
      "Unbalanced Robertsonian translocation",
      "Acrocentric, not 18."
     ],
     [
      "Monosomy",
      "One missing."
     ]
    ],
    "src": [
     [
      "genetics1-chromosomal",
      "Chromosomal anomalies: detection and characterisation",
      1
     ]
    ],
    "answer": "Free trisomy"
   },
   {
    "id": "m",
    "label": "Mechanism",
    "list": "cerr",
    "q": "How does a free trisomy arise?",
    "ev": "Chromosomes fail to separate.",
    "hints": [
     "In the egg or sperm.",
     "Homologues or chromatids fail to separate.",
     "Gamete with n+1.",
     "More frequent with maternal age.",
     "Meiosis."
    ],
    "key": 4,
    "why": "Nondisjunction in meiosis gives an n+1 gamete. Fertilised, it makes a trisomy in every cell.",
    "contenders": [
     [
      "Nondisjunction in meiosis",
      "Every cell."
     ],
     [
      "Post-zygotic nondisjunction",
      "Gives mosaicism."
     ],
     [
      "Robertsonian translocation",
      "Structural."
     ],
     [
      "Interstitial deletion",
      "Lost segment."
     ]
    ],
    "src": [
     [
      "genetics1-chromosomal",
      "Chromosomal anomalies: detection and characterisation",
      1
     ]
    ],
    "answer": "Nondisjunction in meiosis"
   },
   {
    "id": "r",
    "label": "Risk",
    "list": "risk",
    "q": "Recurrence risk for her parents next time?",
    "ev": "Her parents ask before trying again.",
    "hints": [
     "Sporadic.",
     "Not inherited.",
     "Small rise after one case.",
     "Rises with maternal age.",
     "Prenatal tests offered."
    ],
    "key": 0,
    "why": "A free trisomy is sporadic. The recurrence risk is low but not zero, and it rises with maternal age.",
    "contenders": [
     [
      "Low, not zero",
      "Sporadic."
     ],
     [
      "25%",
      "Recessive."
     ],
     [
      "50%",
      "Dominant."
     ],
     [
      "0%",
      "Not quite."
     ]
    ],
    "src": [
     [
      "genetics1-chromosomal",
      "Chromosomal anomalies: detection and characterisation",
      1
     ]
    ],
    "answer": "Low, not zero"
   }
  ],
  "n": 80
 },
 {
  "title": "Weak, deaf and diabetic",
  "who": "Woman, 24",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "92"
   ],
   [
    "BP",
    "112/70"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Muscle weakness and tiredness for years, drooping eyelids, hearing loss and diabetes. Her mother is deaf and diabetic, her brother only mildly tired. Her father and his family are well.",
  "dx": "Mitochondrial disease (respiratory chain defect, maternally inherited)",
  "outcome": "Muscle biopsy and mtDNA testing confirmed it. Supportive care and genetic counselling.",
  "takeaways": [
   "Muscle, nerve, ear, eye and diabetes together, passed through the mother: think mitochondrial.",
   "Mitochondria come from the egg only.",
   "Heteroplasmy explains why siblings differ."
  ],
  "stages": [
   {
    "id": "i",
    "label": "Inheritance",
    "list": "inh",
    "q": "How is this passed on?",
    "ev": "Only through the mother.",
    "hints": [
     "Mother affected.",
     "Both sexes affected.",
     "Father never passes it on.",
     "Varies among siblings.",
     "Cytoplasmic."
    ],
    "key": 2,
    "why": "Mitochondrial inheritance passes from the mother to all her children, never from the father.",
    "contenders": [
     [
      "Mitochondrial",
      "Maternal only."
     ],
     [
      "X-linked dominant",
      "Fathers pass it to all daughters."
     ],
     [
      "Autosomal dominant",
      "Either parent."
     ],
     [
      "Autosomal recessive",
      "Carrier parents."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ],
    "answer": "Mitochondrial"
   },
   {
    "id": "o",
    "label": "Organs",
    "list": "dx",
    "q": "Which kind of disease explains so many organs at once?",
    "ev": "Tissues that need much ATP.",
    "hints": [
     "Respiratory chain defect.",
     "Less ATP.",
     "Muscle, nerve, brain.",
     "Heart, eye, ear.",
     "High-energy tissues."
    ],
    "key": 1,
    "why": "A respiratory chain defect lowers ATP in high-energy tissues: muscle, nerve, brain, heart and eye.",
    "contenders": [
     [
      "Mitochondrial disease",
      "ATP failure."
     ],
     [
      "Myasthenia gravis",
      "Antibodies at the junction."
     ],
     [
      "Type 1 diabetes",
      "Only one part."
     ],
     [
      "Guillain-Barré syndrome",
      "Acute, nerves only."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ],
    "answer": "Mitochondrial disease"
   },
   {
    "id": "h",
    "label": "Siblings",
    "list": "gconcept",
    "q": "Why is her brother only mildly affected?",
    "ev": "Cells carry a mix of normal and mutant mitochondria.",
    "hints": [
     "Mixed mitochondria.",
     "Proportion differs.",
     "Between tissues.",
     "Between siblings.",
     "Threshold effect."
    ],
    "key": 3,
    "why": "Heteroplasmy: each cell carries a mix of normal and mutant mtDNA, in different proportions in different people. It makes severity vary among siblings.",
    "contenders": [
     [
      "Heteroplasmy",
      "Mixed mitochondria."
     ],
     [
      "Variable expressivity",
      "The effect, not its cause."
     ],
     [
      "Incomplete penetrance",
      "Some carriers have no disease at all."
     ],
     [
      "Genomic imprinting",
      "Parent-of-origin."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ],
    "answer": "Heteroplasmy"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which tissue test supports it?",
    "ev": "Ragged red fibres.",
    "hints": [
     "Tissue.",
     "Muscle.",
     "Special stains.",
     "Ragged red fibres.",
     "Also mtDNA."
    ],
    "key": 3,
    "why": "A muscle biopsy shows ragged red fibres, clumps of abnormal mitochondria, and gives tissue for mtDNA.",
    "contenders": [
     [
      "Muscle biopsy",
      "Ragged red fibres."
     ],
     [
      "Creatine kinase",
      "Non-specific."
     ],
     [
      "Blood count",
      "Normal."
     ],
     [
      "ECG",
      "Heart only."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ],
    "answer": "Muscle biopsy",
    "enrich": "Muscle biopsy findings are beyond the slides."
   },
   {
    "id": "r",
    "label": "Risk",
    "list": "risk",
    "q": "What share of her children receive her mutant mitochondria, in some amount?",
    "ev": "All her children receive her mitochondria.",
    "hints": [
     "Egg gives all mitochondria.",
     "Sperm gives none.",
     "Every child.",
     "Severity varies.",
     "Her sons will not pass it on."
    ],
    "key": 2,
    "why": "All her children receive her mitochondria, so all receive some mutant mtDNA, in varying amounts. How ill they are varies. Her sons will not pass it on.",
    "contenders": [
     [
      "100%",
      "All children."
     ],
     [
      "50%",
      "Dominant."
     ],
     [
      "25%",
      "Recessive."
     ],
     [
      "0%",
      "Only for a father."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ],
    "answer": "100%"
   }
  ],
  "n": 81
 },
 {
  "title": "Bronze skin and diabetes",
  "who": "Man, 52",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "78"
   ],
   [
    "BP",
    "128/80"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Tired for years, joint pains in his knuckles, a new diabetes, and his skin looks tanned without sun. Liver slightly enlarged. His brother had liver disease.",
  "dx": "Hereditary haemochromatosis (iron overload)",
  "outcome": "Regular venesection lowered his iron. His brother was screened.",
  "takeaways": [
   "Fatigue, joint pain, diabetes, bronze skin and liver disease together: iron overload.",
   "The body cannot actively excrete iron: absorption is the only control.",
   "Iron overload damages the liver, heart and pancreas."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "First tests?",
    "ev": "Iron stores and how full the carrier is.",
    "hints": [
     "Stored iron.",
     "Carrier saturation.",
     "Both high.",
     "Blood.",
     "Iron studies."
    ],
    "key": 2,
    "why": "High ferritin and transferrin saturation show iron overload.",
    "contenders": [
     [
      "Ferritin and transferrin saturation",
      "Iron studies."
     ],
     [
      "Blood count",
      "Usually normal."
     ],
     [
      "HbA1c",
      "Confirms diabetes only."
     ],
     [
      "Liver tests",
      "Damage, not the cause."
     ]
    ],
    "src": [
     [
      "hemato1-iron",
      "Iron metabolism",
      1
     ]
    ],
    "answer": "Ferritin and transferrin saturation"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Diagnosis?",
    "ev": "His brother too.",
    "hints": [
     "Bronze skin.",
     "Diabetes.",
     "Liver.",
     "Joints.",
     "Family."
    ],
    "key": 1,
    "why": "Iron overload with liver, pancreas, skin and joint involvement: hereditary haemochromatosis.",
    "contenders": [
     [
      "Hereditary haemochromatosis",
      "Iron overload."
     ],
     [
      "Cirrhosis",
      "A consequence, not the cause."
     ],
     [
      "Type 2 diabetes",
      "Does not explain the rest."
     ],
     [
      "Hepatocellular carcinoma",
      "A late risk."
     ]
    ],
    "src": [
     [
      "hemato1-iron",
      "Iron metabolism",
      1
     ]
    ],
    "answer": "Hereditary haemochromatosis"
   },
   {
    "id": "h",
    "label": "Hormone",
    "list": "hormone",
    "q": "Which liver hormone that blocks iron absorption is too low?",
    "ev": "It shuts the ferroportin door.",
    "hints": [
     "Liver.",
     "Blocks ferroportin.",
     "Iron absorption falls.",
     "Too low here.",
     "So too much iron enters."
    ],
    "key": 1,
    "why": "Hepcidin from the liver blocks ferroportin and limits iron absorption. Too little lets iron in unchecked.",
    "contenders": [
     [
      "Hepcidin",
      "Iron gate."
     ],
     [
      "Erythropoietin",
      "Red cells."
     ],
     [
      "Insulin",
      "Glucose."
     ],
     [
      "Parathyroid hormone",
      "Calcium."
     ]
    ],
    "src": [
     [
      "hemato1-iron",
      "Iron metabolism",
      1
     ]
    ],
    "answer": "Hepcidin"
   },
   {
    "id": "o",
    "label": "Organ",
    "list": "organ",
    "q": "Which organ do you image or biopsy for damage?",
    "ev": "It stores most of the excess.",
    "hints": [
     "Stores iron.",
     "Enlarged.",
     "Risk of cirrhosis.",
     "Risk of cancer.",
     "Right upper quadrant."
    ],
    "key": 4,
    "why": "The liver stores the excess iron and can progress to cirrhosis and cancer.",
    "contenders": [
     [
      "Liver",
      "Main store."
     ],
     [
      "Kidneys",
      "Not a target here."
     ],
     [
      "Lungs",
      "No."
     ],
     [
      "Bone",
      "No."
     ]
    ],
    "src": [
     [
      "hemato1-iron",
      "Iron metabolism",
      1
     ]
    ],
    "answer": "Liver"
   },
   {
    "id": "i",
    "label": "Inheritance",
    "list": "inh",
    "q": "Inheritance of the hereditary form?",
    "ev": "Brother affected, parents well.",
    "hints": [
     "Siblings affected.",
     "Parents well.",
     "Both sexes.",
     "Men present earlier.",
     "Two copies."
    ],
    "key": 1,
    "why": "Hereditary haemochromatosis is autosomal recessive. Men present earlier because women lose iron in menstruation.",
    "contenders": [
     [
      "Autosomal recessive",
      "Siblings."
     ],
     [
      "Autosomal dominant",
      "A parent affected."
     ],
     [
      "X-linked recessive",
      "Men only."
     ],
     [
      "Mitochondrial",
      "Maternal."
     ]
    ],
    "src": [
     [
      "genetics1-heredity",
      "Hereditary disease transmission",
      1
     ]
    ],
    "answer": "Autosomal recessive",
    "enrich": "The genetics of haemochromatosis is beyond the course."
   }
  ],
  "n": 82
 },
 {
  "title": "Red jelly sputum",
  "who": "Man, 58",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "118"
   ],
   [
    "BP",
    "104/62"
   ],
   [
    "RR",
    "30"
   ],
   [
    "SpO₂",
    "89%"
   ],
   [
    "T",
    "39.4"
   ]
  ],
  "line": "Heavy drinker, diabetic. Sudden high fever, chest pain and cough with thick red sputum like currant jelly. Chest X-ray: dense right upper lobe consolidation, the fissure bulging down.",
  "dx": "Klebsiella pneumoniae lobar pneumonia",
  "outcome": "IV antibiotics guided by the antibiogram, and an abscess drained. Recovered slowly.",
  "takeaways": [
   "A drinker or diabetic with currant-jelly sputum and an upper lobe consolidation: think Klebsiella.",
   "A bulging fissure means a heavy, necrotising consolidation.",
   "The capsule is its main virulence factor."
  ],
  "stages": [
   {
    "id": "x",
    "label": "X-ray",
    "list": "syn",
    "q": "Dense upper lobe opacity with air bronchograms. Which syndrome?",
    "ev": "The fissure bulges.",
    "hints": [
     "Dense.",
     "Air bronchograms.",
     "Lobar.",
     "Bulging fissure.",
     "Bronchial breathing."
    ],
    "key": 1,
    "why": "A dense lobar opacity with air bronchograms: consolidation. A bulging fissure suggests Klebsiella.",
    "contenders": [
     [
      "Consolidation",
      "Alveoli filled."
     ],
     [
      "Pleural effusion",
      "Fluid, meniscus."
     ],
     [
      "Atelectasis",
      "Volume loss, fissure pulled in."
     ],
     [
      "Cavity",
      "Comes later if it necroses."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "Consolidation"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which sample identifies the germ?",
    "ev": "He coughs it up.",
    "hints": [
     "From the lungs.",
     "Gram stain.",
     "Culture.",
     "Antibiogram.",
     "Before antibiotics."
    ],
    "key": 0,
    "why": "Sputum Gram stain and culture identify the germ and give the antibiogram.",
    "contenders": [
     [
      "Sputum culture",
      "Germ and antibiogram."
     ],
     [
      "Sputum smear for AFB",
      "TB."
     ],
     [
      "Urine dipstick",
      "Urine."
     ],
     [
      "Throat swab",
      "Throat."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "Sputum culture"
   },
   {
    "id": "g",
    "label": "Germ",
    "list": "germ",
    "q": "Gram-negative capsulated rods. Which germ?",
    "ev": "Non-motile, mucoid colonies.",
    "hints": [
     "Gram-negative.",
     "Rod.",
     "Non-motile.",
     "Big capsule, mucoid colonies.",
     "Enterobacterium."
    ],
    "key": 3,
    "why": "Klebsiella pneumoniae: a non-motile, capsulated, Gram-negative rod.",
    "contenders": [
     [
      "Klebsiella pneumoniae",
      "Capsule."
     ],
     [
      "Streptococcus pneumoniae",
      "Gram-positive diplococci."
     ],
     [
      "Escherichia coli",
      "Motile."
     ],
     [
      "Haemophilus influenzae type b",
      "Coccobacilli."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "Klebsiella pneumoniae"
   },
   {
    "id": "v",
    "label": "Resistant",
    "list": "abx",
    "q": "The lab reports an ESBL-producing strain. Which antibiotic for this severe infection?",
    "ev": "Beta-lactamases destroy most penicillins and cephalosporins.",
    "hints": [
     "ESBL.",
     "Most beta-lactams fail.",
     "Severe infection.",
     "IV.",
     "Guided by the antibiogram."
    ],
    "key": 4,
    "why": "Carbapenems, with or without an aminoglycoside, treat severe ESBL infections, always guided by the antibiogram.",
    "contenders": [
     [
      "IV carbapenem",
      "Resists ESBL."
     ],
     [
      "IV ceftriaxone",
      "Destroyed by ESBL."
     ],
     [
      "Oral amoxicillin",
      "Destroyed."
     ],
     [
      "Oral metronidazole",
      "Anaerobes."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "IV carbapenem"
   },
   {
    "id": "c",
    "label": "Complication",
    "list": "syn",
    "q": "Day 6: a round lesion with an air-fluid level in the same lobe. What has formed?",
    "ev": "Necrosis.",
    "hints": [
     "Necrotising pneumonia.",
     "Air-fluid level.",
     "Round.",
     "Same lobe.",
     "It can cavitate."
    ],
    "key": 1,
    "why": "Klebsiella necroses lung tissue, forming abscesses and cavities.",
    "contenders": [
     [
      "Cavity",
      "Necrosis."
     ],
     [
      "Pneumothorax",
      "Air in the pleura."
     ],
     [
      "Hydropneumothorax",
      "Pleural air and fluid."
     ],
     [
      "Atelectasis",
      "Collapse."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "Cavity",
    "enrich": "Cavitation is beyond the slides, which mention necrosis."
   }
  ],
  "n": 83
 },
 {
  "title": "Burning when she pees",
  "who": "Woman, 23",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "84"
   ],
   [
    "BP",
    "118/72"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "37.2"
   ]
  ],
  "line": "Two days of burning on passing urine, going every 20 minutes, lower belly pain and cloudy urine with a little blood. No fever, no back pain. Sexually active.",
  "dx": "Uncomplicated cystitis from Escherichia coli",
  "outcome": "Single-dose fosfomycin. Better in two days.",
  "takeaways": [
   "Burning, frequency and urgency without fever or flank pain: cystitis.",
   "E. coli causes about 90% of UTIs, ascending from the gut flora and attaching by pili.",
   "Fosfomycin or nitrofurantoin for uncomplicated cystitis."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Quick bedside test?",
    "ev": "A strip in the urine.",
    "hints": [
     "Bedside.",
     "Leukocytes.",
     "Nitrites.",
     "Blood.",
     "Minutes."
    ],
    "key": 2,
    "why": "The dipstick shows leukocytes and nitrites: nitrites come from Gram-negative bacteria such as E. coli.",
    "contenders": [
     [
      "Urine dipstick",
      "Leukocytes, nitrites."
     ],
     [
      "Blood count",
      "Not needed."
     ],
     [
      "Abdominal CT",
      "Not needed."
     ],
     [
      "Blood cultures",
      "No fever."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "Urine dipstick",
    "enrich": "Nitrites are beyond the slides."
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Diagnosis?",
    "ev": "No fever, no back pain.",
    "hints": [
     "Burning.",
     "Frequency.",
     "Urgency.",
     "Lower belly pain.",
     "No fever or flank pain."
    ],
    "key": 4,
    "why": "Lower urinary symptoms without fever or flank pain: cystitis.",
    "contenders": [
     [
      "Cystitis",
      "Bladder."
     ],
     [
      "Pyelonephritis",
      "Fever, flank pain."
     ],
     [
      "Urinary schistosomiasis",
      "Terminal haematuria, freshwater."
     ],
     [
      "Post-streptococcal glomerulonephritis",
      "Oedema, hypertension."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "Cystitis"
   },
   {
    "id": "g",
    "label": "Germ",
    "list": "germ",
    "q": "Which germ in about 90%?",
    "ev": "From her own gut flora.",
    "hints": [
     "Gram-negative rod.",
     "Gut flora.",
     "Ascends the urethra.",
     "Attaches by pili.",
     "Lactose fermenter."
    ],
    "key": 3,
    "why": "E. coli causes about 90% of UTIs: it ascends from the gut flora and attaches to the urothelium by pili.",
    "contenders": [
     [
      "Escherichia coli",
      "About 90%."
     ],
     [
      "Klebsiella pneumoniae",
      "Less common."
     ],
     [
      "Staphylococcus aureus",
      "Rare in cystitis."
     ],
     [
      "Salmonella Typhi",
      "Typhoid."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "Escherichia coli"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "abx",
    "q": "Which antibiotic?",
    "ev": "Resistance is high to older choices.",
    "hints": [
     "Oral.",
     "Single dose possible.",
     "Reliable despite ESBL.",
     "Uncomplicated cystitis.",
     "Or nitrofurantoin."
    ],
    "key": 2,
    "why": "Fosfomycin or nitrofurantoin treat uncomplicated cystitis. Fluoroquinolones and third-generation cephalosporins are less reliable now.",
    "contenders": [
     [
      "Oral fosfomycin",
      "Cystitis."
     ],
     [
      "Oral ciprofloxacin",
      "Resistance rising."
     ],
     [
      "IV carbapenem",
      "For severe ESBL only."
     ],
     [
      "Oral metronidazole",
      "Anaerobes."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "Oral fosfomycin"
   },
   {
    "id": "u",
    "label": "If it recurs",
    "list": "test",
    "q": "Third episode this year. Which test before treating?",
    "ev": "Grow the germ and test the drugs.",
    "hints": [
     "Lab.",
     "Grows the germ.",
     "Counts colonies.",
     "Antibiogram.",
     "Before antibiotics."
    ],
    "key": 3,
    "why": "A urine culture with antibiogram guides treatment of recurrent infections.",
    "contenders": [
     [
      "Urine culture",
      "Germ and antibiogram."
     ],
     [
      "Urine dipstick",
      "Screening only."
     ],
     [
      "Blood cultures",
      "Not in cystitis."
     ],
     [
      "Urine microscopy",
      "Cells, not sensitivities."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "Urine culture"
   }
  ],
  "n": 84
 },
 {
  "title": "A floppy newborn with a fever",
  "who": "Boy, 9 days",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "190"
   ],
   [
    "BP",
    "64/36"
   ],
   [
    "RR",
    "62"
   ],
   [
    "SpO₂",
    "95%"
   ],
   [
    "T",
    "38.9"
   ]
  ],
  "line": "Feeding poorly since yesterday, sleepy, jaundiced, two pauses in breathing and a brief seizure. Fontanelle bulging. He was born at 35 weeks.",
  "dx": "Neonatal meningitis from K1 Escherichia coli",
  "outcome": "IV cefotaxime and ampicillin after cultures, then targeted therapy. Hearing followed up.",
  "takeaways": [
   "A newborn with fever, poor feeding, apnoea and seizures: think meningitis.",
   "K1-capsulated E. coli from the mother is a leading cause.",
   "A bulging fontanelle is the newborn sign of raised pressure."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Suspect",
    "list": "dx",
    "q": "What do you fear most?",
    "ev": "The fontanelle bulges.",
    "hints": [
     "Newborn.",
     "Fever.",
     "Poor feeding, apnoea.",
     "Seizure.",
     "Bulging fontanelle."
    ],
    "key": 4,
    "why": "Fever, apnoea, seizures and a bulging fontanelle in a newborn: meningitis.",
    "contenders": [
     [
      "Neonatal meningitis",
      "Bulging fontanelle."
     ],
     [
      "Sepsis",
      "Also present maybe, but the fontanelle points to the brain."
     ],
     [
      "Gastroenteritis",
      "Diarrhoea."
     ],
     [
      "Pneumonia",
      "Fast breathing, no fontanelle bulge."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "Neonatal meningitis"
   },
   {
    "id": "l",
    "label": "Test",
    "list": "test",
    "q": "Which test confirms it?",
    "ev": "Spinal fluid.",
    "hints": [
     "Spinal fluid.",
     "Cells, glucose, protein.",
     "Gram stain.",
     "Culture.",
     "After blood cultures."
    ],
    "key": 1,
    "why": "A lumbar puncture gives CSF for cells, glucose, protein, Gram stain and culture.",
    "contenders": [
     [
      "Lumbar puncture",
      "CSF."
     ],
     [
      "Brain CT",
      "Not first."
     ],
     [
      "Blood count",
      "Not diagnostic."
     ],
     [
      "Urine culture",
      "Urine."
     ]
    ],
    "src": [
     [
      "bacterio1-host",
      "Host-pathogen interactions",
      1
     ]
    ],
    "answer": "Lumbar puncture"
   },
   {
    "id": "c",
    "label": "CSF",
    "list": "csf",
    "q": "Cloudy CSF, many neutrophils, very low glucose. Which pattern?",
    "ev": "Bacterial.",
    "hints": [
     "Cloudy.",
     "Neutrophils.",
     "Low glucose.",
     "High protein.",
     "Bacteria eat glucose."
    ],
    "key": 0,
    "why": "Cloudy CSF with neutrophils and low glucose: purulent, bacterial meningitis.",
    "contenders": [
     [
      "Purulent CSF",
      "Bacterial."
     ],
     [
      "Clear lymphocytic CSF with normal glucose",
      "Viral."
     ],
     [
      "Clear lymphocytic CSF with low glucose",
      "TB."
     ],
     [
      "Normal CSF",
      "No."
     ]
    ],
    "src": [
     [
      "bacterio1-host",
      "Host-pathogen interactions",
      1
     ]
    ],
    "answer": "Purulent CSF"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "abx",
    "q": "Which first antibiotics for a newborn, before culture results?",
    "ev": "Cover E. coli, GBS and Listeria.",
    "hints": [
     "IV.",
     "Two drugs.",
     "Third-generation cephalosporin.",
     "Plus a penicillin for Listeria.",
     "Newborn doses."
    ],
    "key": 3,
    "why": "Cefotaxime with ampicillin covers E. coli, group B streptococcus and Listeria in newborns.",
    "contenders": [
     [
      "IV cefotaxime + ampicillin",
      "Covers all three."
     ],
     [
      "IV ceftriaxone",
      "Avoided in jaundiced newborns, misses Listeria."
     ],
     [
      "Oral amoxicillin",
      "Too weak, oral."
     ],
     [
      "Oral azithromycin",
      "Wrong drug."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "IV cefotaxime + ampicillin",
    "enrich": "Newborn antibiotic choice is beyond the course."
   },
   {
    "id": "g",
    "label": "Germ",
    "list": "germ",
    "q": "Gram-negative rods with a K1 capsule. Which germ?",
    "ev": "From the mother's gut flora.",
    "hints": [
     "Gram-negative rod.",
     "K1 capsule.",
     "From the mother.",
     "Neonatal meningitis and sepsis.",
     "Lactose fermenter."
    ],
    "key": 1,
    "why": "K1-capsulated E. coli from the mother is a leading cause of neonatal meningitis and septicaemia.",
    "contenders": [
     [
      "Escherichia coli",
      "K1 capsule."
     ],
     [
      "Group B streptococcus",
      "The other big one, Gram-positive."
     ],
     [
      "Listeria monocytogenes",
      "Gram-positive rod."
     ],
     [
      "Neisseria meningitidis",
      "Older children."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-1",
      "Enterobacteriaceae I: E. coli and Klebsiella",
      1
     ]
    ],
    "answer": "Escherichia coli"
   }
  ],
  "n": 85
 },
 {
  "title": "A sleepy, constipated baby",
  "who": "Girl, 3 weeks",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "98"
   ],
   [
    "BP",
    "70/44"
   ],
   [
    "RR",
    "34"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.0"
   ]
  ],
  "line": "Born abroad, missed the newborn screen. Sleepy, feeds slowly, constipated, cold to touch. Large tongue, hoarse cry, an umbilical hernia, jaundice that won't clear. Wide anterior fontanelle.",
  "dx": "Congenital hypothyroidism",
  "outcome": "Levothyroxine started the same day. Growth and development followed closely.",
  "takeaways": [
   "A sleepy, constipated, jaundiced baby with a big tongue and hoarse cry: congenital hypothyroidism.",
   "Thyroid hormone is essential for brain maturation and bone growth.",
   "Untreated, it causes cretinism. That is why newborns are screened."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test?",
    "ev": "Blood thyroid tests.",
    "hints": [
     "Blood.",
     "Pituitary hormone high.",
     "Thyroid hormone low.",
     "Quick.",
     "Confirms."
    ],
    "key": 2,
    "why": "High TSH with low free T4: primary hypothyroidism.",
    "contenders": [
     [
      "TSH and FT4",
      "Thyroid function."
     ],
     [
      "Blood count",
      "Not specific."
     ],
     [
      "Liver tests",
      "Jaundice only."
     ],
     [
      "Thyroid scintigraphy",
      "Later, for the cause."
     ]
    ],
    "src": [
     [
      "physio1-thyroid",
      "Thyroid physiology",
      1
     ]
    ],
    "answer": "TSH and FT4"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Diagnosis?",
    "ev": "From birth.",
    "hints": [
     "From birth.",
     "Sleepy, cold.",
     "Constipated.",
     "Big tongue, hoarse cry.",
     "Prolonged jaundice."
    ],
    "key": 4,
    "why": "Sleepiness, constipation, macroglossia, hoarse cry and prolonged jaundice from birth: congenital hypothyroidism.",
    "contenders": [
     [
      "Congenital hypothyroidism",
      "From birth."
     ],
     [
      "Hirschsprung disease",
      "Constipation, no other features."
     ],
     [
      "Lactose intolerance",
      "Diarrhoea, not constipation."
     ],
     [
      "Rickets",
      "Older child."
     ]
    ],
    "src": [
     [
      "physio1-thyroid",
      "Thyroid physiology",
      1
     ]
    ],
    "answer": "Congenital hypothyroidism"
   },
   {
    "id": "w",
    "label": "Why urgent",
    "list": "hormone",
    "q": "Which hormone does her brain need now to mature?",
    "ev": "Made by the thyroid follicles from tyrosine and iodine.",
    "hints": [
     "Thyroid.",
     "Tyrosine and iodine.",
     "Main secreted form.",
     "Brain maturation.",
     "Bone growth."
    ],
    "key": 2,
    "why": "Thyroxine (T4) is essential for brain maturation and bone growth. Lacking it from birth causes cretinism, irreversible intellectual disability and short stature, so treatment starts today.",
    "contenders": [
     [
      "Thyroxine",
      "Brain and bone."
     ],
     [
      "Insulin",
      "Glucose."
     ],
     [
      "Parathyroid hormone",
      "Calcium."
     ],
     [
      "ADH",
      "Water."
     ]
    ],
    "src": [
     [
      "physio1-thyroid",
      "Thyroid physiology",
      1
     ]
    ],
    "answer": "Thyroxine"
   },
   {
    "id": "s",
    "label": "Screening",
    "list": "test",
    "q": "Which test would have found it in the first days?",
    "ev": "A heel prick.",
    "hints": [
     "Heel prick.",
     "Day 3.",
     "Dried blood spot.",
     "High TSH.",
     "Before symptoms."
    ],
    "key": 0,
    "why": "Newborn heel-prick TSH screening finds it before symptoms.",
    "contenders": [
     [
      "Newborn TSH screening",
      "Heel prick."
     ],
     [
      "Beta-hCG",
      "Pregnancy."
     ],
     [
      "Prenatal ultrasound",
      "Before birth."
     ],
     [
      "Blood count",
      "No."
     ]
    ],
    "src": [
     [
      "physio1-thyroid",
      "Thyroid physiology",
      1
     ]
    ],
    "answer": "Newborn TSH screening",
    "enrich": "Newborn screening is beyond the slides."
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "edrug",
    "q": "Treatment?",
    "ev": "Daily, crushed in a little milk.",
    "hints": [
     "Oral.",
     "T4.",
     "Daily.",
     "Lifelong.",
     "Doses adjusted to TSH."
    ],
    "key": 1,
    "why": "Daily levothyroxine (T4), adjusted to TSH and FT4.",
    "contenders": [
     [
      "Levothyroxine",
      "T4."
     ],
     [
      "IV hydrocortisone",
      "Adrenal."
     ],
     [
      "IV insulin",
      "Glucose."
     ],
     [
      "Beta-blocker",
      "Hyperthyroid symptoms."
     ]
    ],
    "src": [
     [
      "physio1-thyroid",
      "Thyroid physiology",
      1
     ]
    ],
    "answer": "Levothyroxine",
    "enrich": "Treatment dosing is beyond the slides."
   }
  ],
  "n": 86
 },
 {
  "title": "Breathless on the stairs, fainted at the gym",
  "who": "Man, 74",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "72"
   ],
   [
    "BP",
    "118/90"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "97%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Chest tightness and breathlessness on stairs, fainted once lifting weights. Slow-rising pulse. A harsh murmur at the right upper sternal edge that spreads to the neck.",
  "dx": "Severe calcific aortic stenosis",
  "outcome": "Valve replaced through a catheter. Symptoms gone.",
  "takeaways": [
   "Angina, breathlessness and syncope on effort with a murmur to the neck: aortic stenosis.",
   "Aortic stenosis is heard in systole.",
   "At a stenosis velocity rises and pressure falls, turbulence makes a murmur."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Timing",
    "list": "valve",
    "q": "The murmur is between S1 and S2. Which valve lesions are heard there? Pick the one that fits him.",
    "ev": "Ejection murmur to the neck.",
    "hints": [
     "Systolic.",
     "Ejection.",
     "Right upper sternal edge.",
     "Spreads to the carotids.",
     "Left heart outflow."
    ],
    "key": 3,
    "why": "Aortic stenosis is a systolic ejection murmur at the right upper sternal edge, radiating to the neck.",
    "contenders": [
     [
      "Aortic stenosis",
      "Systolic, to the neck."
     ],
     [
      "Mitral regurgitation",
      "Systolic, to the axilla."
     ],
     [
      "Mitral stenosis",
      "Diastolic."
     ],
     [
      "Aortic regurgitation",
      "Diastolic."
     ]
    ],
    "src": [
     [
      "physio1-cardiac-cycle",
      "The cardiac cycle and cardiac output",
      1
     ]
    ],
    "answer": "Aortic stenosis"
   },
   {
    "id": "p",
    "label": "Physics",
    "list": "law",
    "q": "Blood speeds up through the narrow valve, its pressure falls and it becomes turbulent. Which principle links speed and pressure?",
    "ev": "Energy is conserved.",
    "hints": [
     "Energy conservation.",
     "ρgh + ½ρv² + P = constant.",
     "Velocity up.",
     "Pressure down.",
     "Turbulence makes the murmur."
    ],
    "key": 1,
    "why": "Bernoulli: at a stenosis velocity rises and pressure falls. The turbulence makes a murmur and a thrill.",
    "contenders": [
     [
      "Bernoulli's principle",
      "Speed and pressure."
     ],
     [
      "Poiseuille's law",
      "Laminar flow and radius."
     ],
     [
      "Laplace's law",
      "Wall tension."
     ],
     [
      "Henry's law",
      "Gas solubility."
     ]
    ],
    "src": [
     [
      "physics1-circulation",
      "Biophysics of the blood circulation",
      1
     ]
    ],
    "answer": "Bernoulli's principle"
   },
   {
    "id": "e",
    "label": "Echo",
    "list": "test",
    "q": "Which test measures the valve and gradient?",
    "ev": "Ultrasound of the heart.",
    "hints": [
     "Ultrasound.",
     "Valve area.",
     "Gradient by Doppler.",
     "Ventricle wall.",
     "No radiation."
    ],
    "key": 2,
    "why": "Echocardiography measures the valve area and, by Doppler, the pressure gradient.",
    "contenders": [
     [
      "Echocardiography",
      "Valve and gradient."
     ],
     [
      "ECG",
      "Hypertrophy only."
     ],
     [
      "Chest X-ray",
      "Calcification maybe."
     ],
     [
      "Troponin",
      "Damage."
     ]
    ],
    "src": [
     [
      "physio1-cardiac-cycle",
      "The cardiac cycle and cardiac output",
      1
     ]
    ],
    "answer": "Echocardiography",
    "enrich": "Echocardiography is beyond the slides."
   },
   {
    "id": "l",
    "label": "Load",
    "list": "cload",
    "q": "His ventricle pushes against the narrow valve. Which load rises and makes its wall thicken?",
    "ev": "The pressure the ventricle must overcome to eject.",
    "hints": [
     "After contraction starts.",
     "Pressure to overcome.",
     "Raised by the stenosis.",
     "Wall thickens.",
     "Concentric hypertrophy."
    ],
    "key": 1,
    "why": "Aortic stenosis raises afterload, the pressure the ventricle must overcome, so the wall thickens.",
    "contenders": [
     [
      "Afterload",
      "Pressure to overcome."
     ],
     [
      "Preload",
      "Filling."
     ],
     [
      "Contractility",
      "Force at a given preload."
     ],
     [
      "Heart rate",
      "Rate."
     ]
    ],
    "src": [
     [
      "physio1-cardiac-cycle",
      "The cardiac cycle and cardiac output",
      1
     ]
    ],
    "answer": "Afterload",
    "enrich": "Left ventricular hypertrophy is beyond the slides."
   },
   {
    "id": "d",
    "label": "Treatment",
    "list": "tx",
    "q": "Symptoms with a severe stenosis. Definitive treatment?",
    "ev": "Fix the valve itself.",
    "hints": [
     "Symptoms on effort.",
     "Severe on echo.",
     "Drugs do not open a valve.",
     "Surgery or catheter.",
     "Replace it."
    ],
    "key": 3,
    "why": "Symptomatic severe aortic stenosis needs valve replacement, by surgery or through a catheter.",
    "contenders": [
     [
      "Valve replacement",
      "Fixes the cause."
     ],
     [
      "Primary angioplasty",
      "Coronaries."
     ],
     [
      "Beta-blocker",
      "Can worsen it."
     ],
     [
      "Sublingual nitroglycerin",
      "Can drop pressure dangerously."
     ]
    ],
    "src": [
     [
      "physio1-cardiac-cycle",
      "The cardiac cycle and cardiac output",
      1
     ]
    ],
    "answer": "Valve replacement",
    "enrich": "Treatment of aortic stenosis is beyond the slides."
   }
  ],
  "n": 87
 },
 {
  "title": "Calf pain after 200 metres",
  "who": "Man, 67",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "76"
   ],
   [
    "BP",
    "152/88"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "97%"
   ],
   [
    "T",
    "36.6"
   ]
  ],
  "line": "Smoker, diabetic. A cramping pain in his right calf after walking 200 m, gone after a minute's rest. Cold, shiny skin, no hair on the shin, weak foot pulses.",
  "dx": "Peripheral artery disease with intermittent claudication",
  "outcome": "Stopped smoking, supervised walking, aspirin and a statin. Walking distance doubled.",
  "takeaways": [
   "Calf pain on walking relieved by rest: intermittent claudication.",
   "Poiseuille: flow depends on the radius to the fourth power.",
   "Halving the radius divides flow by 16."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Diagnosis?",
    "ev": "Pain comes back at the same distance.",
    "hints": [
     "Smoker, diabetic.",
     "Calf pain on walking.",
     "Rest relieves.",
     "Cold, hairless skin.",
     "Weak pulses."
    ],
    "key": 2,
    "why": "Exercise calf pain relieved by rest, with signs of poor perfusion: peripheral artery disease.",
    "contenders": [
     [
      "Peripheral artery disease",
      "Narrowed arteries."
     ],
     [
      "Coarctation of the aorta",
      "Young, high arm pressure."
     ],
     [
      "Tarui disease",
      "Young, metabolic cramps."
     ],
     [
      "Pulmonary embolism",
      "No."
     ]
    ],
    "src": [
     [
      "physics1-circulation",
      "Biophysics of the blood circulation",
      1
     ]
    ],
    "answer": "Peripheral artery disease",
    "enrich": "Claudication is beyond the slides."
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Simple bedside test?",
    "ev": "Compare ankle and arm pressures.",
    "hints": [
     "Doppler.",
     "Ankle pressure.",
     "Arm pressure.",
     "Ratio.",
     "Under 0.9 is abnormal."
    ],
    "key": 3,
    "why": "The ankle-brachial index compares ankle and arm pressures. Under 0.9 means arterial disease.",
    "contenders": [
     [
      "Ankle-brachial index",
      "Ratio."
     ],
     [
      "Arm and leg blood pressures",
      "The same idea without the ratio."
     ],
     [
      "ECG",
      "Heart."
     ],
     [
      "Blood count",
      "No."
     ]
    ],
    "src": [
     [
      "physics1-circulation",
      "Biophysics of the blood circulation",
      1
     ]
    ],
    "answer": "Ankle-brachial index",
    "enrich": "The ABI is beyond the slides."
   },
   {
    "id": "l",
    "label": "Law",
    "list": "law",
    "q": "His artery is half as wide. Which law says flow falls 16 times?",
    "ev": "Radius to the fourth power.",
    "hints": [
     "Laminar flow.",
     "Radius to the fourth.",
     "Halve r, flow /16.",
     "Viscosity and length too.",
     "Resistance = 8ηl/πr⁴."
    ],
    "key": 1,
    "why": "Poiseuille: flow is proportional to r⁴, so halving the radius divides flow by 16.",
    "contenders": [
     [
      "Poiseuille's law",
      "r⁴."
     ],
     [
      "Laplace's law",
      "Wall tension."
     ],
     [
      "Bernoulli's principle",
      "Velocity and pressure."
     ],
     [
      "Fick's law",
      "Diffusion."
     ]
    ],
    "src": [
     [
      "physics1-circulation",
      "Biophysics of the blood circulation",
      1
     ]
    ],
    "answer": "Poiseuille's law"
   },
   {
    "id": "w",
    "label": "Bruit",
    "list": "law",
    "q": "A whooshing bruit over his groin artery. Which principle explains it?",
    "ev": "Speed rises, pressure falls, flow turns turbulent.",
    "hints": [
     "Narrowing.",
     "Speed rises.",
     "Pressure falls.",
     "Turbulence.",
     "Audible."
    ],
    "key": 2,
    "why": "At a stenosis velocity rises and pressure falls (Bernoulli). The turbulence is heard as a bruit and felt as a thrill.",
    "contenders": [
     [
      "Bernoulli's principle",
      "Speed and pressure."
     ],
     [
      "Poiseuille's law",
      "Flow and radius."
     ],
     [
      "Laplace's law",
      "Wall tension."
     ],
     [
      "Henry's law",
      "Gas solubility."
     ]
    ],
    "src": [
     [
      "physics1-circulation",
      "Biophysics of the blood circulation",
      1
     ]
    ],
    "answer": "Bernoulli's principle"
   },
   {
    "id": "r",
    "label": "Drug",
    "list": "gdrug",
    "q": "Which antiplatelet drug?",
    "ev": "Low dose daily.",
    "hints": [
     "Antiplatelet.",
     "Low dose.",
     "Blocks COX.",
     "Less thromboxane.",
     "Prevents heart attack and stroke."
    ],
    "key": 1,
    "why": "Low-dose aspirin blocks platelet COX and thromboxane, cutting heart attacks and strokes.",
    "contenders": [
     [
      "Aspirin",
      "Antiplatelet."
     ],
     [
      "Heparin",
      "Injected, short-term."
     ],
     [
      "Ibuprofen",
      "Not protective."
     ],
     [
      "Paracetamol",
      "Pain only."
     ]
    ],
    "src": [
     [
      "hemato1-primary",
      "Primary haemostasis",
      1
     ]
    ],
    "answer": "Aspirin",
    "enrich": "Aspirin in PAD is beyond the slides."
   }
  ],
  "n": 88
 },
 {
  "title": "A lump in the neck for two months",
  "who": "Man, 22",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "88"
   ],
   [
    "BP",
    "118/74"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "37.6"
   ]
  ],
  "line": "A painless, firm lump on the side of his neck for two months, now 4 cm and matted, the skin over it a little purple. Night sweats, weight loss. His uncle has TB.",
  "dx": "Tuberculous cervical lymphadenitis",
  "outcome": "Biopsy showed caseating granulomas. Six months of anti-TB drugs.",
  "takeaways": [
   "A firm node over 3 cm for more than 4 to 6 weeks needs a biopsy.",
   "Matted nodes with purple skin and a TB contact: think TB.",
   "Granulomas with caseous necrosis are the hallmark."
  ],
  "stages": [
   {
    "id": "b",
    "label": "Next step",
    "list": "test",
    "q": "Which test now?",
    "ev": "It meets the criteria.",
    "hints": [
     "Over 3 cm.",
     "More than 4 to 6 weeks.",
     "Firm, matted.",
     "Systemic symptoms.",
     "Tissue needed."
    ],
    "key": 1,
    "why": "A node over 3 cm, lasting more than 4 to 6 weeks, or hard and fixed, needs a biopsy.",
    "contenders": [
     [
      "Lymph node biopsy",
      "Criteria met."
     ],
     [
      "Blood count",
      "Helpful, not diagnostic."
     ],
     [
      "Throat swab",
      "No."
     ],
     [
      "Monospot test",
      "Acute, younger."
     ]
    ],
    "src": [
     [
      "hemato1-lymphadenopathy",
      "Lymphadenopathy",
      1
     ]
    ],
    "answer": "Lymph node biopsy"
   },
   {
    "id": "h",
    "label": "Histology",
    "list": "necro",
    "q": "Granulomas with a cheesy centre. Which necrosis?",
    "ev": "Cheese-like.",
    "hints": [
     "Granuloma.",
     "Cheese-like.",
     "Amorphous centre.",
     "TB.",
     "Caseous."
    ],
    "key": 4,
    "why": "Caseous necrosis inside granulomas is the hallmark of tuberculosis.",
    "contenders": [
     [
      "Caseous necrosis",
      "TB."
     ],
     [
      "Coagulative necrosis",
      "Infarcts."
     ],
     [
      "Liquefactive necrosis",
      "Abscess, brain."
     ],
     [
      "Fat necrosis",
      "Pancreas, breast."
     ]
    ],
    "src": [
     [
      "bacterio1-mycobacteria",
      "Mycobacteria and tuberculosis",
      1
     ]
    ],
    "answer": "Caseous necrosis",
    "enrich": "Necrosis types are beyond the 1st-year slides."
   },
   {
    "id": "g",
    "label": "Germ",
    "list": "germ",
    "q": "Which germ?",
    "ev": "Acid-fast.",
    "hints": [
     "Acid-fast.",
     "Slow growing.",
     "Lives in macrophages.",
     "Blocks phagosome acidification.",
     "Granuloma."
    ],
    "key": 3,
    "why": "Mycobacterium tuberculosis blocks phagosome acidification and multiplies in macrophages. T cells wall it off in granulomas.",
    "contenders": [
     [
      "Mycobacterium tuberculosis",
      "Acid-fast."
     ],
     [
      "Staphylococcus aureus",
      "Hot abscess."
     ],
     [
      "Streptococcus pyogenes",
      "Acute."
     ],
     [
      "Haemophilus influenzae type b",
      "No."
     ]
    ],
    "src": [
     [
      "bacterio1-mycobacteria",
      "Mycobacteria and tuberculosis",
      1
     ]
    ],
    "answer": "Mycobacterium tuberculosis"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Diagnosis?",
    "ev": "Neck node, TB contact.",
    "hints": [
     "Neck node.",
     "Matted.",
     "Purple skin.",
     "Night sweats.",
     "TB contact."
    ],
    "key": 4,
    "why": "A matted neck node with caseating granulomas and a TB contact: tuberculous lymphadenitis.",
    "contenders": [
     [
      "Tuberculous lymphadenitis",
      "Nodal TB."
     ],
     [
      "Hodgkin lymphoma",
      "Reed-Sternberg cells, no caseation."
     ],
     [
      "Infectious mononucleosis",
      "Acute, sore throat."
     ],
     [
      "Chronic lymphocytic leukaemia",
      "Older, many nodes."
     ]
    ],
    "src": [
     [
      "bacterio1-mycobacteria",
      "Mycobacteria and tuberculosis",
      1
     ]
    ],
    "answer": "Tuberculous lymphadenitis",
    "enrich": "Nodal TB is beyond the slides."
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "abx",
    "q": "Treatment?",
    "ev": "Four drugs, then two.",
    "hints": [
     "Four drugs first.",
     "Two months.",
     "Then two drugs.",
     "Six months total.",
     "Same as lung TB."
    ],
    "key": 4,
    "why": "Rifampicin, isoniazid, pyrazinamide and ethambutol for two months, then rifampicin and isoniazid, six months in total.",
    "contenders": [
     [
      "Rifampicin, isoniazid, pyrazinamide, ethambutol",
      "Standard TB treatment."
     ],
     [
      "Isoniazid preventive therapy",
      "Latent TB only."
     ],
     [
      "Oral amoxicillin",
      "No."
     ],
     [
      "Oral azithromycin",
      "No."
     ]
    ],
    "src": [
     [
      "bacterio1-mycobacteria",
      "Mycobacteria and tuberculosis",
      1
     ]
    ],
    "answer": "Rifampicin, isoniazid, pyrazinamide, ethambutol"
   }
  ],
  "n": 89
 },
 {
  "title": "Fasting for five days",
  "who": "Woman, 30",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "104"
   ],
   [
    "BP",
    "108/68"
   ],
   [
    "RR",
    "24"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.6"
   ]
  ],
  "line": "On a hunger strike for five days, drinking only water. Nausea, weakness, a fruity smell on her breath, breathing deeply. Glucose 3.9 mmol/L. Not diabetic.",
  "dx": "Starvation ketoacidosis",
  "outcome": "IV glucose and slow refeeding with electrolytes watched. Recovered.",
  "takeaways": [
   "Ketosis with low or normal glucose after days without food: starvation ketoacidosis.",
   "The fasting liver turns acetyl-CoA from fatty acids into ketone bodies.",
   "Excess ketones lower the pH: metabolic acidosis."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which quick tests?",
    "ev": "Fruity breath.",
    "hints": [
     "Ketones.",
     "Glucose.",
     "Bedside.",
     "Urine or blood.",
     "Compare with DKA."
    ],
    "key": 0,
    "why": "Ketones high with low or normal glucose: starvation, not diabetic ketoacidosis.",
    "contenders": [
     [
      "Urine ketones and blood glucose",
      "Ketosis, low glucose."
     ],
     [
      "HbA1c",
      "Long-term glucose."
     ],
     [
      "TSH and FT4",
      "Thyroid."
     ],
     [
      "Troponin",
      "Heart."
     ]
    ],
    "src": [
     [
      "biochem1-lipid-metabolism",
      "Lipid metabolism",
      1
     ]
    ],
    "answer": "Urine ketones and blood glucose"
   },
   {
    "id": "k",
    "label": "Ketones",
    "list": "organ",
    "q": "Which organ makes the ketone bodies?",
    "ev": "In its mitochondria, from acetyl-CoA.",
    "hints": [
     "Fasting.",
     "Mitochondria.",
     "Acetyl-CoA from fatty acids.",
     "Cannot use them itself.",
     "Exports to brain and muscle."
    ],
    "key": 2,
    "why": "The fasting liver turns acetyl-CoA from fatty acid oxidation into ketone bodies in its mitochondria.",
    "contenders": [
     [
      "Liver",
      "Ketogenesis."
     ],
     [
      "Kidneys",
      "Excrete them."
     ],
     [
      "Lungs",
      "Exhale acetone."
     ],
     [
      "Bone",
      "No."
     ]
    ],
    "src": [
     [
      "biochem1-lipid-metabolism",
      "Lipid metabolism",
      1
     ]
    ],
    "answer": "Liver"
   },
   {
    "id": "g",
    "label": "Gas",
    "list": "gas",
    "q": "pH 7.30, low bicarbonate, low CO₂. Which disorder?",
    "ev": "She breathes deeply.",
    "hints": [
     "pH low.",
     "Bicarbonate low.",
     "CO₂ low.",
     "Deep breathing.",
     "Compensation."
    ],
    "key": 3,
    "why": "Ketones consume bicarbonate: metabolic acidosis, with deep breathing lowering CO₂ to compensate.",
    "contenders": [
     [
      "Metabolic acidosis with respiratory compensation",
      "Ketones."
     ],
     [
      "Acute respiratory alkalosis",
      "pH high."
     ],
     [
      "Metabolic alkalosis",
      "Vomiting."
     ],
     [
      "Normal blood gas",
      "No."
     ]
    ],
    "src": [
     [
      "biochem1-lipid-metabolism",
      "Lipid metabolism",
      1
     ],
     [
      "physics1-acid-base",
      "Acid-base balance",
      1
     ]
    ],
    "answer": "Metabolic acidosis with respiratory compensation"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Diagnosis?",
    "ev": "Not diabetic.",
    "hints": [
     "Fasting.",
     "Ketones.",
     "Normal-low glucose.",
     "Acidosis.",
     "Not diabetic."
    ],
    "key": 4,
    "why": "Ketoacidosis after days of fasting, glucose not high, no diabetes: starvation ketoacidosis.",
    "contenders": [
     [
      "Starvation ketoacidosis",
      "Fasting."
     ],
     [
      "Diabetic ketoacidosis",
      "Glucose high."
     ],
     [
      "Hypoglycaemia",
      "Glucose not that low."
     ],
     [
      "Gastroenteritis",
      "Diarrhoea."
     ]
    ],
    "src": [
     [
      "biochem1-lipid-metabolism",
      "Lipid metabolism",
      1
     ]
    ],
    "answer": "Starvation ketoacidosis",
    "enrich": "Starvation ketoacidosis as a named condition is beyond the slides, which say ketones rise in fasting."
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "edrug",
    "q": "What switches ketogenesis off?",
    "ev": "Glucose brings insulin back.",
    "hints": [
     "Glucose.",
     "Raises insulin.",
     "Insulin stops lipolysis.",
     "Ketones fall.",
     "Slow refeeding."
    ],
    "key": 1,
    "why": "Glucose raises insulin, which stops lipolysis and ketogenesis. After days of starvation, give thiamine first and refeed slowly, watching potassium and phosphate.",
    "contenders": [
     [
      "IV glucose",
      "Insulin returns."
     ],
     [
      "IV insulin",
      "Glucose not high, risk of hypoglycaemia."
     ],
     [
      "Saline bolus",
      "Helps volume, not ketones."
     ],
     [
      "Levothyroxine",
      "Thyroid."
     ]
    ],
    "src": [
     [
      "biochem1-lipid-metabolism",
      "Lipid metabolism",
      1
     ]
    ],
    "answer": "IV glucose"
   }
  ],
  "n": 90
 },
 {
  "title": "Red face, thick blood",
  "who": "Man, 62",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "84"
   ],
   [
    "BP",
    "146/90"
   ],
   [
    "RR",
    "18"
   ],
   [
    "SpO₂",
    "88%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Smoker with long-standing COPD. Headaches, a red face and blue lips. Haemoglobin 20 g/dL, haematocrit 60%.",
  "dx": "Secondary polycythaemia from chronic hypoxia, with hyperviscosity",
  "outcome": "Oxygen at home, smoking stopped, venesection when haematocrit stays very high.",
  "takeaways": [
   "A high haematocrit in a hypoxic smoker: secondary polycythaemia.",
   "Chronic hypoxia drives EPO and red cell production.",
   "Viscosity rises with haematocrit, so blood flows less easily."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test showed it?",
    "ev": "Haemoglobin and haematocrit.",
    "hints": [
     "Routine.",
     "Haemoglobin.",
     "Haematocrit.",
     "Red cell count.",
     "High here."
    ],
    "key": 1,
    "why": "The blood count shows a high haemoglobin and haematocrit.",
    "contenders": [
     [
      "Blood count",
      "High Hb."
     ],
     [
      "Liver tests",
      "No."
     ],
     [
      "Coagulation screen",
      "No."
     ],
     [
      "Reticulocyte count",
      "Not the key."
     ]
    ],
    "src": [
     [
      "hemato1-cbc",
      "The complete blood count",
      1
     ]
    ],
    "answer": "Blood count"
   },
   {
    "id": "h",
    "label": "Hormone",
    "list": "hormone",
    "q": "Which hormone drives it?",
    "ev": "From the kidneys when oxygen is low.",
    "hints": [
     "Kidney.",
     "Hypoxia triggers it.",
     "Marrow makes red cells.",
     "Glycoprotein.",
     "EPO."
    ],
    "key": 4,
    "why": "Chronic hypoxia makes the kidneys release erythropoietin, which drives red cell production.",
    "contenders": [
     [
      "Erythropoietin",
      "Kidney, hypoxia."
     ],
     [
      "Hepcidin",
      "Iron."
     ],
     [
      "Aldosterone",
      "Sodium."
     ],
     [
      "ADH",
      "Water."
     ]
    ],
    "src": [
     [
      "hemato1-haematopoiesis",
      "Haematopoiesis",
      1
     ]
    ],
    "answer": "Erythropoietin"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Diagnosis?",
    "ev": "Driven by low oxygen.",
    "hints": [
     "Hypoxic lung disease.",
     "High Hb.",
     "Red face.",
     "High EPO.",
     "Reactive."
    ],
    "key": 3,
    "why": "Red cells raised by hypoxia-driven EPO: secondary polycythaemia.",
    "contenders": [
     [
      "Secondary polycythaemia",
      "Reactive."
     ],
     [
      "Chronic lymphocytic leukaemia",
      "White cells."
     ],
     [
      "Cor pulmonale",
      "Possible too, right heart."
     ],
     [
      "Hereditary haemochromatosis",
      "Iron."
     ]
    ],
    "src": [
     [
      "hemato1-haematopoiesis",
      "Haematopoiesis",
      1
     ]
    ],
    "answer": "Secondary polycythaemia",
    "enrich": "Secondary polycythaemia is beyond the slides."
   },
   {
    "id": "v",
    "label": "Viscosity",
    "list": "visc",
    "q": "Why the headaches? Which factor raised his blood viscosity?",
    "ev": "η = ηplasma(1 + 2.6 Ht).",
    "hints": [
     "Red cells.",
     "Proportion of blood volume.",
     "60% here.",
     "In the viscosity formula.",
     "Thick blood flows slowly."
    ],
    "key": 2,
    "why": "Viscosity rises with haematocrit, so thick blood flows slowly and brain perfusion falls.",
    "contenders": [
     [
      "Haematocrit",
      "Main factor."
     ],
     [
      "Plasma proteins",
      "Myeloma, not here."
     ],
     [
      "Temperature",
      "Cold raises it."
     ],
     [
      "Platelet count",
      "Small effect."
     ]
    ],
    "src": [
     [
      "physics1-viscosity",
      "Viscosity applied to biological fluids",
      1
     ]
    ],
    "answer": "Haematocrit"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "edrug",
    "q": "Haematocrit stays very high with symptoms. What lowers it fast?",
    "ev": "Removing blood.",
    "hints": [
     "Removes red cells.",
     "Lowers viscosity.",
     "Through a vein.",
     "Repeated.",
     "Old treatment, still used."
    ],
    "key": 2,
    "why": "Venesection removes red cells and lowers viscosity.",
    "contenders": [
     [
      "Venesection",
      "Lowers haematocrit."
     ],
     [
      "100% oxygen",
      "Controlled long-term oxygen helps slowly. High-flow oxygen is unsafe with CO₂ retention."
     ],
     [
      "Saline bolus",
      "Dilutes briefly."
     ],
     [
      "IV hydrocortisone",
      "No."
     ]
    ],
    "src": [
     [
      "physics1-viscosity",
      "Viscosity applied to biological fluids",
      1
     ]
    ],
    "answer": "Venesection",
    "enrich": "Venesection is beyond the slides."
   }
  ],
  "n": 91
 }
]);
SINA.wardle.tracks.y2.cases = SINA.wardle.tracks.y2.cases.concat([
 {
  "title": "Can't finish a sentence",
  "who": "Woman, 23",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "128"
   ],
   [
    "BP",
    "126/78"
   ],
   [
    "RR",
    "32"
   ],
   [
    "SpO₂",
    "91%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "Breathless since last night after cleaning a dusty attic. Known asthma, she ran out of her inhalers a month ago.",
  "dx": "Acute asthma with life-threatening features, beginning to tire her",
  "outcome": "Nebulised salbutamol and ipratropium, oral steroids. Home on day 3 with a steroid inhaler and an action plan.",
  "takeaways": [
   "Wheeze plus speaking in words, not sentences: acute severe asthma.",
   "Early in an attack the PaCO₂ is low. A normal or rising PaCO₂ means she is tiring.",
   "Salbutamol relieves. An inhaled corticosteroid is what prevents the next attack."
  ],
  "stages": [
   {
    "id": "p",
    "label": "Presentation",
    "list": "dx",
    "q": "What is your leading diagnosis?",
    "ev": "She sits upright, gripping the bed. She answers in two or three words at a time.",
    "hints": [
     "Breathing out takes much longer than breathing in.",
     "You hear wheeze over both lungs, loudest on expiration.",
     "No fever, no sputum, no chest pain.",
     "Her symptoms come and go, worse at night and with dust.",
     "She has used a blue reliever inhaler since childhood."
    ],
    "key": 1,
    "why": "Episodic, reversible wheeze triggered by dust in a young known asthmatic: an acute asthma attack.",
    "contenders": [
     [
      "Asthma",
      "Expiratory wheeze, known triggers, young."
     ],
     [
      "Acute left heart failure",
      "Can wheeze, but no heart disease and no crackles."
     ],
     [
      "Pneumothorax",
      "Sudden, one-sided, silent side, no wheeze."
     ],
     [
      "Panic attack",
      "Fast breathing without wheeze or hypoxaemia."
     ]
    ],
    "src": [
     [
      "semio-resp-symptoms",
      "Respiratory clinical symptoms",
      2
     ],
     [
      "pharma-asthma",
      "Drugs for asthma and COPD",
      2
     ]
    ],
    "answer": "Asthma"
   },
   {
    "id": "g1",
    "label": "First gas",
    "list": "gas",
    "q": "Room air, on arrival. How do you read it?",
    "ev": "pH 7.48, PaCO₂ 30 mmHg, HCO₃⁻ 22 mmol/L, PaO₂ 64 mmHg.",
    "hints": [
     "The pH is high.",
     "PaCO₂ is low: she is blowing off CO₂.",
     "Bicarbonate is normal.",
     "No time yet for the kidneys to answer.",
     "Hypoxaemia and anxiety drive the fast breathing."
    ],
    "key": 1,
    "why": "High pH with low PaCO₂ and normal bicarbonate: acute respiratory alkalosis, the expected gas early in an asthma attack.",
    "contenders": [
     [
      "Acute respiratory alkalosis",
      "High pH, low PaCO₂, normal HCO₃⁻."
     ],
     [
      "Compensated respiratory alkalosis",
      "Needs days, with a low bicarbonate."
     ],
     [
      "Metabolic alkalosis",
      "Would need a high bicarbonate."
     ],
     [
      "Normal blood gas",
      "The pH and PaCO₂ are both off."
     ]
    ],
    "src": [
     [
      "biochem-acid-base",
      "Acid-base balance",
      2
     ],
     [
      "fa-respiratory",
      "Respiratory function: hypoxaemia and hypercapnia",
      2
     ]
    ],
    "answer": "Acute respiratory alkalosis"
   },
   {
    "id": "d",
    "label": "First drug",
    "list": "rdrug",
    "q": "Which drug do you give first?",
    "ev": "Oxygen is on. You need to open her airways now.",
    "hints": [
     "It acts within minutes.",
     "It relaxes bronchial smooth muscle.",
     "It works through β₂ receptors and cAMP.",
     "Given by nebuliser in a severe attack.",
     "The same drug as her blue inhaler."
    ],
    "key": 3,
    "why": "A short-acting β₂ agonist such as salbutamol is first line in an acute attack: fast bronchodilation through β₂ receptors.",
    "contenders": [
     [
      "Inhaled SABA",
      "Fast bronchodilator, first line."
     ],
     [
      "Inhaled corticosteroid",
      "Prevents attacks, too slow to relieve one."
     ],
     [
      "Montelukast",
      "Maintenance add-on, not for an attack."
     ],
     [
      "Omalizumab",
      "Injected biologic for severe allergic asthma, weeks to act."
     ]
    ],
    "src": [
     [
      "pharma-asthma",
      "Drugs for asthma and COPD",
      2
     ]
    ],
    "answer": "Inhaled SABA",
    "enrich": "Ipratropium is added in severe attacks, and steroids by mouth or IV shorten the attack."
   },
   {
    "id": "g2",
    "label": "Two hours later",
    "list": "gas",
    "q": "She is quieter and drowsy. New gas?",
    "ev": "pH 7.31, PaCO₂ 52 mmHg, HCO₃⁻ 25 mmol/L, PaO₂ 58 mmHg.",
    "hints": [
     "The pH has fallen below 7.35.",
     "PaCO₂ is now high.",
     "Bicarbonate is still normal.",
     "Her chest is quieter, with less wheeze.",
     "A tiring patient stops blowing off CO₂."
    ],
    "key": 4,
    "why": "Low pH, high PaCO₂, normal bicarbonate: acute respiratory acidosis. In asthma a rising PaCO₂ and a quiet chest mean exhaustion, a life-threatening sign.",
    "contenders": [
     [
      "Acute respiratory acidosis",
      "Low pH, high PaCO₂, normal HCO₃⁻."
     ],
     [
      "Compensated respiratory acidosis",
      "The bicarbonate would be high after days."
     ],
     [
      "Metabolic acidosis",
      "PaCO₂ would be low, not high."
     ],
     [
      "Normal blood gas",
      "A normal PaCO₂ is already worrying in an attack. This one is high."
     ]
    ],
    "src": [
     [
      "biochem-acid-base",
      "Acid-base balance",
      2
     ],
     [
      "fa-respiratory",
      "Respiratory function: hypoxaemia and hypercapnia",
      2
     ]
    ],
    "answer": "Acute respiratory acidosis",
    "enrich": "A silent chest is a sign of near-fatal asthma: too little air moves to make a wheeze."
   },
   {
    "id": "m",
    "label": "Going home",
    "list": "rdrug",
    "q": "Which regular treatment prevents the next attack?",
    "ev": "After three days she breathes easily. She asks for \"just a new blue inhaler\".",
    "hints": [
     "Her attacks come from airway inflammation.",
     "The reliever does nothing for the inflammation.",
     "It must be taken every day, even when well.",
     "It is inhaled, so few side effects reach the body.",
     "Budesonide or beclometasone."
    ],
    "key": 1,
    "why": "Asthma is an inflammatory disease. A daily inhaled corticosteroid controls the inflammation and prevents attacks. A reliever alone does not.",
    "contenders": [
     [
      "Inhaled corticosteroid",
      "Treats the inflammation, prevents attacks."
     ],
     [
      "Inhaled SABA",
      "Relief only, the problem she already has."
     ],
     [
      "LABA",
      "Never alone in asthma, always with an ICS."
     ],
     [
      "Theophylline",
      "Narrow window and many interactions, an add-on at best."
     ]
    ],
    "src": [
     [
      "pharma-asthma",
      "Drugs for asthma and COPD",
      2
     ]
    ],
    "answer": "Inhaled corticosteroid"
   }
  ],
  "n": 30
 },
 {
  "title": "Blue and swollen ankles",
  "who": "Man, 67",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "104"
   ],
   [
    "BP",
    "138/84"
   ],
   [
    "RR",
    "26"
   ],
   [
    "SpO₂",
    "86%"
   ],
   [
    "T",
    "37.6"
   ]
  ],
  "line": "Retired baker, 50 pack-years. Breathless for years, worse this week with more sputum, now green. His ankles have swollen.",
  "dx": "COPD with chronic hypercapnia and cor pulmonale",
  "outcome": "Controlled oxygen, bronchodilators, antibiotics and diuretics. Started on a long-acting bronchodilator and stop-smoking support.",
  "takeaways": [
   "Long smoking history, chronic sputum and breathlessness: COPD.",
   "A high PaCO₂ with a high bicarbonate and near-normal pH means the kidneys have had time to compensate.",
   "Swollen ankles, distended neck veins and a big liver in COPD: right heart failure from the lungs."
  ],
  "stages": [
   {
    "id": "p",
    "label": "Presentation",
    "list": "dx",
    "q": "What is the underlying disease?",
    "ev": "He coughs every morning and has done for years.",
    "hints": [
     "He has coughed up sputum most mornings for more than 3 months a year.",
     "Breathlessness has grown slowly over 10 years.",
     "He breathes out through pursed lips.",
     "Wheeze and quiet breath sounds on both sides.",
     "50 pack-years."
    ],
    "key": 4,
    "why": "A heavy smoker with chronic productive cough and slowly progressive breathlessness: COPD, now in an exacerbation.",
    "contenders": [
     [
      "COPD",
      "Smoker, chronic cough, progressive breathlessness."
     ],
     [
      "Asthma",
      "Starts young, episodic, reversible."
     ],
     [
      "Bronchiectasis",
      "Large daily volumes of purulent sputum from youth."
     ],
     [
      "Pulmonary fibrosis",
      "Dry cough and fine crackles, not wheeze."
     ]
    ],
    "src": [
     [
      "semio-resp-symptoms",
      "Respiratory clinical symptoms",
      2
     ]
    ],
    "answer": "COPD"
   },
   {
    "id": "e",
    "label": "Chest",
    "list": "syn",
    "q": "Which thoracic syndrome do you find?",
    "ev": "His chest is barrel-shaped. You percuss and listen.",
    "hints": [
     "Percussion is louder than normal on both sides.",
     "Fremitus is decreased on both sides.",
     "Breath sounds are faint everywhere.",
     "The liver dullness starts lower than usual.",
     "Air trapped in overinflated lungs."
    ],
    "key": 0,
    "why": "Bilateral hyperresonance with decreased fremitus and faint breath sounds: the emphysema (distension) syndrome.",
    "contenders": [
     [
      "Emphysema",
      "Hyperresonant, decreased fremitus, both sides."
     ],
     [
      "Pneumothorax",
      "Same signs, but on one side only."
     ],
     [
      "Consolidation",
      "Dull, increased fremitus, bronchial breathing."
     ],
     [
      "Pleural effusion",
      "Dull, abolished fremitus at a base."
     ]
    ],
    "src": [
     [
      "semio-resp-syndromes",
      "Thoracic syndromes",
      2
     ],
     [
      "semio-resp-exam",
      "Respiratory clinical examination",
      2
     ]
    ],
    "answer": "Emphysema"
   },
   {
    "id": "g",
    "label": "Blood gas",
    "list": "gas",
    "q": "This is the gas from his last clinic visit, when he was stable. How do you read it?",
    "ev": "pH 7.37, PaCO₂ 58 mmHg, HCO₃⁻ 32 mmol/L, PaO₂ 60 mmHg.",
    "hints": [
     "The pH is just inside the normal range.",
     "PaCO₂ is high.",
     "Bicarbonate is high too.",
     "The kidneys kept bicarbonate over days.",
     "The primary problem is in the lungs."
    ],
    "key": 3,
    "why": "High PaCO₂ with a high bicarbonate and a near-normal pH: chronic respiratory acidosis, compensated by the kidneys.",
    "contenders": [
     [
      "Compensated respiratory acidosis",
      "High PaCO₂, high HCO₃⁻, near-normal pH."
     ],
     [
      "Metabolic alkalosis with respiratory compensation",
      "The pH would lean alkaline, the bicarbonate rise first."
     ],
     [
      "Acute respiratory acidosis",
      "No time for the bicarbonate to rise."
     ],
     [
      "Mixed acidosis",
      "The bicarbonate would be low."
     ]
    ],
    "src": [
     [
      "biochem-acid-base",
      "Acid-base balance",
      2
     ],
     [
      "physio-renal-acidbase",
      "Renal physiology 6: acid-base balance",
      2
     ]
    ],
    "answer": "Compensated respiratory acidosis",
    "enrich": "This is why oxygen is given carefully in COPD, aiming for saturations of 88 to 92%."
   },
   {
    "id": "r",
    "label": "Ankles",
    "list": "dx",
    "q": "Why are his ankles swollen?",
    "ev": "His neck veins are distended to the jaw. The liver is enlarged and tender.",
    "hints": [
     "The oedema is soft and pits, on both legs.",
     "Pressing on the liver makes the neck veins rise more.",
     "No history of heart attack, normal blood pressure.",
     "Chronic hypoxia narrows the lung arteries.",
     "The right ventricle pumps into a high-pressure lung circuit."
    ],
    "key": 4,
    "why": "Right heart failure caused by lung disease: cor pulmonale. Hypoxic vasoconstriction raises lung artery pressure and the right ventricle fails.",
    "contenders": [
     [
      "Cor pulmonale",
      "Right heart failure from lung disease."
     ],
     [
      "Acute left heart failure",
      "Pulmonary oedema, orthopnoea, not this picture."
     ],
     [
      "Nephrotic syndrome",
      "Oedema with massive proteinuria, normal neck veins."
     ],
     [
      "Deep vein thrombosis",
      "One leg, not both, and no raised neck veins."
     ]
    ],
    "src": [
     [
      "semio-cv-rhf",
      "Right heart failure",
      2
     ]
    ],
    "answer": "Cor pulmonale"
   },
   {
    "id": "m",
    "label": "Long term",
    "list": "rdrug",
    "q": "Which regular bronchodilator do you start?",
    "ev": "He is stable and ready to go home.",
    "hints": [
     "It is taken once a day.",
     "It blocks the vagal tone on the bronchi.",
     "It acts on M3 receptors.",
     "Be careful with an enlarged prostate or glaucoma.",
     "Tiotropium."
    ],
    "key": 2,
    "why": "A long-acting muscarinic antagonist such as tiotropium is a first-choice maintenance bronchodilator in COPD. It blocks vagal bronchoconstriction.",
    "contenders": [
     [
      "LAMA",
      "Long-acting, once daily, M3 blockade."
     ],
     [
      "Inhaled SABA",
      "For relief only, not as maintenance."
     ],
     [
      "Omalizumab",
      "For severe allergic asthma, not COPD."
     ],
     [
      "Montelukast",
      "An asthma add-on, little role in COPD."
     ]
    ],
    "src": [
     [
      "pharma-asthma",
      "Drugs for asthma and COPD",
      2
     ]
    ],
    "answer": "LAMA"
   }
  ],
  "n": 31
 },
 {
  "title": "Six weeks of night sweats",
  "who": "Man, 31",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "96"
   ],
   [
    "BP",
    "118/72"
   ],
   [
    "RR",
    "20"
   ],
   [
    "SpO₂",
    "95%"
   ],
   [
    "T",
    "38.2"
   ]
  ],
  "line": "Construction worker from Casablanca. Coughing for six weeks, losing weight, soaking the sheets at night. His roommate had the same cough last year.",
  "dx": "Cavitary pulmonary tuberculosis with haemoptysis",
  "outcome": "Isolated and started on four-drug treatment. His roommate and family were screened.",
  "takeaways": [
   "Cough over 3 weeks, fever, sweats and weight loss: think tuberculosis.",
   "Three sputum samples for acid-fast bacilli, stained with Ziehl-Neelsen.",
   "Coughed-up blood is haemoptysis, not haematemesis: it comes from the airways."
  ],
  "stages": [
   {
    "id": "p",
    "label": "Presentation",
    "list": "dx",
    "q": "What is your leading diagnosis?",
    "ev": "He looks thin. His shirt hangs off him.",
    "hints": [
     "He has lost 8 kg.",
     "Evening fever and night sweats.",
     "The cough has lasted more than 3 weeks.",
     "A close contact had a long cough.",
     "The chest X-ray shows an upper lobe shadow with a hole in it."
    ],
    "key": 2,
    "why": "Chronic cough with fever, sweats and weight loss after a close contact, and an upper lobe cavity: pulmonary tuberculosis until proved otherwise.",
    "contenders": [
     [
      "Pulmonary tuberculosis",
      "Chronic cough, sweats, weight loss, upper lobe cavity."
     ],
     [
      "Lung cancer",
      "Weight loss too, but young, fever and a contact."
     ],
     [
      "Pneumonia",
      "Acute, days not weeks."
     ],
     [
      "Sarcoidosis",
      "Rarely fever and sweats like this. Hilar nodes, no cavity."
     ]
    ],
    "src": [
     [
      "semio-resp-symptoms",
      "Respiratory clinical symptoms",
      2
     ]
    ],
    "answer": "Pulmonary tuberculosis"
   },
   {
    "id": "e",
    "label": "Chest",
    "list": "syn",
    "q": "Over the right upper zone, which syndrome?",
    "ev": "You listen carefully over the shadow.",
    "hints": [
     "There is a small dull zone.",
     "Over it, a hollow, blowing sound.",
     "Like blowing across the neck of a bottle.",
     "Coarse crackles around it.",
     "Air inside a hole in the lung."
    ],
    "key": 2,
    "why": "A hollow, amphoric breath sound over a zone of lung: the cavity syndrome, here a tuberculous cavern.",
    "contenders": [
     [
      "Cavity",
      "Amphoric, hollow breath sound."
     ],
     [
      "Consolidation",
      "Bronchial breathing, no hollow sound."
     ],
     [
      "Pneumothorax",
      "Abolished breath sounds, hyperresonant."
     ],
     [
      "Atelectasis",
      "Dull and silent, trachea pulled."
     ]
    ],
    "src": [
     [
      "semio-resp-syndromes",
      "Thoracic syndromes",
      2
     ]
    ],
    "answer": "Cavity"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which first test looks for the germ?",
    "ev": "He coughs up thick sputum.",
    "hints": [
     "A sample from the lungs.",
     "Collected on three different mornings.",
     "A special stain, red bacilli on blue.",
     "The bacilli resist acid and alcohol.",
     "Culture follows but takes weeks."
    ],
    "key": 3,
    "why": "Microscopy of sputum with Ziehl-Neelsen staining shows acid-fast bacilli. Three samples raise the yield. Culture confirms later.",
    "contenders": [
     [
      "Sputum smear for AFB",
      "Fast, shows acid-fast bacilli."
     ],
     [
      "Blood cultures",
      "Mycobacteria are not looked for this way."
     ],
     [
      "Bronchoalveolar lavage",
      "Invasive, only if sputum is negative."
     ],
     [
      "Chest CT",
      "Shows lesions, cannot name the germ."
     ]
    ],
    "src": [
     [
      "semio-resp-symptoms",
      "Respiratory clinical symptoms",
      2
     ],
     [
      "bacterio1-mycobacteria",
      "Mycobacteria and tuberculosis",
      1
     ]
    ],
    "answer": "Sputum smear for AFB"
   },
   {
    "id": "g",
    "label": "Germ",
    "list": "germ",
    "q": "The smear is positive. Which germ?",
    "ev": "Thin red rods on a blue background.",
    "hints": [
     "It keeps the red stain after acid and alcohol.",
     "Its wall is rich in mycolic acids.",
     "It grows very slowly.",
     "Spread by droplet nuclei in the air.",
     "Koch's bacillus."
    ],
    "key": 1,
    "why": "Acid-fast, slow-growing, airborne: Mycobacterium tuberculosis.",
    "contenders": [
     [
      "Mycobacterium tuberculosis",
      "Acid-fast, airborne."
     ],
     [
      "Streptococcus pneumoniae",
      "Gram-positive diplococcus, acute pneumonia."
     ],
     [
      "Staphylococcus aureus",
      "Can cavitate, but Gram-positive clusters."
     ],
     [
      "Haemophilus influenzae type b",
      "Gram-negative coccobacillus."
     ]
    ],
    "src": [
     [
      "bacterio1-mycobacteria",
      "Mycobacteria and tuberculosis",
      1
     ]
    ],
    "answer": "Mycobacterium tuberculosis"
   },
   {
    "id": "b",
    "label": "Day 2",
    "list": "bleed",
    "q": "He coughs up bright red blood. What kind of bleeding?",
    "ev": "About a cupful, frothy and bright red.",
    "hints": [
     "It came with coughing, not vomiting.",
     "It is frothy, mixed with air.",
     "It is alkaline, not acid.",
     "No black stools, no nausea.",
     "It comes from the lungs."
    ],
    "key": 4,
    "why": "Blood coughed up, frothy and bright red, in a patient with lung disease: haemoptysis.",
    "contenders": [
     [
      "Haemoptysis",
      "Coughed up, frothy, from the airways."
     ],
     [
      "Upper GI bleeding",
      "Vomited, dark or coffee-ground, with melaena."
     ],
     [
      "Swallowed epistaxis",
      "Blood from the nose, seen at the back of the throat."
     ],
     [
      "Gum bleeding",
      "Small amounts mixed with saliva."
     ]
    ],
    "src": [
     [
      "semio-gi-bleeding",
      "Gastrointestinal bleeding",
      2
     ],
     [
      "semio-resp-symptoms",
      "Respiratory clinical symptoms",
      2
     ]
    ],
    "answer": "Haemoptysis"
   }
  ],
  "n": 32
 },
 {
  "title": "A droopy eyelid and a painful shoulder",
  "who": "Man, 58",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "84"
   ],
   [
    "BP",
    "142/86"
   ],
   [
    "RR",
    "18"
   ],
   [
    "SpO₂",
    "95%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Smoker, 40 pack-years. Right shoulder pain for three months, now running down the inside of his arm. His wife noticed his right eyelid droops.",
  "dx": "Pancoast tumour of the right apex, then a malignant pleural effusion",
  "outcome": "Biopsy showed squamous cell carcinoma. The effusion was drained and the pleura sealed, then palliative chemotherapy.",
  "takeaways": [
   "Shoulder pain, ulnar-side arm pain and Horner syndrome in a smoker: a tumour at the lung apex.",
   "Horner: miosis, ptosis, enophthalmos and less sweating, on the same side.",
   "A bloody exudate in a smoker with lung cancer: a malignant effusion."
  ],
  "stages": [
   {
    "id": "p",
    "label": "Presentation",
    "list": "dx",
    "q": "What is your leading diagnosis?",
    "ev": "The pain wakes him at night and painkillers barely help.",
    "hints": [
     "The pain runs along the inner arm to the little finger.",
     "The small muscles of his right hand are weak.",
     "His right pupil is smaller than the left.",
     "Weight loss of 6 kg.",
     "The chest X-ray shows a shadow at the very top of the right lung."
    ],
    "key": 4,
    "why": "A tumour at the lung apex invades the lower brachial plexus (C8, T1) and the sympathetic chain: shoulder and arm pain, hand weakness and Horner syndrome.",
    "contenders": [
     [
      "Pancoast tumour",
      "Apical tumour, plexus and sympathetic chain."
     ],
     [
      "Pulmonary tuberculosis",
      "Also apical, but fever and sweats, not plexus pain."
     ],
     [
      "Superior vena cava syndrome",
      "Swollen face and neck, dilated chest veins."
     ],
     [
      "Costochondritis",
      "Local chest wall pain, no neurological signs."
     ]
    ],
    "src": [
     [
      "semio-resp-syndromes",
      "Thoracic syndromes",
      2
     ],
     [
      "semio-resp-exam",
      "Respiratory clinical examination",
      2
     ]
    ],
    "answer": "Pancoast tumour"
   },
   {
    "id": "l",
    "label": "The eye",
    "list": "lesion",
    "q": "Small pupil, drooping lid, sunken eye. What is this?",
    "ev": "The right side of his forehead stays dry when he sweats.",
    "hints": [
     "Miosis on the right.",
     "Mild ptosis, lifted fully when he looks up.",
     "The eye looks sunken.",
     "Less sweating on the same side of the face.",
     "A sympathetic pathway is cut."
    ],
    "key": 4,
    "why": "Miosis, ptosis, enophthalmos and anhidrosis on one side: Horner syndrome, from a lesion of the sympathetic chain at the apex.",
    "contenders": [
     [
      "Horner syndrome",
      "Sympathetic loss: miosis, ptosis, anhidrosis."
     ],
     [
      "Oculomotor nerve palsy",
      "Large pupil, complete ptosis, eye down and out."
     ],
     [
      "Abducens nerve palsy",
      "Eye can't look out, pupil normal."
     ],
     [
      "Peripheral facial palsy",
      "The eye can't close, no miosis."
     ]
    ],
    "src": [
     [
      "semio-resp-exam",
      "Respiratory clinical examination",
      2
     ],
     [
      "anat3-eye-innervation",
      "Motor and sensory innervation of the eye and its appendages",
      2
     ]
    ],
    "answer": "Horner syndrome"
   },
   {
    "id": "t",
    "label": "Imaging",
    "list": "test",
    "q": "Which first test maps the tumour and stages it?",
    "ev": "The X-ray shadow is irregular.",
    "hints": [
     "Cross-sectional imaging of the chest.",
     "Shows the ribs, vertebrae and vessels nearby.",
     "Guides a needle biopsy.",
     "Stages lymph nodes in the mediastinum.",
     "Uses iodine contrast."
    ],
    "key": 1,
    "why": "CT of the chest shows the tumour, its invasion of ribs and vertebrae, the nodes, and guides biopsy.",
    "contenders": [
     [
      "Chest CT",
      "Maps the tumour and nodes."
     ],
     [
      "Bronchoalveolar lavage",
      "Samples the airways, does not map an apical mass."
     ],
     [
      "Echocardiography",
      "Looks at the heart."
     ],
     [
      "Sputum smear for AFB",
      "For tuberculosis."
     ]
    ],
    "src": [
     [
      "semio-resp-syndromes",
      "Thoracic syndromes",
      2
     ]
    ],
    "answer": "Chest CT"
   },
   {
    "id": "e",
    "label": "Two months later",
    "list": "syn",
    "q": "He is more breathless. Which syndrome at the right base?",
    "ev": "You examine his back.",
    "hints": [
     "The right base is stony dull.",
     "Fremitus is abolished there.",
     "Breath sounds are abolished there.",
     "Above the dull zone, a band of bronchial breathing.",
     "Fluid between the two pleural layers."
    ],
    "key": 0,
    "why": "Stony dullness with abolished fremitus and breath sounds at a base: pleural effusion.",
    "contenders": [
     [
      "Pleural effusion",
      "Dull, abolished fremitus and sounds."
     ],
     [
      "Consolidation",
      "Fremitus increased, not abolished."
     ],
     [
      "Atelectasis",
      "Trachea pulled toward it."
     ],
     [
      "Pneumothorax",
      "Hyperresonant, not dull."
     ]
    ],
    "src": [
     [
      "semio-resp-syndromes",
      "Thoracic syndromes",
      2
     ]
    ],
    "answer": "Pleural effusion"
   },
   {
    "id": "f",
    "label": "The fluid",
    "list": "dx",
    "q": "The tap gives bloody fluid, protein 38 g/L. What is the effusion?",
    "ev": "Cytology is sent.",
    "hints": [
     "The fluid is an exudate: protein over 30 g/L.",
     "It is bloody, not clear.",
     "No fever, no pus.",
     "A known lung cancer on the same side.",
     "Cytology shows malignant cells."
    ],
    "key": 4,
    "why": "A bloody exudate on the side of a known lung cancer, with malignant cells: a malignant pleural effusion.",
    "contenders": [
     [
      "Malignant pleural effusion",
      "Bloody exudate, malignant cells."
     ],
     [
      "Transudative pleural effusion",
      "Albumin under 30 g/L, clear fluid."
     ],
     [
      "Empyema",
      "Pus, fever, low glucose."
     ],
     [
      "Tuberculous pleurisy",
      "Lymphocytic exudate, fever, younger."
     ]
    ],
    "src": [
     [
      "semio-resp-syndromes",
      "Thoracic syndromes",
      2
     ]
    ],
    "answer": "Malignant pleural effusion",
    "enrich": "Lung cancer and metastases are among the commonest causes of a bloody exudate."
   }
  ],
  "n": 33
 },
 {
  "title": "Fever after the dentist",
  "who": "Man, 46",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "108"
   ],
   [
    "BP",
    "118/62"
   ],
   [
    "RR",
    "20"
   ],
   [
    "SpO₂",
    "97%"
   ],
   [
    "T",
    "38.6"
   ]
  ],
  "line": "Known mitral valve prolapse with a leak. Three weeks of fever, sweats and tiredness. A tooth was pulled five weeks ago, without antibiotics.",
  "dx": "Streptococcal infective endocarditis of the mitral valve",
  "outcome": "Four weeks of IV antibiotics. The valve was repaired later. Dental cover before future procedures.",
  "takeaways": [
   "Fever plus a murmur is endocarditis until proven otherwise.",
   "Blood cultures before any antibiotic, then echocardiography.",
   "After dental work: oral streptococci."
  ],
  "stages": [
   {
    "id": "p",
    "label": "Presentation",
    "list": "dx",
    "q": "What is your leading diagnosis?",
    "ev": "You examine his hands and eyes.",
    "hints": [
     "A murmur at the apex, louder than at his last check-up.",
     "Small painful red nodules on two fingertips.",
     "Flat painless red spots on his palms.",
     "Thin dark lines under the nails.",
     "Fever for three weeks on an abnormal valve."
    ],
    "key": 4,
    "why": "Prolonged fever on a known valve disease with Osler nodes, Janeway lesions and splinter haemorrhages: infective endocarditis.",
    "contenders": [
     [
      "Infective endocarditis",
      "Fever, valve disease, Osler and Janeway lesions."
     ],
     [
      "Rheumatic fever",
      "Follows a sore throat, joint pain, younger."
     ],
     [
      "Myocarditis",
      "Viral illness, heart failure, no skin lesions."
     ],
     [
      "Pulmonary tuberculosis",
      "Fever and sweats, but cough and no valve signs."
     ]
    ],
    "src": [
     [
      "semio-cv-intro",
      "Cardiovascular semiology: introduction",
      2
     ]
    ],
    "answer": "Infective endocarditis"
   },
   {
    "id": "t1",
    "label": "First test",
    "list": "test",
    "q": "What do you do before any antibiotic?",
    "ev": "He has had no antibiotics so far.",
    "hints": [
     "The bacteria are in the blood.",
     "Several samples, taken at different times.",
     "From different veins.",
     "Before antibiotics, or they turn negative.",
     "They name the germ and its sensitivities."
    ],
    "key": 3,
    "why": "Endocarditis is a continuous bacteraemia. Three sets of blood cultures before antibiotics identify the germ.",
    "contenders": [
     [
      "Blood cultures",
      "Find the germ before antibiotics."
     ],
     [
      "Echocardiography",
      "Needed too, but cultures come first."
     ],
     [
      "Troponin",
      "For myocardial injury."
     ],
     [
      "Lumbar puncture",
      "For meningitis."
     ]
    ],
    "src": [
     [
      "semio-cv-intro",
      "Cardiovascular semiology: introduction",
      2
     ]
    ],
    "answer": "Blood cultures"
   },
   {
    "id": "t2",
    "label": "Second test",
    "list": "test",
    "q": "Which test shows the infected valve?",
    "ev": "Cultures are growing.",
    "hints": [
     "Looks for vegetations on the valves.",
     "Measures the leak.",
     "Better through the oesophagus.",
     "Ultrasound of the heart.",
     "No radiation."
    ],
    "key": 0,
    "why": "Echocardiography shows vegetations and valve damage. The transoesophageal route sees small vegetations best.",
    "contenders": [
     [
      "Echocardiography",
      "Shows vegetations."
     ],
     [
      "Chest X-ray",
      "Shows heart size, not vegetations."
     ],
     [
      "ECG",
      "Rhythm and conduction, not valves."
     ],
     [
      "Chest CT",
      "Not the first test for valves."
     ]
    ],
    "src": [
     [
      "infect-prolonged-fever",
      "Prolonged fever (fever of unknown origin)",
      2
     ],
     [
      "semio-cv-intro",
      "Cardiovascular semiology: introduction",
      2
     ]
    ],
    "answer": "Echocardiography"
   },
   {
    "id": "g",
    "label": "Germ",
    "list": "germ",
    "q": "All cultures grow the same germ. Which one, after a tooth extraction?",
    "ev": "Gram stain of the culture.",
    "hints": [
     "Gram-positive.",
     "Cocci in chains.",
     "Lives normally in the mouth.",
     "Enters the blood when gums bleed.",
     "Alpha-haemolytic."
    ],
    "key": 3,
    "why": "Oral alpha-haemolytic streptococci enter the blood during dental work and settle on damaged valves: the classic cause of subacute endocarditis.",
    "contenders": [
     [
      "Viridans streptococci",
      "Mouth flora, dental work, subacute."
     ],
     [
      "Staphylococcus aureus",
      "Clusters, skin, acute and destructive."
     ],
     [
      "Streptococcus pneumoniae",
      "Diplococci, pneumonia and meningitis."
     ],
     [
      "Escherichia coli",
      "Gram-negative bacillus, urinary or gut source."
     ]
    ],
    "src": [
     [
      "bacterio1-pneumoniae",
      "Streptococcus pneumoniae",
      1
     ],
     [
      "semio-cv-intro",
      "Cardiovascular semiology: introduction",
      2
     ]
    ],
    "answer": "Viridans streptococci",
    "enrich": "Viridans streptococci are the classic cause of endocarditis after dental work."
   },
   {
    "id": "a",
    "label": "Antibiotics",
    "list": "abx",
    "q": "Which IV regimen do you start?",
    "ev": "The strep is sensitive to penicillin.",
    "hints": [
     "Bactericidal drugs, given IV.",
     "For weeks, not days.",
     "A penicillin.",
     "An aminoglycoside can shorten the course.",
     "Two drugs."
    ],
    "key": 3,
    "why": "Streptococcal endocarditis: IV amoxicillin or penicillin G for four weeks, or two weeks combined with gentamicin in uncomplicated cases.",
    "contenders": [
     [
      "IV amoxicillin + gentamicin",
      "Bactericidal, synergic, IV."
     ],
     [
      "Oral amoxicillin",
      "Oral and too weak for a vegetation."
     ],
     [
      "IV vancomycin",
      "For penicillin allergy or resistant staph."
     ],
     [
      "Oral azithromycin",
      "A macrolide for atypical pneumonia."
     ]
    ],
    "src": [
     [
      "infect-atb-principles",
      "Principles of antibiotic therapy",
      2
     ],
     [
      "bacterio1-antibiotics",
      "Antibiotics",
      1
     ]
    ],
    "answer": "IV amoxicillin + gentamicin",
    "enrich": "Vegetations are hard for antibiotics to reach, so treatment is long, IV and bactericidal."
   }
  ],
  "n": 34
 },
 {
  "title": "Pain on the stairs",
  "who": "Woman, 62",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "78"
   ],
   [
    "BP",
    "148/90"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Type 2 diabetes, high cholesterol, ex-smoker. For two months, a tight chest when she climbs to her third-floor flat. It stops when she rests.",
  "dx": "Stable angina, then an acute coronary syndrome",
  "outcome": "Angiography showed a tight left anterior descending stenosis. She had a stent. Now on aspirin, a statin and a beta-blocker.",
  "takeaways": [
   "Chest pain on effort, relieved by rest in under 10 minutes: stable angina.",
   "A stress test brings out the ischaemia the resting ECG hides.",
   "Pain at rest lasting over 20 minutes: no longer stable."
  ],
  "stages": [
   {
    "id": "p",
    "label": "Presentation",
    "list": "dx",
    "q": "What is your diagnosis?",
    "ev": "Her resting ECG is normal.",
    "hints": [
     "A heavy weight on the chest, not a stab.",
     "It comes with effort and cold.",
     "It stops within 5 minutes of rest.",
     "It eases with a nitrate spray under the tongue.",
     "Several risk factors for atheroma."
    ],
    "key": 2,
    "why": "Constrictive chest pain brought on by effort and relieved by rest or nitrates, unchanged for weeks: stable angina.",
    "contenders": [
     [
      "Stable angina",
      "Effort, relieved by rest, stable pattern."
     ],
     [
      "Acute coronary syndrome",
      "Pain at rest, longer, worsening."
     ],
     [
      "Gastro-oesophageal reflux",
      "Burning after meals, lying down."
     ],
     [
      "Costochondritis",
      "Pain pressing on the chest wall."
     ]
    ],
    "src": [
     [
      "semio-cv-angina",
      "Angina pectoris",
      2
     ]
    ],
    "answer": "Stable angina"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "tx",
    "q": "Her resting ECG is normal. Which test next?",
    "ev": "You need to see the ischaemia.",
    "hints": [
     "The ECG is normal at rest.",
     "The ischaemia only shows when demand rises.",
     "She walks on a treadmill.",
     "You watch the ST segments.",
     "Stopped if she has pain or ST depression."
    ],
    "key": 3,
    "why": "A normal resting ECG does not exclude angina. An exercise stress test raises demand and brings out ST depression.",
    "contenders": [
     [
      "Stress test",
      "Brings out effort ischaemia."
     ],
     [
      "Repeat troponin",
      "For a suspected infarct, not stable angina."
     ],
     [
      "Primary angioplasty",
      "For a STEMI, not a first test."
     ],
     [
      "Abdominal ultrasound",
      "Wrong organ."
     ]
    ],
    "src": [
     [
      "semio-cv-angina",
      "Angina pectoris",
      2
     ]
    ],
    "answer": "Stress test"
   },
   {
    "id": "r",
    "label": "Relief",
    "list": "tx",
    "q": "What do you give her for the pain when it comes?",
    "ev": "The test was positive at a moderate workload.",
    "hints": [
     "It works in 1 to 2 minutes.",
     "Dilates veins and lowers preload.",
     "Can cause headache.",
     "Under the tongue.",
     "Take it before a known effort, too."
    ],
    "key": 3,
    "why": "Sublingual nitroglycerin relieves an attack in minutes by lowering preload and dilating coronary arteries.",
    "contenders": [
     [
      "Sublingual nitroglycerin",
      "Fast relief of an attack."
     ],
     [
      "Beta-blocker",
      "Prevents attacks, does not stop one."
     ],
     [
      "Thrombolysis",
      "Only for a STEMI."
     ],
     [
      "Heparin alone",
      "For acute coronary syndromes."
     ]
    ],
    "src": [
     [
      "semio-cv-angina",
      "Angina pectoris",
      2
     ]
    ],
    "answer": "Sublingual nitroglycerin"
   },
   {
    "id": "m",
    "label": "Prevention",
    "list": "tx",
    "q": "Which drug lowers how often attacks come?",
    "ev": "She wants fewer attacks.",
    "hints": [
     "It slows the heart.",
     "It lowers myocardial oxygen demand.",
     "It lengthens diastole, when the coronaries fill.",
     "Avoid in asthma.",
     "Bisoprolol."
    ],
    "key": 3,
    "why": "A beta-blocker slows the heart and lowers oxygen demand, so attacks come less often. It is first line for preventing angina.",
    "contenders": [
     [
      "Beta-blocker",
      "Lowers demand, prevents attacks."
     ],
     [
      "Sublingual nitroglycerin",
      "Relief, not prevention."
     ],
     [
      "Observation on the ward",
      "She needs treatment, not a bed."
     ],
     [
      "Coronary bypass",
      "For multivessel or left main disease."
     ]
    ],
    "src": [
     [
      "semio-cv-angina",
      "Angina pectoris",
      2
     ]
    ],
    "answer": "Beta-blocker"
   },
   {
    "id": "a",
    "label": "Three weeks later",
    "list": "dx",
    "q": "Pain at rest for 40 minutes this morning. What now?",
    "ev": "Her ECG shows ST depression in V2 to V5. The first troponin is high.",
    "hints": [
     "The pain came at rest.",
     "It lasted more than 20 minutes.",
     "Nitrate did not relieve it.",
     "ST depression, not elevation.",
     "Troponin is rising."
    ],
    "key": 4,
    "why": "Rest pain over 20 minutes with ST depression and a rising troponin: an acute coronary syndrome without ST elevation.",
    "contenders": [
     [
      "Acute coronary syndrome",
      "Rest pain, ST changes, troponin."
     ],
     [
      "Stable angina",
      "Effort only, brief."
     ],
     [
      "Prinzmetal angina",
      "Rest pain with transient ST elevation, normal troponin."
     ],
     [
      "Acute pericarditis",
      "Pain changes with position and breathing."
     ]
    ],
    "src": [
     [
      "semio-cv-angina",
      "Angina pectoris",
      2
     ],
     [
      "biochem-cardiac",
      "Cardiac biochemical exploration",
      2
     ]
    ],
    "answer": "Acute coronary syndrome"
   }
  ],
  "n": 35
 },
 {
  "title": "Tearing pain into the back",
  "who": "Man, 59",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "112"
   ],
   [
    "BP",
    "182/96"
   ],
   [
    "RR",
    "24"
   ],
   [
    "SpO₂",
    "96%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Long-standing hypertension, poorly treated. Sudden, tearing pain in the chest twenty minutes ago, now between his shoulder blades.",
  "dx": "Type A aortic dissection with cardiac tamponade",
  "outcome": "Emergency surgery replaced the ascending aorta. He survived.",
  "takeaways": [
   "Sudden tearing pain moving to the back, with unequal arm pressures: aortic dissection.",
   "Thrombolysis or anticoagulation can kill a patient with a dissection.",
   "Low BP, distended neck veins and muffled heart sounds: tamponade."
  ],
  "stages": [
   {
    "id": "p",
    "label": "Presentation",
    "list": "dx",
    "q": "What is your leading diagnosis?",
    "ev": "He says it felt like something ripped inside.",
    "hints": [
     "Pain was maximal from the very first second.",
     "It moved from the chest to the back.",
     "The two arms give very different blood pressures.",
     "A soft murmur of aortic regurgitation.",
     "The ECG shows no ST elevation."
    ],
    "key": 2,
    "why": "Sudden tearing pain at its peak from the start, migrating to the back, with a pressure difference between the arms: aortic dissection.",
    "contenders": [
     [
      "Aortic dissection",
      "Tearing, migrating, unequal arm pressures."
     ],
     [
      "Acute coronary syndrome",
      "Pain builds up, no arm difference, ECG changes."
     ],
     [
      "Pulmonary embolism",
      "Breathlessness and pleuritic pain."
     ],
     [
      "Oesophageal rupture",
      "After vomiting, with air in the neck."
     ]
    ],
    "src": [
     [
      "semio-resp-symptoms",
      "Respiratory clinical symptoms",
      2
     ],
     [
      "pathanat-vascular",
      "Vascular pathology: haemodynamics and oedema",
      2
     ]
    ],
    "answer": "Aortic dissection"
   },
   {
    "id": "t",
    "label": "Imaging",
    "list": "test",
    "q": "Which test confirms it now?",
    "ev": "He is stable enough to move.",
    "hints": [
     "Contrast-enhanced imaging.",
     "Shows the two lumens and the flap.",
     "Tells you if the ascending aorta is involved.",
     "Fast, available at night.",
     "CT angiography of the thoracic aorta."
    ],
    "key": 4,
    "why": "CT angiography shows the intimal flap and the true and false lumens, and whether the ascending aorta is involved.",
    "contenders": [
     [
      "Chest CT",
      "Shows the flap and extent."
     ],
     [
      "Troponin",
      "Would not show the aorta."
     ],
     [
      "Chest X-ray",
      "May show a wide mediastinum, not enough."
     ],
     [
      "Upper GI endoscopy",
      "Wrong organ."
     ]
    ],
    "src": [
     [
      "semio-resp-syndromes",
      "Thoracic syndromes",
      2
     ]
    ],
    "answer": "Chest CT"
   },
   {
    "id": "x",
    "label": "Danger",
    "list": "tx",
    "q": "A colleague suggests treating a heart attack. Which treatment could kill him?",
    "ev": "The ECG now shows small ST changes inferiorly.",
    "hints": [
     "It dissolves clots everywhere.",
     "The false lumen would bleed freely.",
     "It is the right drug for a STEMI.",
     "Given IV.",
     "Alteplase."
    ],
    "key": 4,
    "why": "Thrombolysis in an aortic dissection causes catastrophic bleeding. A dissection must be excluded before treating chest pain as an infarct.",
    "contenders": [
     [
      "Thrombolysis",
      "Bleeding into the dissection."
     ],
     [
      "Beta-blocker",
      "Actually helpful: lowers pressure and shear."
     ],
     [
      "Echocardiography",
      "A useful test, not a treatment risk."
     ],
     [
      "Observation on the ward",
      "Too little, but not the killer here."
     ]
    ],
    "src": [
     [
      "fa-cardiovascular",
      "Cardiovascular function: shock",
      2
     ],
     [
      "term1-cardio",
      "Cardiovascular system terminology",
      1
     ]
    ],
    "answer": "Thrombolysis"
   },
   {
    "id": "c",
    "label": "Collapse",
    "list": "dx",
    "q": "BP falls to 78/50. His neck veins are distended. What happened?",
    "ev": "Heart sounds are now faint.",
    "hints": [
     "Low blood pressure.",
     "Distended neck veins.",
     "Muffled heart sounds.",
     "The systolic pressure drops more than 10 mmHg on breathing in.",
     "Blood around the heart."
    ],
    "key": 3,
    "why": "Hypotension, raised neck veins and muffled heart sounds (Beck triad) with pulsus paradoxus: tamponade, blood from the dissection filling the pericardium.",
    "contenders": [
     [
      "Cardiac tamponade",
      "Beck triad, pulsus paradoxus."
     ],
     [
      "Tension pneumothorax",
      "Hyperresonant side, deviated trachea."
     ],
     [
      "Acute left heart failure",
      "Crackles and pink froth."
     ],
     [
      "Hypovolaemic shock",
      "Neck veins flat."
     ]
    ],
    "src": [
     [
      "semio-cv-revision",
      "Cardiovascular revision",
      2
     ],
     [
      "fa-cardiovascular",
      "Cardiovascular function: shock",
      2
     ]
    ],
    "answer": "Cardiac tamponade"
   },
   {
    "id": "s",
    "label": "Shock",
    "list": "shock",
    "q": "What type of shock is this?",
    "ev": "The heart is squeezed from outside.",
    "hints": [
     "The pump itself is healthy.",
     "Filling is blocked.",
     "Neck veins are distended.",
     "Same family as a tension pneumothorax.",
     "Relieved by draining the pericardium."
    ],
    "key": 4,
    "why": "Tamponade blocks filling of the heart: obstructive shock, with distended neck veins.",
    "contenders": [
     [
      "Obstructive shock",
      "Filling blocked, distended veins."
     ],
     [
      "Cardiogenic shock",
      "The pump muscle fails."
     ],
     [
      "Haemorrhagic shock",
      "Blood loss, flat veins."
     ],
     [
      "Distributive shock",
      "Vasodilation, warm, flat veins."
     ]
    ],
    "src": [
     [
      "fa-cardiovascular",
      "Cardiovascular function: shock",
      2
     ]
    ],
    "answer": "Obstructive shock"
   }
  ],
  "n": 36
 },
 {
  "title": "Drowning in his bed",
  "who": "Man, 71",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "132 irregular"
   ],
   [
    "BP",
    "204/112"
   ],
   [
    "RR",
    "34"
   ],
   [
    "SpO₂",
    "84%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "Hypertension for 20 years, \"a thick heart\" on an old scan. Woke at 3 am gasping, had to sit on the edge of the bed. Coughing pink froth.",
  "dx": "Acute pulmonary oedema from diastolic heart failure, triggered by atrial fibrillation",
  "outcome": "Sitting up, oxygen, IV furosemide and nitrates. Back to sinus rhythm. Discharged on blood pressure treatment and an anticoagulant.",
  "takeaways": [
   "Orthopnoea, nocturnal breathlessness and pink frothy sputum: acute pulmonary oedema.",
   "Long-standing hypertension stiffens the left ventricle: diastolic heart failure.",
   "Losing the atrial kick in AF can tip a stiff ventricle into failure."
  ],
  "stages": [
   {
    "id": "p",
    "label": "Presentation",
    "list": "dx",
    "q": "What is your diagnosis?",
    "ev": "He is sweating, pale and can't lie down.",
    "hints": [
     "Crackles over both lungs, from the bases up.",
     "Coughing pink, frothy sputum.",
     "He woke breathless at night.",
     "He can't lie flat.",
     "No fever."
    ],
    "key": 1,
    "why": "Paroxysmal nocturnal dyspnoea, orthopnoea, bilateral crackles and pink frothy sputum: acute pulmonary oedema from left heart failure.",
    "contenders": [
     [
      "Acute left heart failure",
      "Pink froth, bilateral crackles, orthopnoea."
     ],
     [
      "Pneumonia",
      "Fever, crackles over one lobe."
     ],
     [
      "Asthma",
      "Wheeze, young, no froth."
     ],
     [
      "Pulmonary embolism",
      "Clear lungs, sudden breathlessness."
     ]
    ],
    "src": [
     [
      "semio-cv-lhf",
      "Left heart failure",
      2
     ]
    ],
    "answer": "Acute left heart failure"
   },
   {
    "id": "x",
    "label": "X-ray",
    "list": "test",
    "q": "Which quick test shows the fluid in his lungs?",
    "ev": "He can't go far from the resuscitation bay.",
    "hints": [
     "A bedside image.",
     "Shows a butterfly shadow around both hila.",
     "Upper lobe diversion.",
     "Blunted costophrenic angles.",
     "Fluid lines at the lung edges."
    ],
    "key": 1,
    "why": "A chest X-ray shows perihilar \"bat wing\" opacities, upper lobe diversion and septal lines.",
    "contenders": [
     [
      "Chest X-ray",
      "Bedside, shows the oedema."
     ],
     [
      "Chest CT",
      "Too far for an unstable patient."
     ],
     [
      "Bronchoalveolar lavage",
      "Invasive and dangerous here."
     ],
     [
      "Thyroid ultrasound",
      "Unrelated."
     ]
    ],
    "src": [
     [
      "semio-cv-lhf",
      "Left heart failure",
      2
     ],
     [
      "semio-cv-onsite",
      "Cardiovascular on site revision",
      2
     ]
    ],
    "answer": "Chest X-ray"
   },
   {
    "id": "d",
    "label": "Drug",
    "list": "ctx",
    "q": "Which drug removes the fluid fastest?",
    "ev": "He is still drowning.",
    "hints": [
     "It acts on the loop of Henle.",
     "Given IV.",
     "He will pass a lot of urine.",
     "It also dilates veins early.",
     "Watch the potassium."
    ],
    "key": 3,
    "why": "An IV loop diuretic removes water and salt and dilates veins, easing pulmonary oedema within minutes.",
    "contenders": [
     [
      "IV furosemide",
      "Removes fluid fast."
     ],
     [
      "Digoxin",
      "Slows AF, does not clear oedema."
     ],
     [
      "ACE inhibitor",
      "Long term, not the first drug here."
     ],
     [
      "Permanent pacemaker",
      "For a slow heart."
     ]
    ],
    "src": [
     [
      "semio-cv-lhf",
      "Left heart failure",
      2
     ],
     [
      "semio-cv-angina",
      "Angina pectoris",
      2
     ],
     [
      "fa-renal",
      "Renal function: acute kidney injury",
      2
     ]
    ],
    "answer": "IV furosemide",
    "enrich": "IV nitrates are added when the blood pressure is high, as here."
   },
   {
    "id": "k",
    "label": "Mechanism",
    "list": "dx",
    "q": "Echo: thick walls, ejection fraction 62%. What kind of failure?",
    "ev": "The left ventricle squeezes well.",
    "hints": [
     "The ejection fraction is normal.",
     "The walls are thick.",
     "The ventricle relaxes and fills poorly.",
     "20 years of high blood pressure.",
     "Filling pressures are high."
    ],
    "key": 3,
    "why": "A thick, stiff ventricle with preserved ejection fraction fills poorly: diastolic heart failure, most typically from long-standing hypertension.",
    "contenders": [
     [
      "Diastolic heart failure",
      "Stiff ventricle, preserved EF."
     ],
     [
      "Hypertrophic cardiomyopathy",
      "Genetic, younger, asymmetric septum."
     ],
     [
      "Aortic stenosis",
      "Thick walls too, but a loud systolic murmur."
     ],
     [
      "Dilated cardiomyopathy",
      "Big, thin, weak ventricle, low EF."
     ]
    ],
    "src": [
     [
      "semio-cv-lhf",
      "Left heart failure",
      2
     ]
    ],
    "answer": "Diastolic heart failure"
   },
   {
    "id": "r",
    "label": "Trigger",
    "list": "rhythm",
    "q": "His pulse is fast and irregular. The ECG?",
    "ev": "The monitor shows a narrow-complex rhythm.",
    "hints": [
     "Irregularly irregular.",
     "No P waves.",
     "A wavy baseline.",
     "Narrow QRS complexes.",
     "Rate 130."
    ],
    "key": 1,
    "why": "Irregularly irregular narrow complexes with no P waves: atrial fibrillation. A stiff ventricle depends on the atrial kick, so AF can trigger pulmonary oedema.",
    "contenders": [
     [
      "Atrial fibrillation",
      "Irregular, no P waves."
     ],
     [
      "Atrial flutter",
      "Sawtooth waves, often regular."
     ],
     [
      "Sinus tachycardia",
      "Regular, P waves."
     ],
     [
      "Ventricular tachycardia",
      "Wide complexes."
     ]
    ],
    "src": [
     [
      "semio-cv-arrhythmia",
      "Arrhythmias",
      2
     ],
     [
      "physio1-ecg",
      "Electrocardiography (ECG)",
      1
     ]
    ],
    "answer": "Atrial fibrillation"
   }
  ],
  "n": 37
 },
 {
  "title": "Liquids come back up",
  "who": "Woman, 38",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "74"
   ],
   [
    "BP",
    "116/70"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Two years of trouble swallowing, now with water as much as bread. Food comes back up undigested at night. She has lost 4 kg.",
  "dx": "Achalasia, complicated by aspiration pneumonia",
  "outcome": "Pneumatic dilatation of the lower oesophageal sphincter. She eats normally now.",
  "takeaways": [
   "Liquids as hard as solids from the start: motor dysphagia.",
   "Barium: a wide oesophagus tapering to a \"bird's beak\".",
   "Manometry: no peristalsis and a sphincter that does not relax."
  ],
  "stages": [
   {
    "id": "t1",
    "label": "Swallowing",
    "list": "dys",
    "q": "What kind of dysphagia is this?",
    "ev": "She drinks water standing up and moving her shoulders to help it down.",
    "hints": [
     "Liquids as hard as solids, or harder.",
     "It started two years ago and comes and goes.",
     "Worse with very hot or cold drinks.",
     "Her general condition is good.",
     "A problem of movement, not of a narrowing."
    ],
    "key": 0,
    "why": "Paradoxical, intermittent dysphagia for liquids as well as solids, with good general condition: a motor disorder of the oesophagus.",
    "contenders": [
     [
      "Motor oesophageal dysphagia",
      "Liquids too, intermittent."
     ],
     [
      "Organic oesophageal dysphagia",
      "Solids first, then liquids, progressive."
     ],
     [
      "Oropharyngeal dysphagia",
      "Choking and coughing as she starts to swallow."
     ],
     [
      "Globus",
      "Lump feeling, no real swallowing trouble."
     ]
    ],
    "src": [
     [
      "semio-gi-dysphagia",
      "Dysphagia",
      2
     ]
    ],
    "answer": "Motor oesophageal dysphagia"
   },
   {
    "id": "t2",
    "label": "First image",
    "list": "test",
    "q": "Which test shows the shape of her oesophagus?",
    "ev": "She drinks a white liquid in front of the X-ray.",
    "hints": [
     "Contrast is swallowed.",
     "Shows the outline of the oesophagus.",
     "A wide oesophagus above.",
     "A smooth, tapered end at the cardia.",
     "Like a bird's beak."
    ],
    "key": 4,
    "why": "A barium swallow shows a dilated oesophagus ending in a smooth \"bird's beak\" at the cardia.",
    "contenders": [
     [
      "Barium swallow",
      "Shows the dilated oesophagus and beak."
     ],
     [
      "24-hour pH-metry",
      "Measures acid reflux."
     ],
     [
      "Abdominal ultrasound",
      "Does not see the oesophagus."
     ],
     [
      "Colonoscopy",
      "Wrong end."
     ]
    ],
    "src": [
     [
      "semio-gi-dysphagia",
      "Dysphagia",
      2
     ]
    ],
    "answer": "Barium swallow"
   },
   {
    "id": "t3",
    "label": "Key test",
    "list": "test",
    "q": "Endoscopy is normal. Which test proves the diagnosis?",
    "ev": "A thin tube with pressure sensors.",
    "hints": [
     "Measures pressures along the oesophagus.",
     "Peristalsis is absent.",
     "The lower sphincter does not relax on swallowing.",
     "Its resting pressure is high.",
     "The reference test for motor disorders."
    ],
    "key": 2,
    "why": "Manometry shows absent peristalsis and a lower oesophageal sphincter that fails to relax: the definition of achalasia.",
    "contenders": [
     [
      "Oesophageal manometry",
      "Pressure test for motor disorders."
     ],
     [
      "Upper GI endoscopy",
      "Needed to exclude cancer, but cannot prove achalasia."
     ],
     [
      "Barium swallow",
      "Suggests it, does not measure pressure."
     ],
     [
      "24-hour pH-metry",
      "For reflux."
     ]
    ],
    "src": [
     [
      "semio-gi-dysphagia",
      "Dysphagia",
      2
     ]
    ],
    "answer": "Oesophageal manometry"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is the diagnosis?",
    "ev": "Peristalsis is absent. The sphincter stays closed.",
    "hints": [
     "A motor disorder.",
     "Loss of the nerve cells of the oesophageal wall.",
     "The sphincter can't relax.",
     "Food stagnates above it.",
     "Also called cardiospasm."
    ],
    "key": 4,
    "why": "Absent peristalsis with a non-relaxing lower sphincter: achalasia, from loss of inhibitory neurons in the oesophageal wall.",
    "contenders": [
     [
      "Achalasia",
      "Absent peristalsis, non-relaxing LES."
     ],
     [
      "Oesophageal cancer",
      "Progressive solid dysphagia, older, weight loss."
     ],
     [
      "Peptic stricture",
      "Reflux history, solids, organic."
     ],
     [
      "Eosinophilic oesophagitis",
      "Food sticking in young allergic patients."
     ]
    ],
    "src": [
     [
      "semio-gi-dysphagia",
      "Dysphagia",
      2
     ],
     [
      "physio1-oral",
      "Saliva, mastication and deglutition",
      1
     ]
    ],
    "answer": "Achalasia"
   },
   {
    "id": "c",
    "label": "Complication",
    "list": "dx",
    "q": "Fever and a cough after regurgitating at night. What happened?",
    "ev": "Crackles at the right base, behind.",
    "hints": [
     "She regurgitates food lying down.",
     "Coughing at night.",
     "The right lower lobe is affected.",
     "The right main bronchus is more vertical.",
     "Food has gone into the lungs."
    ],
    "key": 3,
    "why": "Night regurgitation of stagnant food into the airways, most often the right lower lobe: aspiration pneumonia.",
    "contenders": [
     [
      "Aspiration pneumonia",
      "Regurgitation, right lower lobe."
     ],
     [
      "Pulmonary tuberculosis",
      "Weeks of sweats and weight loss, upper lobe."
     ],
     [
      "Acute bronchitis",
      "Cough, no lung consolidation."
     ],
     [
      "Lung abscess",
      "Can follow aspiration, but needs a cavity."
     ]
    ],
    "src": [
     [
      "semio-gi-dysphagia",
      "Dysphagia",
      2
     ],
     [
      "semio-resp-symptoms",
      "Respiratory clinical symptoms",
      2
     ]
    ],
    "answer": "Aspiration pneumonia"
   }
  ],
  "n": 38
 },
 {
  "title": "Pain after the couscous",
  "who": "Woman, 64",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "112"
   ],
   [
    "BP",
    "102/64"
   ],
   [
    "RR",
    "24"
   ],
   [
    "SpO₂",
    "95%"
   ],
   [
    "T",
    "38.9"
   ]
  ],
  "line": "Type 2 diabetes. Two years of short attacks of right upper abdominal pain after fatty meals. This time the pain has lasted two days, with fever.",
  "dx": "Gallstones, then acute cholecystitis that perforated into the peritoneum",
  "outcome": "Emergency cholecystectomy and peritoneal washout. Home on day 9.",
  "takeaways": [
   "Short pain after meals that settles within hours: biliary colic.",
   "Pain over 6 hours with fever and a positive Murphy sign: acute cholecystitis.",
   "A rigid, board-like abdomen means peritonitis."
  ],
  "stages": [
   {
    "id": "h",
    "label": "The old attacks",
    "list": "dx",
    "q": "What were her past attacks?",
    "ev": "She describes the earlier episodes first.",
    "hints": [
     "Pain under the right ribs, after fatty meals.",
     "It built up, plateaued, then went within 2 to 3 hours.",
     "Sometimes into the right shoulder blade.",
     "No fever, no jaundice in between.",
     "A stone blocking the gallbladder neck for a while."
    ],
    "key": 1,
    "why": "Short attacks of right upper quadrant pain after meals, without fever, settling within hours: biliary colic from a gallstone briefly blocking the cystic duct.",
    "contenders": [
     [
      "Biliary colic",
      "Short, after meals, no fever."
     ],
     [
      "Acute cholecystitis",
      "Pain over 6 hours with fever."
     ],
     [
      "Peptic ulcer",
      "Epigastric, linked to fasting or meals, burning."
     ],
     [
      "Renal colic",
      "Loin to groin, restless."
     ]
    ],
    "src": [
     [
      "semio-gi-exam",
      "Digestive physical examination",
      2
     ],
     [
      "anat2-biliary",
      "The biliary system",
      1
     ]
    ],
    "answer": "Biliary colic"
   },
   {
    "id": "u",
    "label": "Test",
    "list": "test",
    "q": "Which first test looks at her gallbladder?",
    "ev": "She is tender under the right ribs.",
    "hints": [
     "No radiation.",
     "At the bedside.",
     "Shows stones with a shadow behind them.",
     "Measures the gallbladder wall.",
     "Checks the bile duct width."
    ],
    "key": 2,
    "why": "Ultrasound is the first test for the gallbladder: stones, a thick wall, fluid around it and the bile duct width.",
    "contenders": [
     [
      "Abdominal ultrasound",
      "First test for gallstones."
     ],
     [
      "ERCP",
      "Invasive, for duct stones."
     ],
     [
      "Upper GI endoscopy",
      "Does not see the gallbladder."
     ],
     [
      "Colonoscopy",
      "Wrong organ."
     ]
    ],
    "src": [
     [
      "semio-gi-exam",
      "Digestive physical examination",
      2
     ]
    ],
    "answer": "Abdominal ultrasound"
   },
   {
    "id": "c",
    "label": "Now",
    "list": "dx",
    "q": "Stones, a thick wall and a positive Murphy sign. Diagnosis?",
    "ev": "She stops breathing in when you press under the right ribs.",
    "hints": [
     "Pain for two days, not hours.",
     "Fever 38.9.",
     "She catches her breath when you press under the ribs.",
     "The gallbladder wall is thick and tender.",
     "White cells 16,000/mm³."
    ],
    "key": 2,
    "why": "Prolonged right upper quadrant pain with fever, a positive Murphy sign and a thick gallbladder wall: acute cholecystitis.",
    "contenders": [
     [
      "Acute cholecystitis",
      "Fever, Murphy sign, thick wall."
     ],
     [
      "Biliary colic",
      "No fever, settles in hours."
     ],
     [
      "Acute cholangitis",
      "Fever, jaundice and pain together."
     ],
     [
      "Acute pancreatitis",
      "Epigastric pain to the back, high lipase."
     ]
    ],
    "src": [
     [
      "semio-gi-exam",
      "Digestive physical examination",
      2
     ],
     [
      "anat2-biliary",
      "The biliary system",
      1
     ]
    ],
    "answer": "Acute cholecystitis"
   },
   {
    "id": "p",
    "label": "Day 3",
    "list": "dx",
    "q": "Sudden worse pain, the whole abdomen rigid. What happened?",
    "ev": "Her abdomen does not move with breathing.",
    "hints": [
     "The pain spread to the whole abdomen.",
     "The muscles are rigid, like a board.",
     "Pressing then letting go hurts more.",
     "Bowel sounds are gone.",
     "Bile and pus have spilled."
    ],
    "key": 1,
    "why": "Generalised pain with board-like rigidity and rebound tenderness: peritonitis, here from a perforated gallbladder.",
    "contenders": [
     [
      "Peritonitis",
      "Rigid abdomen, rebound."
     ],
     [
      "Intestinal obstruction",
      "Distension, vomiting, no rigidity."
     ],
     [
      "Mesenteric ischaemia",
      "Severe pain with a soft abdomen early."
     ],
     [
      "Biliary colic",
      "Far too severe and spread out."
     ]
    ],
    "src": [
     [
      "semio-gi-exam",
      "Digestive physical examination",
      2
     ],
     [
      "fa-digestive",
      "Digestive and nutrition function",
      2
     ]
    ],
    "answer": "Peritonitis"
   },
   {
    "id": "s",
    "label": "Shock",
    "list": "shock",
    "q": "BP 82/48, warm hands, lactate high. Which shock?",
    "ev": "She is confused.",
    "hints": [
     "There is an infection.",
     "Her hands are warm at first.",
     "Her neck veins are flat.",
     "Vessels are dilated by the infection.",
     "Lactate is raised."
    ],
    "key": 4,
    "why": "Hypotension with warm peripheries and a raised lactate in a patient with peritonitis: septic shock, a distributive shock.",
    "contenders": [
     [
      "Septic shock",
      "Infection, vasodilation, lactate."
     ],
     [
      "Haemorrhagic shock",
      "No bleeding."
     ],
     [
      "Cardiogenic shock",
      "Cold, wet lungs, raised neck veins."
     ],
     [
      "Anaphylactic shock",
      "Allergen, rash, wheeze."
     ]
    ],
    "src": [
     [
      "fa-cardiovascular",
      "Cardiovascular function: shock",
      2
     ]
    ],
    "answer": "Septic shock"
   }
  ],
  "n": 39
 },
 {
  "title": "Yellow before the exams",
  "who": "Man, 20",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "78"
   ],
   [
    "BP",
    "118/72"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "37.4"
   ]
  ],
  "line": "Student. A week of tiredness, nausea and no appetite, then his friends said his eyes were yellow. Ate at a street stall a month ago. No drugs, no alcohol.",
  "dx": "Acute hepatitis A",
  "outcome": "Rest at home. He recovered fully in six weeks. His flatmates were vaccinated.",
  "takeaways": [
   "Jaundice with very high ALT and AST: hepatocellular jaundice.",
   "Hepatitis A spreads by the faecal-oral route and never becomes chronic.",
   "IgM antibodies mean a recent infection."
  ],
  "stages": [
   {
    "id": "l",
    "label": "Pattern",
    "list": "test",
    "q": "Which blood tests do you order on day one?",
    "ev": "You asked for a panel on the first day.",
    "hints": [
     "ALT and AST.",
     "ALP and GGT.",
     "Bilirubin, total and conjugated.",
     "Albumin and the prothrombin time.",
     "Read as cytolysis or cholestasis."
    ],
    "key": 4,
    "why": "Liver tests separate cytolysis (ALT, AST) from cholestasis (ALP, GGT) and measure liver function (albumin, PT).",
    "contenders": [
     [
      "Liver tests",
      "Cytolysis versus cholestasis."
     ],
     [
      "Blood count",
      "Anaemia and white cells, not the liver."
     ],
     [
      "Abdominal CT",
      "Imaging, not enzymes."
     ],
     [
      "Stool culture",
      "For diarrhoea."
     ]
    ],
    "src": [
     [
      "biochem-hepatic",
      "Hepatic biochemical exploration",
      2
     ],
     [
      "semio-gi-jaundice",
      "Jaundice",
      2
     ]
    ],
    "answer": "Liver tests"
   },
   {
    "id": "j",
    "label": "Jaundice",
    "list": "jaund",
    "q": "ALT 1,850, ALP slightly raised, conjugated bilirubin up. What kind of jaundice?",
    "ev": "His urine is dark. His stools are a little pale.",
    "hints": [
     "Bilirubin is raised, mostly conjugated.",
     "ALT is 1,850 IU/L, 40 times normal.",
     "ALT is higher than AST.",
     "ALP is only slightly raised.",
     "The liver cells themselves are damaged."
    ],
    "key": 1,
    "why": "Jaundice with a huge rise in ALT and AST and only a small rise in ALP: hepatocellular jaundice.",
    "contenders": [
     [
      "Hepatocellular jaundice",
      "Transaminases very high."
     ],
     [
      "Cholestatic jaundice",
      "ALP and GGT high, transaminases modest."
     ],
     [
      "Haemolytic jaundice",
      "Unconjugated, dark stools, anaemia."
     ],
     [
      "Carotenaemia",
      "Yellow skin, white eyes."
     ]
    ],
    "src": [
     [
      "semio-gi-jaundice",
      "Jaundice",
      2
     ]
    ],
    "answer": "Hepatocellular jaundice"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is the cause?",
    "ev": "He is young, drinks no alcohol, takes no drugs.",
    "hints": [
     "ALT higher than AST.",
     "A flu-like illness came first.",
     "He ate at a street stall.",
     "No travel, no injections.",
     "Spread through contaminated food and water."
    ],
    "key": 2,
    "why": "Acute cytolysis with ALT above AST after a prodrome in a young man: acute viral hepatitis.",
    "contenders": [
     [
      "Viral hepatitis",
      "Prodrome, ALT above AST."
     ],
     [
      "Alcoholic hepatitis",
      "AST over twice ALT, alcohol."
     ],
     [
      "Common bile duct stone",
      "Cholestasis, pain, fever."
     ],
     [
      "Gilbert syndrome",
      "Mild unconjugated rise, normal enzymes."
     ]
    ],
    "src": [
     [
      "semio-gi-jaundice",
      "Jaundice",
      2
     ],
     [
      "viro1-hepatitis",
      "Viral hepatitis",
      1
     ]
    ],
    "answer": "Viral hepatitis"
   },
   {
    "id": "s",
    "label": "Serology",
    "list": "test",
    "q": "Which test names the virus?",
    "ev": "The lab can run several viral markers.",
    "hints": [
     "Antibodies and antigens in the blood.",
     "Looks for each hepatitis virus.",
     "Anti-HAV, HBsAg, anti-HCV.",
     "Tells recent from old infection.",
     "IgM means recent."
    ],
    "key": 4,
    "why": "Serology identifies the virus: anti-HAV IgM for recent hepatitis A, HBsAg and anti-HBc IgM for hepatitis B, anti-HCV for C.",
    "contenders": [
     [
      "Viral hepatitis serology",
      "Names the virus."
     ],
     [
      "Abdominal ultrasound",
      "Excludes obstruction, cannot name a virus."
     ],
     [
      "ERCP",
      "Invasive, for ducts."
     ],
     [
      "HIV test",
      "Not the question here."
     ]
    ],
    "src": [
     [
      "viro1-hepatitis",
      "Viral hepatitis",
      1
     ],
     [
      "semio-gi-jaundice",
      "Jaundice",
      2
     ]
    ],
    "answer": "Viral hepatitis serology"
   },
   {
    "id": "i",
    "label": "Antibody",
    "list": "ig",
    "q": "Anti-HAV is positive. Which class proves a recent infection?",
    "ev": "He asks if he was vaccinated as a child.",
    "hints": [
     "The first antibody made.",
     "A pentamer.",
     "Rises in the first weeks, then falls.",
     "The other class stays for life.",
     "Old infection or vaccination gives only the other class."
    ],
    "key": 2,
    "why": "IgM is the first antibody of a primary response and fades within months. Anti-HAV IgM means a recent infection. IgG alone means past infection or vaccination.",
    "contenders": [
     [
      "IgM",
      "Early, pentamer, recent infection."
     ],
     [
      "IgG",
      "Lasting, past infection or vaccine."
     ],
     [
      "IgA",
      "Mucosal, not the marker here."
     ],
     [
      "IgE",
      "Allergy and parasites."
     ]
    ],
    "src": [
     [
      "viro1-hepatitis",
      "Viral hepatitis",
      1
     ],
     [
      "immuno1-immunoglobulins",
      "Immunoglobulins and antibody functions",
      1
     ]
    ],
    "answer": "IgM"
   }
  ],
  "n": 40
 },
 {
  "title": "Yellow without pain",
  "who": "Man, 68",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "76"
   ],
   [
    "BP",
    "134/80"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Smoker. Jaundice for three weeks, with itching. He has lost 9 kg. No pain at all. New diabetes found two months ago.",
  "dx": "Cancer of the pancreatic head, with liver metastases",
  "outcome": "A stent relieved the jaundice. The tumour could not be removed. He chose palliative care at home.",
  "takeaways": [
   "Painless, progressive cholestatic jaundice with weight loss: think pancreatic head cancer.",
   "A palpable, painless gallbladder with jaundice (Courvoisier) points to a tumour, not a stone.",
   "New diabetes in an older thin man can be the first sign."
  ],
  "stages": [
   {
    "id": "j",
    "label": "Jaundice",
    "list": "jaund",
    "q": "What kind of jaundice?",
    "ev": "He scratches his arms constantly.",
    "hints": [
     "Pale, putty-coloured stools.",
     "Dark, tea-coloured urine.",
     "Itching all over.",
     "ALP and GGT are very high.",
     "Bile can't reach the gut."
    ],
    "key": 3,
    "why": "Pale stools, dark urine, itching and high ALP and GGT: cholestatic jaundice, from a blocked bile flow.",
    "contenders": [
     [
      "Cholestatic jaundice",
      "Pale stools, dark urine, itch."
     ],
     [
      "Hepatocellular jaundice",
      "Transaminases very high."
     ],
     [
      "Haemolytic jaundice",
      "Normal stool colour, anaemia."
     ],
     [
      "Carotenaemia",
      "White sclerae."
     ]
    ],
    "src": [
     [
      "semio-gi-jaundice",
      "Jaundice",
      2
     ]
    ],
    "answer": "Cholestatic jaundice"
   },
   {
    "id": "u",
    "label": "First image",
    "list": "test",
    "q": "Which first test looks for the level of the block?",
    "ev": "You feel a smooth, painless mass under the right ribs.",
    "hints": [
     "Bedside, no radiation.",
     "Dilated bile ducts inside the liver.",
     "A distended gallbladder.",
     "No stones seen.",
     "The pancreas head is hard to see behind bowel gas."
    ],
    "key": 1,
    "why": "Ultrasound shows dilated bile ducts and a distended gallbladder without stones: the block is low, in the head of the pancreas.",
    "contenders": [
     [
      "Abdominal ultrasound",
      "Shows dilated ducts first."
     ],
     [
      "ERCP",
      "Invasive, later, to place a stent."
     ],
     [
      "Upper GI endoscopy",
      "Sees the lumen, not the ducts."
     ],
     [
      "Liver tests",
      "Already done, they show cholestasis."
     ]
    ],
    "src": [
     [
      "semio-gi-jaundice",
      "Jaundice",
      2
     ],
     [
      "semio-gi-exam",
      "Digestive physical examination",
      2
     ]
    ],
    "answer": "Abdominal ultrasound",
    "enrich": "A palpable painless gallbladder with jaundice is Courvoisier's sign."
   },
   {
    "id": "c",
    "label": "Staging",
    "list": "test",
    "q": "Which test shows the tumour and its spread?",
    "ev": "The ultrasound can't see the pancreas well.",
    "hints": [
     "Cross-sectional imaging.",
     "IV contrast.",
     "Shows the pancreas behind the gut.",
     "Shows vessels the tumour wraps.",
     "Shows the liver for metastases."
    ],
    "key": 3,
    "why": "Contrast CT shows the pancreatic mass, its contact with vessels, and liver metastases.",
    "contenders": [
     [
      "Abdominal CT",
      "Mass, vessels, metastases."
     ],
     [
      "Barium swallow",
      "Oesophagus only."
     ],
     [
      "Colonoscopy",
      "Wrong organ."
     ],
     [
      "Thyroid scintigraphy",
      "Unrelated."
     ]
    ],
    "src": [
     [
      "semio-gi-jaundice",
      "Jaundice",
      2
     ]
    ],
    "answer": "Abdominal CT"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "A 3 cm mass in the pancreatic head. Diagnosis?",
    "ev": "CA 19-9 is very high.",
    "hints": [
     "Painless jaundice.",
     "Weight loss.",
     "New diabetes.",
     "A mass at the head of the pancreas.",
     "The common bile duct passes through it."
    ],
    "key": 3,
    "why": "Painless progressive cholestatic jaundice, weight loss, recent diabetes and a pancreatic head mass: pancreatic head cancer compressing the common bile duct.",
    "contenders": [
     [
      "Pancreatic head cancer",
      "Painless jaundice, mass, weight loss."
     ],
     [
      "Common bile duct stone",
      "Pain, fluctuating jaundice, fever."
     ],
     [
      "Chronic pancreatitis",
      "Alcohol, recurrent pain, calcifications."
     ],
     [
      "Cholangiocarcinoma",
      "Bile duct tumour, the pancreas looks normal."
     ]
    ],
    "src": [
     [
      "semio-gi-jaundice",
      "Jaundice",
      2
     ],
     [
      "biochem-hepatic",
      "Hepatic biochemical exploration",
      2
     ],
     [
      "anat2-pancreas",
      "The pancreas",
      1
     ]
    ],
    "answer": "Pancreatic head cancer"
   },
   {
    "id": "m",
    "label": "The liver",
    "list": "dx",
    "q": "The CT also shows several round lesions in the liver. What are they?",
    "ev": "He asks what they mean.",
    "hints": [
     "Several, round, of different sizes.",
     "Scattered through both lobes.",
     "A known primary cancer.",
     "Spread through the portal vein.",
     "Not a primary liver tumour."
    ],
    "key": 3,
    "why": "Multiple round lesions in the liver of a patient with a gut or pancreatic cancer: liver metastases, carried by the portal vein.",
    "contenders": [
     [
      "Liver metastases",
      "Multiple, known primary."
     ],
     [
      "Hepatocellular carcinoma",
      "Usually one mass in a cirrhotic liver."
     ],
     [
      "Liver abscess",
      "Fever, often single."
     ],
     [
      "Hydatid cyst of the liver",
      "Cysts with daughter cysts, not round solid lesions."
     ]
    ],
    "src": [
     [
      "semio-gi-hepatomegaly",
      "Hepatomegaly",
      2
     ],
     [
      "anat2-vessels",
      "Blood vessels of the abdomen",
      1
     ]
    ],
    "answer": "Liver metastases"
   }
  ],
  "n": 41
 },
 {
  "title": "Tired, thin and loose stools",
  "who": "Woman, 27",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "84"
   ],
   [
    "BP",
    "108/66"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "A year of bulky, pale, foul-smelling stools that float. She is always tired and her hair is thinning. Her sister has type 1 diabetes.",
  "dx": "Coeliac disease with iron-deficiency anaemia",
  "outcome": "Gluten-free diet and iron. Stools and energy back to normal within months.",
  "takeaways": [
   "Bulky, greasy, pale stools with deficiencies: malabsorption.",
   "Iron deficiency that does not respond, in a young woman: think coeliac disease.",
   "Anti-transglutaminase antibodies, then duodenal biopsies on gluten."
  ],
  "stages": [
   {
    "id": "m",
    "label": "Stools",
    "list": "dmech",
    "q": "What kind of diarrhoea?",
    "ev": "She has 3 or 4 large stools a day.",
    "hints": [
     "Stools are bulky, greasy and pale.",
     "They float and are hard to flush.",
     "She has lost weight.",
     "Brittle nails, mouth ulcers.",
     "Nutrients aren't absorbed."
    ],
    "key": 0,
    "why": "Abundant, greasy, pale, foul stools with weight loss and deficiencies: malabsorptive diarrhoea.",
    "contenders": [
     [
      "Malabsorptive diarrhoea",
      "Greasy, pale, deficiencies."
     ],
     [
      "Secretory diarrhoea",
      "Watery, continues on fasting."
     ],
     [
      "Invasive diarrhoea",
      "Blood, mucus, fever."
     ],
     [
      "Motor diarrhoea",
      "Urgent, after meals, food debris."
     ]
    ],
    "src": [
     [
      "semio-gi-diarrhoea",
      "Diarrhoea",
      2
     ]
    ],
    "answer": "Malabsorptive diarrhoea"
   },
   {
    "id": "b",
    "label": "Blood",
    "list": "dx",
    "q": "Hb 9.4 g/dL, MCV 71 fL, ferritin 5 µg/L. Which anaemia?",
    "ev": "Oral iron last year did not help.",
    "hints": [
     "Small red cells.",
     "Pale red cells.",
     "Ferritin very low.",
     "Iron stores are empty.",
     "Iron is absorbed in the duodenum."
    ],
    "key": 2,
    "why": "Microcytic anaemia with a very low ferritin: iron deficiency. Failure of oral iron suggests poor absorption in the duodenum.",
    "contenders": [
     [
      "Iron-deficiency anaemia",
      "Small cells, low ferritin."
     ],
     [
      "Pernicious anaemia",
      "Large cells, B12."
     ],
     [
      "Haemolytic anaemia",
      "High reticulocytes, normal ferritin."
     ],
     [
      "Hereditary spherocytosis",
      "Haemolysis, spherocytes, high reticulocytes."
     ]
    ],
    "src": [
     [
      "semio-gi-diarrhoea",
      "Diarrhoea",
      2
     ],
     [
      "hemato1-iron",
      "Iron metabolism",
      1
     ]
    ],
    "answer": "Iron-deficiency anaemia"
   },
   {
    "id": "s",
    "label": "Screen",
    "list": "test",
    "q": "Which blood test screens for the cause?",
    "ev": "She is still eating bread every day.",
    "hints": [
     "An antibody test.",
     "IgA class.",
     "Against an enzyme of the gut wall.",
     "Only valid while she eats gluten.",
     "High in coeliac disease."
    ],
    "key": 3,
    "why": "IgA anti-transglutaminase antibodies screen for coeliac disease while the patient still eats gluten.",
    "contenders": [
     [
      "Anti-transglutaminase antibodies",
      "Screens for coeliac disease."
     ],
     [
      "Stool culture",
      "For infection."
     ],
     [
      "Faecal occult blood test",
      "For hidden bleeding."
     ],
     [
      "HbA1c",
      "For diabetes."
     ]
    ],
    "src": [
     [
      "semio-gi-diarrhoea",
      "Diarrhoea",
      2
     ]
    ],
    "answer": "Anti-transglutaminase antibodies"
   },
   {
    "id": "e",
    "label": "Confirm",
    "list": "test",
    "q": "The antibodies are strongly positive. How do you confirm?",
    "ev": "You need tissue.",
    "hints": [
     "Under direct vision.",
     "Flat villi, deep crypts.",
     "Many lymphocytes in the epithelium.",
     "Biopsies from the second part of the duodenum.",
     "Through the mouth."
    ],
    "key": 3,
    "why": "Duodenal biopsies taken at upper endoscopy show villous atrophy, crypt hyperplasia and intraepithelial lymphocytes.",
    "contenders": [
     [
      "Upper GI endoscopy",
      "Duodenal biopsies."
     ],
     [
      "Colonoscopy",
      "The colon is not where coeliac disease shows."
     ],
     [
      "Abdominal CT",
      "Cannot see villi."
     ],
     [
      "Barium swallow",
      "Oesophagus only."
     ]
    ],
    "src": [
     [
      "semio-gi-diarrhoea",
      "Diarrhoea",
      2
     ],
     [
      "histo1-git",
      "Histology of the digestive system",
      1
     ]
    ],
    "answer": "Upper GI endoscopy"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Villous atrophy. Diagnosis?",
    "ev": "She asks what she can eat.",
    "hints": [
     "An immune reaction to gluten.",
     "Damages the small bowel lining.",
     "Linked to type 1 diabetes in the family.",
     "Iron, folate and fat absorption fail.",
     "A gluten-free diet heals it."
    ],
    "key": 1,
    "why": "Malabsorption, iron deficiency, positive anti-transglutaminase and villous atrophy that heals without gluten: coeliac disease.",
    "contenders": [
     [
      "Coeliac disease",
      "Gluten, villous atrophy."
     ],
     [
      "Inflammatory bowel disease",
      "Blood, pain, ulcers."
     ],
     [
      "Irritable bowel syndrome",
      "No weight loss or deficiency."
     ],
     [
      "Chronic pancreatitis",
      "Steatorrhoea too, but pain and alcohol."
     ]
    ],
    "src": [
     [
      "semio-gi-diarrhoea",
      "Diarrhoea",
      2
     ],
     [
      "physio1-absorption",
      "Intestinal absorption",
      1
     ]
    ],
    "answer": "Coeliac disease"
   }
  ],
  "n": 42
 },
 {
  "title": "Rice water",
  "who": "Man, 35",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "128"
   ],
   [
    "BP",
    "78/48"
   ],
   [
    "RR",
    "26"
   ],
   [
    "SpO₂",
    "97%"
   ],
   [
    "T",
    "36.6"
   ]
  ],
  "line": "Fisherman. Since this morning, more than 20 watery, pale stools with flecks, like water from rinsing rice. Vomiting. No fever. Two neighbours are ill too.",
  "dx": "Cholera with severe dehydration",
  "outcome": "Six litres of Ringer lactate in the first hours, then oral rehydration. A single dose of doxycycline. The outbreak was notified.",
  "takeaways": [
   "Profuse rice-water stools without fever: cholera.",
   "The toxin opens chloride channels. The gut wall is intact.",
   "Rehydration is the treatment that saves lives."
  ],
  "stages": [
   {
    "id": "m",
    "label": "Stools",
    "list": "dmech",
    "q": "What kind of diarrhoea?",
    "ev": "He has no blood in his stools.",
    "hints": [
     "Huge volumes of water.",
     "No blood, no fever.",
     "It continues even when he stops eating.",
     "A toxin makes the gut secrete chloride.",
     "The lining is not invaded."
    ],
    "key": 2,
    "why": "Profuse watery diarrhoea that persists on fasting, without blood or fever: secretory diarrhoea from a toxin.",
    "contenders": [
     [
      "Secretory diarrhoea",
      "Profuse, persists on fasting."
     ],
     [
      "Invasive diarrhoea",
      "Blood, mucus, fever."
     ],
     [
      "Osmotic diarrhoea",
      "Stops on fasting."
     ],
     [
      "Malabsorptive diarrhoea",
      "Greasy, chronic."
     ]
    ],
    "src": [
     [
      "semio-gi-diarrhoea",
      "Diarrhoea",
      2
     ],
     [
      "infect-cholera",
      "Cholera",
      2
     ]
    ],
    "answer": "Secretory diarrhoea"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is the cause?",
    "ev": "Neighbours in the same village are ill.",
    "hints": [
     "Rice-water stools.",
     "No fever.",
     "Several cases drinking the same water.",
     "A comma-shaped Gram-negative rod.",
     "Grows on TCBS agar."
    ],
    "key": 0,
    "why": "Profuse rice-water stools without fever in a cluster linked to water: cholera, from Vibrio cholerae.",
    "contenders": [
     [
      "Cholera",
      "Rice water, no fever, outbreak."
     ],
     [
      "Shigellosis",
      "Bloody stools and fever."
     ],
     [
      "Amoebic dysentery",
      "Blood and mucus, slower."
     ],
     [
      "Food poisoning",
      "Vomiting hours after a meal, short."
     ]
    ],
    "src": [
     [
      "infect-cholera",
      "Cholera",
      2
     ]
    ],
    "answer": "Cholera"
   },
   {
    "id": "s",
    "label": "Shock",
    "list": "shock",
    "q": "His skin stays pinched, eyes sunken, BP 78/48. Which shock?",
    "ev": "His neck veins are flat.",
    "hints": [
     "Sunken eyes.",
     "Skin pinch stays up.",
     "Flat neck veins.",
     "Very little urine.",
     "Fluid lost into the gut."
    ],
    "key": 4,
    "why": "Massive fluid loss with signs of dehydration and flat neck veins: hypovolaemic shock.",
    "contenders": [
     [
      "Hypovolaemic shock",
      "Fluid loss, flat veins."
     ],
     [
      "Septic shock",
      "Fever, infection spreading to the blood."
     ],
     [
      "Cardiogenic shock",
      "Pump failure, distended veins."
     ],
     [
      "Haemorrhagic shock",
      "Blood loss."
     ]
    ],
    "src": [
     [
      "infect-cholera",
      "Cholera",
      2
     ],
     [
      "fa-cardiovascular",
      "Cardiovascular function: shock",
      2
     ]
    ],
    "answer": "Hypovolaemic shock"
   },
   {
    "id": "f",
    "label": "Fluids",
    "list": "edrug",
    "q": "What do you give first?",
    "ev": "He is too sick to drink.",
    "hints": [
     "IV, given fast.",
     "A balanced crystalloid.",
     "Contains sodium, potassium and lactate.",
     "Then by mouth once he can drink.",
     "Litres, not millilitres."
    ],
    "key": 2,
    "why": "Severe dehydration: fast IV Ringer lactate, then oral rehydration solution as soon as he can drink.",
    "contenders": [
     [
      "IV Ringer lactate",
      "Fast IV rehydration."
     ],
     [
      "Oral rehydration solution",
      "For moderate cases, or after IV."
     ],
     [
      "Noradrenaline",
      "Pressors don't replace lost fluid."
     ],
     [
      "IV hydrocortisone",
      "For adrenal crisis."
     ]
    ],
    "src": [
     [
      "infect-cholera",
      "Cholera",
      2
     ]
    ],
    "answer": "IV Ringer lactate"
   },
   {
    "id": "a",
    "label": "Antibiotic",
    "list": "abx",
    "q": "Which antibiotic shortens it?",
    "ev": "He is stable now.",
    "hints": [
     "One dose.",
     "By mouth.",
     "A tetracycline.",
     "Shortens the diarrhoea and the shedding.",
     "Azithromycin for children."
    ],
    "key": 0,
    "why": "A single oral dose of doxycycline is first line for cholera. Azithromycin for children, ciprofloxacin as an alternative.",
    "contenders": [
     [
      "Oral doxycycline",
      "Single dose, first line."
     ],
     [
      "IV ceftriaxone",
      "Not the cholera regimen."
     ],
     [
      "Oral metronidazole",
      "For amoebae and anaerobes."
     ],
     [
      "No antibiotic until cultures return",
      "Rehydrate first, but treat now in an outbreak."
     ]
    ],
    "src": [
     [
      "infect-cholera",
      "Cholera",
      2
     ]
    ],
    "answer": "Oral doxycycline"
   }
  ],
  "n": 43
 },
 {
  "title": "After the wedding",
  "who": "Woman, 41",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "106"
   ],
   [
    "BP",
    "104/66"
   ],
   [
    "RR",
    "20"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "Three hours after a wedding lunch, she began vomiting again and again, with cramps and some diarrhoea. Twelve other guests are ill. The pastries were made the day before.",
  "dx": "Staphylococcal food poisoning, with a hypokalaemic alkalosis from vomiting, then a second guest with botulism",
  "outcome": "Oral rehydration. She was home by evening. The event was notified and the cake traced.",
  "takeaways": [
   "Many people ill after one meal: a collective food poisoning, to be notified.",
   "Incubation of 2 to 4 hours, vomiting, no fever: a preformed toxin of Staphylococcus aureus.",
   "Losing gastric acid gives a metabolic alkalosis with low potassium."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is going on?",
    "ev": "Most guests who ate the cream pastries are ill.",
    "hints": [
     "At least two people ill after the same meal.",
     "It began a few hours after eating.",
     "Mostly vomiting.",
     "No fever.",
     "A notifiable event."
    ],
    "key": 0,
    "why": "Several people with the same digestive illness after one meal: a collective food poisoning.",
    "contenders": [
     [
      "Food poisoning",
      "Same meal, many guests."
     ],
     [
      "Gastroenteritis",
      "Viral, spreads person to person over days."
     ],
     [
      "Cholera",
      "Rice-water stools, not vomiting first."
     ],
     [
      "Acute pancreatitis",
      "Severe pain to the back, one person."
     ]
    ],
    "src": [
     [
      "infect-tiac",
      "Collective foodborne toxi-infections (TIAC)",
      2
     ]
    ],
    "answer": "Food poisoning"
   },
   {
    "id": "g",
    "label": "Germ",
    "list": "germ",
    "q": "Which germ fits a 3-hour incubation with no fever?",
    "ev": "The pastries sat out overnight.",
    "hints": [
     "Very short incubation, under 6 hours.",
     "No fever.",
     "Vomiting dominates.",
     "A toxin made in the food before it was eaten.",
     "Cooking does not destroy the toxin."
    ],
    "key": 3,
    "why": "A 2 to 4 hour incubation with vomiting and no fever points to a preformed toxin of Staphylococcus aureus, often in dairy dishes made the day before.",
    "contenders": [
     [
      "Staphylococcus aureus",
      "Preformed toxin, 2 to 4 hours."
     ],
     [
      "Escherichia coli",
      "Longer incubation, diarrhoea."
     ],
     [
      "Listeria monocytogenes",
      "Days to weeks, invasive."
     ],
     [
      "Streptococcus pneumoniae",
      "Not a food germ."
     ]
    ],
    "src": [
     [
      "infect-tiac",
      "Collective foodborne toxi-infections (TIAC)",
      2
     ]
    ],
    "answer": "Staphylococcus aureus"
   },
   {
    "id": "o",
    "label": "Fluids",
    "list": "edrug",
    "q": "She can keep small sips down. What do you give?",
    "ev": "Her mouth is dry.",
    "hints": [
     "Mild to moderate dehydration.",
     "She can drink.",
     "Water with sugar and salts.",
     "Glucose helps sodium cross the gut.",
     "Cheap and safe."
    ],
    "key": 3,
    "why": "Mild to moderate dehydration in someone who can drink: oral rehydration solution. Glucose-sodium co-transport carries water in.",
    "contenders": [
     [
      "Oral rehydration solution",
      "Can drink, mild dehydration."
     ],
     [
      "IV Ringer lactate",
      "For severe dehydration or shock."
     ],
     [
      "IM adrenaline",
      "For anaphylaxis."
     ],
     [
      "IV hydrocortisone",
      "For adrenal crisis."
     ]
    ],
    "src": [
     [
      "infect-cholera",
      "Cholera",
      2
     ],
     [
      "physio1-absorption",
      "Intestinal absorption",
      1
     ]
    ],
    "answer": "Oral rehydration solution"
   },
   {
    "id": "g2",
    "label": "Gas",
    "list": "gas",
    "q": "After 15 vomits: pH 7.51, PaCO₂ 47 mmHg, HCO₃⁻ 35 mmol/L, K⁺ 3.0. How do you read it?",
    "ev": "Arterial gas and electrolytes.",
    "hints": [
     "The pH is high.",
     "Bicarbonate is high.",
     "PaCO₂ rose a little to compensate.",
     "Vomiting loses hydrochloric acid.",
     "Potassium is low too."
    ],
    "key": 3,
    "why": "High pH and high bicarbonate with a slightly raised PaCO₂: metabolic alkalosis from lost gastric acid, partly compensated by slower breathing.",
    "contenders": [
     [
      "Metabolic alkalosis with respiratory compensation",
      "High pH, high HCO₃⁻, PaCO₂ up."
     ],
     [
      "Acute respiratory alkalosis",
      "PaCO₂ would be low."
     ],
     [
      "Metabolic acidosis",
      "Low pH and HCO₃⁻."
     ],
     [
      "Compensated respiratory acidosis",
      "The pH would be low or normal."
     ]
    ],
    "src": [
     [
      "biochem-acid-base",
      "Acid-base balance",
      2
     ],
     [
      "semio-gi-vomiting",
      "Nausea and vomiting",
      2
     ]
    ],
    "answer": "Metabolic alkalosis with respiratory compensation"
   },
   {
    "id": "b",
    "label": "Another guest",
    "list": "dx",
    "q": "A day later, another guest who ate homemade canned peppers has double vision and can't swallow. What now?",
    "ev": "He is fully awake, with no fever.",
    "hints": [
     "Double vision and drooping eyelids.",
     "Weakness that spreads downward.",
     "Wide pupils, dry mouth.",
     "A toxin blocks acetylcholine release.",
     "Home-canned food."
    ],
    "key": 3,
    "why": "Descending paralysis starting with the eyes and throat, in a clear-headed patient after home-canned food: botulism. The toxin blocks acetylcholine release at the synapse.",
    "contenders": [
     [
      "Botulism",
      "Descending paralysis, canned food."
     ],
     [
      "Guillain-Barré syndrome",
      "Ascending weakness after an infection."
     ],
     [
      "Myasthenia gravis",
      "Fatigable, no outbreak, normal pupils."
     ],
     [
      "Stroke",
      "Sudden, one-sided."
     ]
    ],
    "src": [
     [
      "infect-tiac",
      "Collective foodborne toxi-infections (TIAC)",
      2
     ],
     [
      "physio-muscle-workshop",
      "Muscle physiology workshop",
      2
     ]
    ],
    "answer": "Botulism",
    "enrich": "Botulism is a medical emergency. The antitoxin and breathing support save lives."
   }
  ],
  "n": 44
 },
 {
  "title": "Diarrhoea after antibiotics",
  "who": "Woman, 78",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "102"
   ],
   [
    "BP",
    "112/68"
   ],
   [
    "RR",
    "20"
   ],
   [
    "SpO₂",
    "96%"
   ],
   [
    "T",
    "38.2"
   ]
  ],
  "line": "On the ward for a hip fracture. Given amoxicillin-clavulanate for a chest infection last week. Now 8 foul, watery stools a day with cramps and fever.",
  "dx": "Clostridioides difficile colitis",
  "outcome": "Antibiotic stopped, oral vancomycin, isolation. She recovered.",
  "takeaways": [
   "Diarrhoea during or after antibiotics, in hospital: think C. difficile.",
   "Test the stool for the toxin.",
   "Stop the culprit antibiotic and isolate the patient."
  ],
  "stages": [
   {
    "id": "m",
    "label": "Stools",
    "list": "dmech",
    "q": "What kind of diarrhoea?",
    "ev": "She has cramps and a fever. A little mucus.",
    "hints": [
     "Fever.",
     "Cramping lower abdominal pain.",
     "Mucus in the stools.",
     "White cells 21,000/mm³.",
     "The colon wall is inflamed."
    ],
    "key": 4,
    "why": "Diarrhoea with fever, cramps, mucus and a high white count: inflammation of the colon wall, an invasive (inflammatory) diarrhoea.",
    "contenders": [
     [
      "Invasive diarrhoea",
      "Fever, mucus, inflamed colon."
     ],
     [
      "Osmotic diarrhoea",
      "Stops on fasting, no fever."
     ],
     [
      "Malabsorptive diarrhoea",
      "Greasy, chronic."
     ],
     [
      "False diarrhoea",
      "Liquid stool around a faecal impaction."
     ]
    ],
    "src": [
     [
      "semio-gi-dysentery",
      "Dysentery",
      2
     ]
    ],
    "answer": "Invasive diarrhoea"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is the likely cause?",
    "ev": "She is in a ward where two others have diarrhoea.",
    "hints": [
     "A week of broad-spectrum antibiotics.",
     "In hospital.",
     "Old age.",
     "The antibiotic killed her normal gut flora.",
     "Spores spread on hands."
    ],
    "key": 3,
    "why": "Colitis after broad-spectrum antibiotics in an elderly inpatient: C. difficile overgrows when the normal microbiota is wiped out.",
    "contenders": [
     [
      "Clostridioides difficile colitis",
      "Antibiotics, hospital, colitis."
     ],
     [
      "Ischaemic colitis",
      "Sudden pain and bloody stools, vascular."
     ],
     [
      "Inflammatory bowel disease",
      "Young, recurrent."
     ],
     [
      "Cholera",
      "Rice water, outbreak, no fever."
     ]
    ],
    "src": [
     [
      "semio-gi-dysentery",
      "Dysentery",
      2
     ],
     [
      "physio1-microbiota",
      "Intestinal microbiota",
      1
     ]
    ],
    "answer": "Clostridioides difficile colitis"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test confirms it?",
    "ev": "A stool sample is in the pot.",
    "hints": [
     "A stool test.",
     "Detects what the germ releases.",
     "Asked for after recent antibiotics.",
     "Not a simple culture.",
     "Toxins A and B."
    ],
    "key": 2,
    "why": "A stool test for C. difficile toxin confirms it in a patient with recent antibiotic use.",
    "contenders": [
     [
      "C. difficile toxin test",
      "Stool toxin after antibiotics."
     ],
     [
      "Stool microscopy",
      "For parasites and cells."
     ],
     [
      "Blood cultures",
      "Does not detect it."
     ],
     [
      "Amoebic serology",
      "For amoebiasis."
     ]
    ],
    "src": [
     [
      "semio-gi-dysentery",
      "Dysentery",
      2
     ]
    ],
    "answer": "C. difficile toxin test"
   },
   {
    "id": "a",
    "label": "Treatment",
    "list": "abx",
    "q": "The toxin is positive. Which antibiotic?",
    "ev": "Amoxicillin-clavulanate has been stopped.",
    "hints": [
     "Taken by mouth, so it stays in the gut.",
     "Barely absorbed.",
     "A glycopeptide.",
     "Not the IV form of the same drug.",
     "Metronidazole is an older alternative."
    ],
    "key": 1,
    "why": "Oral vancomycin is not absorbed, so it reaches the colon. IV vancomycin does not. Metronidazole is an alternative in mild cases.",
    "contenders": [
     [
      "Oral vancomycin",
      "Stays in the gut."
     ],
     [
      "IV vancomycin",
      "Does not reach the colon lumen."
     ],
     [
      "Oral amoxicillin-clavulanate",
      "The cause, not the cure."
     ],
     [
      "Oral ciprofloxacin",
      "Another broad-spectrum culprit."
     ]
    ],
    "src": [
     [
      "infect-atb-principles",
      "Principles of antibiotic therapy",
      2
     ],
     [
      "bacterio1-antibiotics",
      "Antibiotics",
      1
     ]
    ],
    "answer": "Oral vancomycin",
    "enrich": "Fidaxomicin is another option used in recurrences."
   },
   {
    "id": "c",
    "label": "Prevention",
    "list": "act",
    "q": "What must the ward do now?",
    "ev": "Two other patients have diarrhoea.",
    "hints": [
     "Spores survive alcohol gel.",
     "Wash hands with soap and water.",
     "Single room.",
     "Gloves and aprons.",
     "Clean surfaces with bleach."
    ],
    "key": 1,
    "why": "C. difficile spores resist alcohol gel. Isolation, soap-and-water hand washing, gloves and aprons and chlorine cleaning stop spread.",
    "contenders": [
     [
      "Isolation and hand washing",
      "Stops spores spreading."
     ],
     [
      "Alcohol gel only",
      "Spores survive it."
     ],
     [
      "Stop all antibiotics on the ward",
      "Not targeted, and does not stop spread."
     ],
     [
      "Abdominal CT first",
      "Does nothing for spread."
     ]
    ],
    "src": [
     [
      "semio-gi-dysentery",
      "Dysentery",
      2
     ]
    ],
    "answer": "Isolation and hand washing",
    "enrich": "Contact precautions are beyond the lecture."
   }
  ],
  "n": 45
 },
 {
  "title": "Pain moved to the right",
  "who": "Man, 19",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "108"
   ],
   [
    "BP",
    "118/70"
   ],
   [
    "RR",
    "20"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "38.1"
   ]
  ],
  "line": "Yesterday evening, vague pain around the navel. Overnight it moved to the lower right abdomen. He vomited once and isn't hungry.",
  "dx": "Acute appendicitis, perforated, with peritonitis",
  "outcome": "Appendicectomy and washout. IV antibiotics for 5 days.",
  "takeaways": [
   "Pain starting at the navel and moving to the right iliac fossa, with anorexia and fever: appendicitis.",
   "Delay leads to perforation and peritonitis.",
   "Peritonitis needs surgery and IV antibiotics covering gut bacteria and anaerobes."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Presentation",
    "list": "dx",
    "q": "What is your leading diagnosis?",
    "ev": "He winces when the car hit a bump on the way in.",
    "hints": [
     "The pain began around the navel.",
     "It moved to the lower right.",
     "Most tender at a point a third of the way from the iliac spine to the navel.",
     "Pressing on the left hurts on the right.",
     "No appetite, low fever."
    ],
    "key": 2,
    "why": "Periumbilical pain migrating to the right iliac fossa, tenderness at McBurney's point, anorexia and fever: acute appendicitis.",
    "contenders": [
     [
      "Appendicitis",
      "Migrating pain, McBurney point."
     ],
     [
      "Renal colic",
      "Loin to groin, restless."
     ],
     [
      "Gastroenteritis",
      "Diarrhoea first, diffuse."
     ],
     [
      "Acute cholecystitis",
      "Right upper quadrant."
     ]
    ],
    "src": [
     [
      "semio-gi-exam",
      "Digestive physical examination",
      2
     ],
     [
      "anat2-colon",
      "The colon and appendix",
      1
     ]
    ],
    "answer": "Appendicitis"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test confirms it in this adult before surgery?",
    "ev": "He is obese.",
    "hints": [
     "Cross-sectional imaging.",
     "Sees an inflamed, thick appendix.",
     "Sees fluid or abscess around it.",
     "Excludes other causes.",
     "With contrast."
    ],
    "key": 1,
    "why": "In an adult with an uncertain picture, CT shows the inflamed appendix and complications. Ultrasound is preferred in children and pregnancy.",
    "contenders": [
     [
      "Abdominal CT",
      "Shows the appendix in adults."
     ],
     [
      "Colonoscopy",
      "Dangerous in an acute abdomen."
     ],
     [
      "Upper GI endoscopy",
      "Wrong end."
     ],
     [
      "Barium swallow",
      "Oesophagus."
     ]
    ],
    "src": [
     [
      "semio-gi-exam",
      "Digestive physical examination",
      2
     ]
    ],
    "answer": "Abdominal CT"
   },
   {
    "id": "p",
    "label": "Hours later",
    "list": "dx",
    "q": "Surgery is delayed. The whole abdomen is now rigid. What happened?",
    "ev": "Bowel sounds are silent.",
    "hints": [
     "Sudden spread of pain.",
     "Board-like rigidity.",
     "Rebound tenderness everywhere.",
     "Silent abdomen.",
     "The appendix burst."
    ],
    "key": 1,
    "why": "Generalised rigidity with rebound tenderness and a silent abdomen after appendicitis: perforation and peritonitis.",
    "contenders": [
     [
      "Peritonitis",
      "Rigid, silent abdomen."
     ],
     [
      "Intestinal obstruction",
      "Distension and loud sounds early."
     ],
     [
      "Appendicitis",
      "Still local, not the whole abdomen."
     ],
     [
      "Irritable bowel syndrome",
      "Chronic, benign."
     ]
    ],
    "src": [
     [
      "semio-gi-exam",
      "Digestive physical examination",
      2
     ],
     [
      "fa-digestive",
      "Digestive and nutrition function",
      2
     ]
    ],
    "answer": "Peritonitis"
   },
   {
    "id": "s",
    "label": "Shock",
    "list": "shock",
    "q": "BP 86/50, warm hands, lactate 4. Which shock?",
    "ev": "Fever 39.4.",
    "hints": [
     "Fever.",
     "Warm hands early.",
     "Flat neck veins.",
     "Infection in the peritoneum.",
     "Vasodilation."
    ],
    "key": 3,
    "why": "Hypotension with warm skin, fever and high lactate in peritonitis: septic shock.",
    "contenders": [
     [
      "Septic shock",
      "Infection, vasodilation."
     ],
     [
      "Hypovolaemic shock",
      "Can add to it, but no fever alone."
     ],
     [
      "Obstructive shock",
      "Distended veins."
     ],
     [
      "Anaphylactic shock",
      "Allergen."
     ]
    ],
    "src": [
     [
      "fa-cardiovascular",
      "Cardiovascular function: shock",
      2
     ]
    ],
    "answer": "Septic shock"
   },
   {
    "id": "a",
    "label": "Antibiotics",
    "list": "abx",
    "q": "Which IV antibiotics with the surgery?",
    "ev": "Gut bacteria spilled into the abdomen.",
    "hints": [
     "Must cover Gram-negative gut bacteria.",
     "Must cover anaerobes.",
     "Two drugs.",
     "A third-generation cephalosporin.",
     "Plus a nitroimidazole."
    ],
    "key": 1,
    "why": "Peritonitis from the gut needs cover for enterobacteria and anaerobes: a third-generation cephalosporin with metronidazole.",
    "contenders": [
     [
      "IV ceftriaxone + metronidazole",
      "Enterobacteria and anaerobes."
     ],
     [
      "IV ceftriaxone",
      "Misses the anaerobes."
     ],
     [
      "Oral amoxicillin",
      "Oral and too narrow."
     ],
     [
      "IV vancomycin",
      "Gram-positive only."
     ]
    ],
    "src": [
     [
      "infect-atb-principles",
      "Principles of antibiotic therapy",
      2
     ],
     [
      "bacterio1-antibiotics",
      "Antibiotics",
      1
     ]
    ],
    "answer": "IV ceftriaxone + metronidazole",
    "enrich": "This regimen is beyond the lecture."
   }
  ],
  "n": 46
 },
 {
  "title": "No wind for three days",
  "who": "Man, 72",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "104"
   ],
   [
    "BP",
    "128/78"
   ],
   [
    "RR",
    "22"
   ],
   [
    "SpO₂",
    "96%"
   ],
   [
    "T",
    "37.2"
   ]
  ],
  "line": "Constipated for months, with thinner stools and blood on the paper now and then. For three days, no stool and no wind. His belly is swelling and he has started vomiting.",
  "dx": "Large bowel obstruction from a sigmoid colon cancer",
  "outcome": "A stent relieved the obstruction, then surgery removed the tumour.",
  "takeaways": [
   "No stool, no wind, distension and vomiting: intestinal obstruction.",
   "Change in bowel habit and rectal blood in an older man: colorectal cancer.",
   "CT shows the level and cause of an obstruction."
  ],
  "stages": [
   {
    "id": "o",
    "label": "Presentation",
    "list": "dx",
    "q": "What is happening?",
    "ev": "His abdomen is distended and drum-like.",
    "hints": [
     "No stool or wind for three days.",
     "The abdomen is swollen and tympanic.",
     "Loud, high-pitched bowel sounds.",
     "Vomiting started late.",
     "Something is blocking the bowel."
    ],
    "key": 4,
    "why": "Absent stool and gas, distension, tympany, loud bowel sounds and late vomiting: a large bowel obstruction.",
    "contenders": [
     [
      "Intestinal obstruction",
      "No stool or gas, distended."
     ],
     [
      "Slow-transit constipation",
      "Chronic, still passes gas."
     ],
     [
      "Peritonitis",
      "Rigid, silent."
     ],
     [
      "Gastroparesis",
      "Early vomiting, no distension of the colon."
     ]
    ],
    "src": [
     [
      "semio-gi-vomiting",
      "Nausea and vomiting",
      2
     ],
     [
      "semio-gi-constipation",
      "Constipation",
      2
     ]
    ],
    "answer": "Intestinal obstruction"
   },
   {
    "id": "t",
    "label": "Imaging",
    "list": "test",
    "q": "Which test shows the level and the cause?",
    "ev": "He is stable.",
    "hints": [
     "Cross-sectional imaging.",
     "Shows dilated colon above.",
     "Shows a mass at the transition.",
     "Looks for liver spread at the same time.",
     "With contrast."
    ],
    "key": 2,
    "why": "CT shows dilated bowel above a transition point, the cause (here a mass) and metastases.",
    "contenders": [
     [
      "Abdominal CT",
      "Level, cause and spread."
     ],
     [
      "Colonoscopy",
      "Risky with a blocked, distended colon."
     ],
     [
      "Barium swallow",
      "Oesophagus only."
     ],
     [
      "Abdominal ultrasound",
      "Gas hides the colon."
     ]
    ],
    "src": [
     [
      "semio-gi-constipation",
      "Constipation",
      2
     ]
    ],
    "answer": "Abdominal CT"
   },
   {
    "id": "d",
    "label": "Cause",
    "list": "dx",
    "q": "An irregular mass narrows the sigmoid colon. Diagnosis?",
    "ev": "He mentions the months before.",
    "hints": [
     "Change in bowel habit.",
     "Thin stools.",
     "Blood on the paper.",
     "Weight loss.",
     "Over 50."
    ],
    "key": 0,
    "why": "An older man with a change in bowel habit, rectal bleeding and a narrowing sigmoid mass: colorectal cancer.",
    "contenders": [
     [
      "Colorectal cancer",
      "Habit change, bleeding, mass."
     ],
     [
      "Diverticular disease",
      "Left-sided pain and fever, no mass."
     ],
     [
      "Haemorrhoids",
      "Bright blood, no obstruction."
     ],
     [
      "Irritable bowel syndrome",
      "No blood, no mass."
     ]
    ],
    "src": [
     [
      "semio-gi-constipation",
      "Constipation",
      2
     ],
     [
      "semio-gi-bleeding",
      "Gastrointestinal bleeding",
      2
     ]
    ],
    "answer": "Colorectal cancer"
   },
   {
    "id": "b",
    "label": "The bleeding",
    "list": "bleed",
    "q": "What was the blood on the paper?",
    "ev": "Bright red, small amounts, for months.",
    "hints": [
     "Red, not black.",
     "From below.",
     "Small, repeated.",
     "Beyond the ligament of Treitz.",
     "From the colon or rectum."
    ],
    "key": 3,
    "why": "Bright red blood from the anus comes from below the ligament of Treitz: lower GI bleeding.",
    "contenders": [
     [
      "Lower GI bleeding",
      "Red blood from below."
     ],
     [
      "Upper GI bleeding",
      "Haematemesis or melaena."
     ],
     [
      "Small bowel bleeding",
      "Hidden, hard to localise."
     ],
     [
      "Haemoptysis",
      "Coughed up."
     ]
    ],
    "src": [
     [
      "semio-gi-bleeding",
      "Gastrointestinal bleeding",
      2
     ]
    ],
    "answer": "Lower GI bleeding"
   },
   {
    "id": "c",
    "label": "After the stent",
    "list": "test",
    "q": "Which test checks the rest of the colon?",
    "ev": "The obstruction has been relieved.",
    "hints": [
     "A camera through the anus.",
     "Sees the whole colon.",
     "Takes biopsies.",
     "Looks for a second tumour.",
     "Removes polyps."
    ],
    "key": 0,
    "why": "Once the bowel is unblocked, colonoscopy gives a biopsy and checks the whole colon for other tumours or polyps.",
    "contenders": [
     [
      "Colonoscopy",
      "Biopsy, whole colon."
     ],
     [
      "Faecal occult blood test",
      "A screening test, not for a known tumour."
     ],
     [
      "Upper GI endoscopy",
      "Wrong end."
     ],
     [
      "ERCP",
      "Bile ducts."
     ]
    ],
    "src": [
     [
      "semio-gi-constipation",
      "Constipation",
      2
     ],
     [
      "semio-gi-bleeding",
      "Gastrointestinal bleeding",
      2
     ]
    ],
    "answer": "Colonoscopy"
   }
  ],
  "n": 47
 },
 {
  "title": "Slow, cold and sleepy",
  "who": "Woman, 74",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "46"
   ],
   [
    "BP",
    "96/58"
   ],
   [
    "RR",
    "8"
   ],
   [
    "SpO₂",
    "90%"
   ],
   [
    "T",
    "33.8"
   ]
  ],
  "line": "Lives alone. Two years of tiredness, weight gain and feeling cold. Stopped her thyroid tablets months ago. Found drowsy at home in winter.",
  "dx": "Hashimoto's hypothyroidism, decompensated into myxoedema coma",
  "outcome": "IV thyroid hormone with hydrocortisone, slow rewarming and ventilation. She recovered and takes levothyroxine daily.",
  "takeaways": [
   "Tiredness, cold intolerance, weight gain and a slow pulse: hypothyroidism.",
   "High TSH with low FT4: primary hypothyroidism. Anti-TPO antibodies give the cause.",
   "Hypothermia, drowsiness and slow breathing in a hypothyroid patient: myxoedema coma."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Thyroid tests",
    "list": "thy",
    "q": "TSH 86 mU/L, FT4 3 pmol/L. How do you read it?",
    "ev": "Her daughter brings the last blood results.",
    "hints": [
     "FT4 is very low.",
     "TSH is very high.",
     "The pituitary is shouting at a failing gland.",
     "The problem is in the thyroid itself.",
     "Not central: TSH would be low."
    ],
    "key": 2,
    "why": "Low FT4 with a high TSH: the thyroid fails and the pituitary responds. Primary hypothyroidism.",
    "contenders": [
     [
      "Primary hypothyroidism",
      "Low FT4, high TSH."
     ],
     [
      "Central hypothyroidism",
      "Low FT4 with low or normal TSH."
     ],
     [
      "Subclinical hypothyroidism",
      "High TSH, FT4 still normal."
     ],
     [
      "Primary hyperthyroidism",
      "Low TSH, high FT4."
     ]
    ],
    "src": [
     [
      "semio-endo-thyroid",
      "Thyroid semiology",
      2
     ],
     [
      "biochem-thyroid",
      "Thyroid hormones",
      2
     ]
    ],
    "answer": "Primary hypothyroidism"
   },
   {
    "id": "c",
    "label": "Cause",
    "list": "test",
    "q": "Which test finds the cause?",
    "ev": "She has a small, firm, painless goitre.",
    "hints": [
     "A blood test.",
     "Antibodies against a thyroid enzyme.",
     "Strongly positive in an autoimmune thyroiditis.",
     "The commonest cause of hypothyroidism where iodine is enough.",
     "Thyroid peroxidase."
    ],
    "key": 4,
    "why": "Anti-thyroid peroxidase antibodies point to Hashimoto's autoimmune thyroiditis.",
    "contenders": [
     [
      "Anti-TPO antibodies",
      "Autoimmune cause."
     ],
     [
      "Thyroid scintigraphy",
      "For hyperthyroidism, not here."
     ],
     [
      "Fine-needle aspiration",
      "For a suspicious nodule."
     ],
     [
      "Pituitary MRI",
      "For central causes."
     ]
    ],
    "src": [
     [
      "semio-endo-thyroid",
      "Thyroid semiology",
      2
     ],
     [
      "biochem-thyroid",
      "Thyroid hormones",
      2
     ]
    ],
    "answer": "Anti-TPO antibodies"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is the underlying disease?",
    "ev": "Anti-TPO is strongly positive.",
    "hints": [
     "Autoimmune.",
     "Firm, painless goitre.",
     "Slowly progressive.",
     "Much commoner in women.",
     "Lymphocytes destroy the gland."
    ],
    "key": 4,
    "why": "Autoimmune destruction of the thyroid with anti-TPO antibodies and a firm goitre: Hashimoto's thyroiditis.",
    "contenders": [
     [
      "Hashimoto's thyroiditis",
      "Autoimmune, anti-TPO."
     ],
     [
      "Graves' disease",
      "Autoimmune too, but hyperthyroid."
     ],
     [
      "Subacute thyroiditis",
      "Painful, after a virus."
     ],
     [
      "Thyroid cancer",
      "A nodule, normal function."
     ]
    ],
    "src": [
     [
      "semio-endo-thyroid",
      "Thyroid semiology",
      2
     ]
    ],
    "answer": "Hashimoto's thyroiditis"
   },
   {
    "id": "m",
    "label": "Now",
    "list": "dx",
    "q": "Temperature 33.8, RR 8, GCS 9. What is this?",
    "ev": "She stopped her tablets and it is winter.",
    "hints": [
     "Very low temperature.",
     "Slow breathing.",
     "Drowsy, almost unrousable.",
     "Slow heart, low blood pressure.",
     "Triggered by cold and stopping treatment."
    ],
    "key": 4,
    "why": "Hypothermia, hypoventilation, bradycardia and coma in untreated hypothyroidism: myxoedema coma, an emergency.",
    "contenders": [
     [
      "Myxoedema coma",
      "Hypothermia, coma, hypothyroid."
     ],
     [
      "Stroke",
      "Focal signs, normal temperature."
     ],
     [
      "Hypoglycaemia",
      "Check glucose. It can lower the temperature, but does not explain the high TSH and low FT4."
     ],
     [
      "Adrenal crisis",
      "Hypotension and vomiting, not hypothermia first."
     ]
    ],
    "src": [
     [
      "semio-endo-thyroid",
      "Thyroid semiology",
      2
     ],
     [
      "fa-endocrine",
      "Endocrine function: endocrine crises",
      2
     ]
    ],
    "answer": "Myxoedema coma"
   },
   {
    "id": "g",
    "label": "Her gas",
    "list": "gas",
    "q": "pH 7.23, PaCO₂ 64 mmHg, HCO₃⁻ 26 mmol/L. How do you read it?",
    "ev": "She barely breathes.",
    "hints": [
     "The pH is low.",
     "PaCO₂ is high.",
     "Bicarbonate is only a little up.",
     "Slow, shallow breathing.",
     "The kidneys have not caught up."
    ],
    "key": 3,
    "why": "Low pH with high PaCO₂ and a near-normal bicarbonate: acute respiratory acidosis from hypoventilation.",
    "contenders": [
     [
      "Acute respiratory acidosis",
      "Low pH, high PaCO₂."
     ],
     [
      "Metabolic acidosis",
      "Low bicarbonate, low PaCO₂."
     ],
     [
      "Compensated respiratory acidosis",
      "pH would be near normal."
     ],
     [
      "Metabolic alkalosis",
      "High pH."
     ]
    ],
    "src": [
     [
      "biochem-acid-base",
      "Acid-base balance",
      2
     ]
    ],
    "answer": "Acute respiratory acidosis"
   }
  ],
  "n": 48
 },
 {
  "title": "A sore neck after the flu",
  "who": "Woman, 36",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "112"
   ],
   [
    "BP",
    "128/76"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "37.9"
   ]
  ],
  "line": "Two weeks after a bad cold, her neck hurts in front, the pain spreading to her ears. Palpitations, sweats and shaky hands.",
  "dx": "Subacute (de Quervain) thyroiditis",
  "outcome": "Anti-inflammatory treatment and a beta-blocker. She was briefly hypothyroid, then recovered fully.",
  "takeaways": [
   "A painful, tender thyroid after a viral illness: subacute thyroiditis.",
   "Thyrotoxicosis from leaking hormone, not overproduction: scintigraphy shows no uptake.",
   "Treat symptoms. It settles by itself."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Tests",
    "list": "thy",
    "q": "TSH < 0.01, FT4 42 pmol/L. How do you read it?",
    "ev": "Her heart races.",
    "hints": [
     "FT4 is high.",
     "TSH is suppressed.",
     "The problem is not in the pituitary.",
     "Too much thyroid hormone in the blood.",
     "The gland is the source."
    ],
    "key": 1,
    "why": "High FT4 with a suppressed TSH: thyrotoxicosis coming from the thyroid. Whether the gland overproduces or leaks is the next question.",
    "contenders": [
     [
      "Thyrotoxicosis of thyroid origin",
      "High FT4, low TSH."
     ],
     [
      "TSH-secreting adenoma",
      "TSH would be high."
     ],
     [
      "Subclinical hyperthyroidism",
      "FT4 would be normal."
     ],
     [
      "Primary hypothyroidism",
      "FT4 low."
     ]
    ],
    "src": [
     [
      "semio-endo-thyroid",
      "Thyroid semiology",
      2
     ],
     [
      "biochem-thyroid",
      "Thyroid hormones",
      2
     ]
    ],
    "answer": "Thyrotoxicosis of thyroid origin"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is the cause?",
    "ev": "The thyroid is very tender to touch.",
    "hints": [
     "Two weeks after a viral illness.",
     "The front of the neck hurts.",
     "Pain spreads to the ears and jaw.",
     "Fever and a high CRP.",
     "The gland is tender."
    ],
    "key": 2,
    "why": "A painful, tender thyroid with fever after a viral infection: subacute (de Quervain) thyroiditis.",
    "contenders": [
     [
      "Subacute thyroiditis",
      "Painful, after a virus."
     ],
     [
      "Graves' disease",
      "Painless, eye signs."
     ],
     [
      "Toxic adenoma",
      "Painless nodule."
     ],
     [
      "Hashimoto's thyroiditis",
      "Painless, hypothyroid."
     ]
    ],
    "src": [
     [
      "semio-endo-thyroid",
      "Thyroid semiology",
      2
     ]
    ],
    "answer": "Subacute thyroiditis"
   },
   {
    "id": "s",
    "label": "Scan",
    "list": "test",
    "q": "Which test separates a leaking gland from an overactive one?",
    "ev": "Graves disease is still possible.",
    "hints": [
     "A nuclear medicine test.",
     "Shows how much tracer the gland traps.",
     "Graves: high uptake everywhere.",
     "Thyroiditis: almost none.",
     "Technetium or iodine."
    ],
    "key": 3,
    "why": "Scintigraphy shows almost no uptake in thyroiditis (hormone leaks from damaged cells) but high uptake in Graves' disease or toxic nodules.",
    "contenders": [
     [
      "Thyroid scintigraphy",
      "Low uptake in thyroiditis."
     ],
     [
      "Fine-needle aspiration",
      "For nodules."
     ],
     [
      "Anti-TPO antibodies",
      "For Hashimoto's."
     ],
     [
      "Pituitary MRI",
      "For central causes."
     ]
    ],
    "src": [
     [
      "semio-endo-thyroid",
      "Thyroid semiology",
      2
     ]
    ],
    "answer": "Thyroid scintigraphy"
   },
   {
    "id": "b",
    "label": "Symptoms",
    "list": "edrug",
    "q": "What eases her palpitations and tremor?",
    "ev": "Her pulse is 112 at rest.",
    "hints": [
     "It slows the heart.",
     "It calms the tremor.",
     "Blocks adrenergic effects of thyroid hormone.",
     "Avoid in asthma.",
     "Propranolol."
    ],
    "key": 4,
    "why": "A beta-blocker controls palpitations, tremor and anxiety while the thyroiditis settles. Antithyroid drugs do not help, since the gland is not overproducing.",
    "contenders": [
     [
      "Beta-blocker",
      "Controls adrenergic symptoms."
     ],
     [
      "IV hydrocortisone",
      "For adrenal crisis."
     ],
     [
      "Levothyroxine",
      "Would make her worse."
     ],
     [
      "IM adrenaline",
      "Anaphylaxis."
     ]
    ],
    "src": [
     [
      "semio-endo-thyroid",
      "Thyroid semiology",
      2
     ],
     [
      "pharma-dynamics",
      "Pharmacodynamics",
      2
     ]
    ],
    "answer": "Beta-blocker"
   },
   {
    "id": "l",
    "label": "Six weeks later",
    "list": "thy",
    "q": "TSH 9.5 mU/L, FT4 8 pmol/L. Now?",
    "ev": "She feels tired and cold.",
    "hints": [
     "FT4 is now low.",
     "TSH has risen.",
     "The stores leaked out and are empty.",
     "The gland has not yet recovered.",
     "Usually temporary."
    ],
    "key": 3,
    "why": "Low FT4 with a high TSH: a hypothyroid phase after thyroiditis, as the emptied gland recovers.",
    "contenders": [
     [
      "Primary hypothyroidism",
      "Low FT4, high TSH."
     ],
     [
      "Central hypothyroidism",
      "TSH would not be high."
     ],
     [
      "Normal thyroid function",
      "FT4 is low."
     ],
     [
      "Thyrotoxicosis of thyroid origin",
      "The earlier phase."
     ]
    ],
    "src": [
     [
      "semio-endo-thyroid",
      "Thyroid semiology",
      2
     ],
     [
      "biochem-thyroid",
      "Thyroid hormones",
      2
     ]
    ],
    "answer": "Primary hypothyroidism"
   }
  ],
  "n": 49
 },
 {
  "title": "Milk without a baby",
  "who": "Woman, 26",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "72"
   ],
   [
    "BP",
    "114/70"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "No periods for 8 months. Milky discharge from both breasts. Not pregnant. Headaches lately.",
  "dx": "Prolactin-secreting pituitary macroadenoma (prolactinoma)",
  "outcome": "Cabergoline shrank the tumour, her periods came back and the headaches stopped.",
  "takeaways": [
   "Amenorrhoea with galactorrhoea: check prolactin, after excluding pregnancy.",
   "A pituitary tumour pressing on the chiasm cuts the outer visual fields.",
   "Prolactinomas are treated with a dopamine agonist first, not surgery."
  ],
  "stages": [
   {
    "id": "t1",
    "label": "First test",
    "list": "test",
    "q": "Pregnancy test negative. Which blood test next?",
    "ev": "She has galactorrhoea on gentle pressure.",
    "hints": [
     "A pituitary hormone.",
     "Made by lactotroph cells.",
     "Normally kept in check by dopamine.",
     "High levels stop ovulation.",
     "It makes milk."
    ],
    "key": 4,
    "why": "Amenorrhoea and galactorrhoea in a non-pregnant woman: measure prolactin.",
    "contenders": [
     [
      "Prolactin",
      "Galactorrhoea and amenorrhoea."
     ],
     [
      "IGF-1",
      "For acromegaly."
     ],
     [
      "Cortisol and ACTH",
      "For Cushing or adrenal failure."
     ],
     [
      "HbA1c",
      "For diabetes."
     ]
    ],
    "src": [
     [
      "semio-endo-pituitary",
      "Pituitary semiology",
      2
     ]
    ],
    "answer": "Prolactin"
   },
   {
    "id": "t2",
    "label": "Image",
    "list": "test",
    "q": "Prolactin is 280 ng/mL, many times normal. Which image?",
    "ev": "She takes no drugs that raise prolactin.",
    "hints": [
     "Of the sella turcica.",
     "With gadolinium.",
     "Sees a tumour under 1 cm or over 1 cm.",
     "Shows the chiasm above.",
     "No radiation."
    ],
    "key": 2,
    "why": "Very high prolactin without a drug cause: pituitary MRI to look for a prolactinoma and measure it.",
    "contenders": [
     [
      "Pituitary MRI",
      "Images the pituitary."
     ],
     [
      "Brain CT",
      "Far less detail of the sella."
     ],
     [
      "Thyroid ultrasound",
      "Wrong gland."
     ],
     [
      "Visual field test",
      "Useful, but does not show the tumour."
     ]
    ],
    "src": [
     [
      "semio-endo-pituitary",
      "Pituitary semiology",
      2
     ]
    ],
    "answer": "Pituitary MRI"
   },
   {
    "id": "f",
    "label": "Eyes",
    "list": "field",
    "q": "The tumour is 2 cm and lifts the chiasm. Which field defect first?",
    "ev": "She bumps into door frames.",
    "hints": [
     "Both eyes.",
     "The outer halves.",
     "Pressure from below.",
     "Crossing fibres from the nasal retinas.",
     "Upper part first."
    ],
    "key": 3,
    "why": "A pituitary tumour presses the chiasm from below, first on the crossing fibres from the lower nasal retinas: bitemporal superior quadrantanopia, then bitemporal hemianopia.",
    "contenders": [
     [
      "Bitemporal superior quadrantanopia",
      "From below, upper outer fields first."
     ],
     [
      "Bitemporal hemianopia",
      "Later, as it grows."
     ],
     [
      "Homonymous hemianopia",
      "Behind the chiasm."
     ],
     [
      "Central scotoma",
      "Optic nerve."
     ]
    ],
    "src": [
     [
      "semio-endo-pituitary",
      "Pituitary semiology",
      2
     ],
     [
      "physio-vision",
      "Physiology of vision",
      2
     ]
    ],
    "answer": "Bitemporal superior quadrantanopia"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is the tumour?",
    "ev": "The headaches and visual loss came with it.",
    "hints": [
     "Pituitary adenoma.",
     "Very high prolactin.",
     "Bigger than 1 cm: a macroadenoma.",
     "Galactorrhoea and amenorrhoea.",
     "Pressure on the chiasm."
    ],
    "key": 1,
    "why": "A pituitary macroadenoma with very high prolactin: a prolactinoma.",
    "contenders": [
     [
      "Prolactinoma",
      "Very high prolactin."
     ],
     [
      "Acromegaly",
      "High IGF-1, coarse features."
     ],
     [
      "Pituitary apoplexy",
      "Sudden headache, bleeding."
     ],
     [
      "Hypopituitarism",
      "Low hormones, no galactorrhoea."
     ]
    ],
    "src": [
     [
      "semio-endo-pituitary",
      "Pituitary semiology",
      2
     ]
    ],
    "answer": "Prolactinoma"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "edrug",
    "q": "First-line treatment?",
    "ev": "She wants to keep her fertility.",
    "hints": [
     "A pill.",
     "Mimics the brake on prolactin.",
     "Shrinks the tumour.",
     "Restores periods.",
     "Acts on D2 receptors."
    ],
    "key": 1,
    "why": "Dopamine normally inhibits prolactin. A dopamine agonist such as cabergoline lowers prolactin and shrinks most prolactinomas, even large ones.",
    "contenders": [
     [
      "Cabergoline",
      "Dopamine agonist, first line."
     ],
     [
      "Levothyroxine",
      "For hypothyroidism."
     ],
     [
      "IV hydrocortisone",
      "For adrenal crisis."
     ],
     [
      "Beta-blocker",
      "No role here."
     ]
    ],
    "src": [
     [
      "semio-endo-pituitary",
      "Pituitary semiology",
      2
     ],
     [
      "physio1-hypothalamus-pituitary",
      "Hypothalamus and pituitary",
      1
     ]
    ],
    "answer": "Cabergoline",
    "enrich": "Cabergoline is beyond the slides. Dopamine is the hypothalamic brake on prolactin, which is why dopamine agonists are first-line treatment."
   }
  ],
  "n": 50
 },
 {
  "title": "Thirsty after the crash",
  "who": "Man, 24",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "96"
   ],
   [
    "BP",
    "116/72"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "37.0"
   ]
  ],
  "line": "Motorbike accident with a head injury a week ago. Now passing urine every hour, more than 8 litres a day, and drinking constantly. Not diabetic.",
  "dx": "Central diabetes insipidus after head injury",
  "outcome": "Desmopressin controlled the urine. It recovered over three months.",
  "takeaways": [
   "Large volumes of dilute urine with thirst, normal glucose: diabetes insipidus.",
   "No ADH means the collecting duct cannot reabsorb water.",
   "If desmopressin concentrates the urine, the cause is central."
  ],
  "stages": [
   {
    "id": "g",
    "label": "First check",
    "list": "test",
    "q": "He passes litres of urine. What do you check at the bedside first?",
    "ev": "He drinks 9 litres a day.",
    "hints": [
     "A finger prick.",
     "Excludes the commonest cause of polyuria.",
     "Sugar spilling into the urine pulls water.",
     "Takes seconds.",
     "Normal here."
    ],
    "key": 2,
    "why": "The commonest cause of polyuria with thirst is diabetes mellitus. A normal glucose sends you to diabetes insipidus.",
    "contenders": [
     [
      "Capillary blood glucose",
      "Excludes diabetes mellitus."
     ],
     [
      "Brain CT",
      "Later, for the cause."
     ],
     [
      "Thyroid scintigraphy",
      "Unrelated."
     ],
     [
      "ECG",
      "Not the first step."
     ]
    ],
    "src": [
     [
      "semio-endo-diabetes",
      "Diabetes semiology",
      2
     ],
     [
      "semio-endo-pituitary",
      "Pituitary semiology",
      2
     ]
    ],
    "answer": "Capillary blood glucose"
   },
   {
    "id": "l",
    "label": "Lab",
    "list": "dx",
    "q": "Sodium 149 mmol/L, urine very dilute. Diagnosis?",
    "ev": "Glucose is normal.",
    "hints": [
     "Large volumes of urine.",
     "Dilute urine, low osmolality.",
     "Plasma sodium a little high.",
     "After a head injury.",
     "No ADH effect."
    ],
    "key": 4,
    "why": "Polyuria of dilute urine with a high sodium after a head injury: diabetes insipidus, lack of ADH effect.",
    "contenders": [
     [
      "Diabetes insipidus",
      "Dilute urine, no ADH."
     ],
     [
      "Type 1 diabetes",
      "Glucose would be high."
     ],
     [
      "SIADH",
      "The opposite: concentrated urine, low sodium."
     ],
     [
      "Hyperosmolar state",
      "Very high glucose."
     ]
    ],
    "src": [
     [
      "physio-renal-nephron",
      "Renal physiology 2: physiology of the nephron",
      2
     ],
     [
      "biochem-water",
      "Hydro-electrolytic balance",
      2
     ]
    ],
    "answer": "Diabetes insipidus"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test proves it?",
    "ev": "He is watched closely in the unit.",
    "hints": [
     "Drinking is stopped under watch.",
     "Urine stays dilute despite thirst.",
     "Weight and sodium are watched.",
     "Then a dose of synthetic ADH.",
     "Tells central from nephrogenic."
    ],
    "key": 3,
    "why": "Water deprivation (the concentration test): the urine stays dilute in diabetes insipidus. Desmopressin then concentrates it if the cause is central.",
    "contenders": [
     [
      "Water deprivation test",
      "Proves the lack of concentration."
     ],
     [
      "Synacthen test",
      "For adrenal insufficiency."
     ],
     [
      "Urine dipstick for ketones",
      "For ketosis."
     ],
     [
      "Prolactin",
      "Not for polyuria."
     ]
    ],
    "src": [
     [
      "biochem-renal",
      "Renal biochemical exploration",
      2
     ],
     [
      "physio-renal-nephron",
      "Renal physiology 2: physiology of the nephron",
      2
     ]
    ],
    "answer": "Water deprivation test"
   },
   {
    "id": "m",
    "label": "Mechanism",
    "list": "dx",
    "q": "After desmopressin his urine concentrates. Where is the problem?",
    "ev": "His kidneys respond.",
    "hints": [
     "The kidneys work when given ADH.",
     "So the hormone was missing.",
     "Made in the hypothalamus.",
     "Released by the posterior pituitary.",
     "Damaged in the head injury."
    ],
    "key": 4,
    "why": "The kidney responds to desmopressin, so ADH was missing: central diabetes insipidus, from damage to the hypothalamus or posterior pituitary.",
    "contenders": [
     [
      "Central diabetes insipidus",
      "ADH missing, kidneys respond."
     ],
     [
      "Nephrogenic diabetes insipidus",
      "Kidneys would not respond."
     ],
     [
      "SIADH",
      "The opposite."
     ],
     [
      "Chronic kidney disease",
      "No."
     ]
    ],
    "src": [
     [
      "semio-endo-pituitary",
      "Pituitary semiology",
      2
     ],
     [
      "physio1-hypothalamus-pituitary",
      "Hypothalamus and pituitary",
      1
     ]
    ],
    "answer": "Central diabetes insipidus",
    "enrich": "Strictly, the diagnosis is central diabetes insipidus, a posterior pituitary failure."
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "edrug",
    "q": "What do you give him?",
    "ev": "He is tired of the toilet.",
    "hints": [
     "Replaces the missing hormone.",
     "A synthetic analogue.",
     "Nasal spray, tablet or injection.",
     "Acts on V2 receptors.",
     "Watch for low sodium."
    ],
    "key": 3,
    "why": "Desmopressin, a synthetic ADH analogue acting on V2 receptors, inserts aquaporins in the collecting duct and concentrates the urine.",
    "contenders": [
     [
      "Desmopressin",
      "Replaces ADH."
     ],
     [
      "Saline bolus",
      "Replaces salt and water, not the missing hormone."
     ],
     [
      "IV insulin",
      "For high glucose."
     ],
     [
      "IV hydrocortisone",
      "For adrenal crisis."
     ]
    ],
    "src": [
     [
      "semio-endo-pituitary",
      "Pituitary semiology",
      2
     ],
     [
      "physio-renal-nephron",
      "Renal physiology 2: physiology of the nephron",
      2
     ]
    ],
    "answer": "Desmopressin"
   }
  ],
  "n": 51
 },
 {
  "title": "Tanned in winter",
  "who": "Man, 38",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "118"
   ],
   [
    "BP",
    "82/50"
   ],
   [
    "RR",
    "22"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "37.6"
   ]
  ],
  "line": "Months of tiredness, weight loss, craving salt. His skin and gums have darkened. Vomiting since yesterday with a stomach bug.",
  "dx": "Primary adrenal insufficiency (Addison's disease) in an adrenal crisis",
  "outcome": "IV hydrocortisone and saline. Now on hydrocortisone and fludrocortisone, with a steroid card.",
  "takeaways": [
   "Tiredness, weight loss, salt craving and dark skin: think Addison's disease.",
   "Low sodium, high potassium: aldosterone is missing too.",
   "High ACTH with low cortisol: the adrenal itself fails."
  ],
  "stages": [
   {
    "id": "c",
    "label": "Now",
    "list": "dx",
    "q": "BP 82/50 with vomiting. What is happening?",
    "ev": "He is drowsy and his abdomen hurts.",
    "hints": [
     "Low blood pressure.",
     "Vomiting and abdominal pain.",
     "Sodium 124, potassium 6.1.",
     "A minor infection set it off.",
     "Months of tiredness before."
    ],
    "key": 3,
    "why": "Shock with vomiting, abdominal pain, low sodium and high potassium, triggered by an infection: an adrenal crisis.",
    "contenders": [
     [
      "Adrenal crisis",
      "Shock, low Na, high K."
     ],
     [
      "Gastroenteritis",
      "Does not cause high potassium and dark skin."
     ],
     [
      "Septic shock",
      "Fever and a source, no high potassium."
     ],
     [
      "Diabetic ketoacidosis",
      "High glucose and ketones."
     ]
    ],
    "src": [
     [
      "semio-endo-adrenal",
      "Adrenal semiology",
      2
     ],
     [
      "fa-endocrine",
      "Endocrine function: endocrine crises",
      2
     ]
    ],
    "answer": "Adrenal crisis"
   },
   {
    "id": "r",
    "label": "First drug",
    "list": "edrug",
    "q": "Which drug do you give at once, before results?",
    "ev": "A blood sample is taken first.",
    "hints": [
     "A steroid.",
     "IV, high dose.",
     "Has glucocorticoid and some mineralocorticoid effect.",
     "With saline.",
     "Do not wait for the cortisol result."
    ],
    "key": 4,
    "why": "Suspected adrenal crisis: take a sample, then give IV hydrocortisone and saline immediately.",
    "contenders": [
     [
      "IV hydrocortisone",
      "Life-saving, immediate."
     ],
     [
      "Noradrenaline",
      "Works poorly until cortisol is given."
     ],
     [
      "IV insulin",
      "For DKA."
     ],
     [
      "IM adrenaline",
      "Anaphylaxis."
     ]
    ],
    "src": [
     [
      "semio-endo-adrenal",
      "Adrenal semiology",
      2
     ],
     [
      "fa-endocrine",
      "Endocrine function: endocrine crises",
      2
     ]
    ],
    "answer": "IV hydrocortisone"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Cortisol 60 nmol/L at 8 am. Which test confirms the failure?",
    "ev": "He is stable now.",
    "hints": [
     "A synthetic ACTH is injected.",
     "Cortisol is measured at 0 and 60 minutes.",
     "A healthy adrenal answers with a rise.",
     "His does not.",
     "Tetracosactide."
    ],
    "key": 4,
    "why": "In the synacthen test cortisol fails to rise after tetracosactide when the adrenal cortex is destroyed.",
    "contenders": [
     [
      "Synacthen test",
      "Adrenal fails to respond."
     ],
     [
      "Metanephrines",
      "For phaeochromocytoma."
     ],
     [
      "Aldosterone and renin",
      "For Conn's."
     ],
     [
      "Pituitary MRI",
      "For central causes."
     ]
    ],
    "src": [
     [
      "semio-endo-adrenal",
      "Adrenal semiology",
      2
     ]
    ],
    "answer": "Synacthen test"
   },
   {
    "id": "d",
    "label": "Level",
    "list": "dx",
    "q": "ACTH is very high. What is the diagnosis?",
    "ev": "His skin and gums are dark.",
    "hints": [
     "ACTH is high.",
     "The pituitary is driving hard.",
     "ACTH shares a precursor with MSH, which darkens skin.",
     "Aldosterone is low too.",
     "The adrenal cortex is destroyed, often autoimmune."
    ],
    "key": 2,
    "why": "Low cortisol with high ACTH, pigmentation and low aldosterone: primary adrenal insufficiency, Addison's disease.",
    "contenders": [
     [
      "Addison's disease",
      "High ACTH, pigmentation."
     ],
     [
      "Secondary adrenal insufficiency",
      "Low ACTH, pale, aldosterone normal."
     ],
     [
      "Cushing's syndrome",
      "Too much cortisol."
     ],
     [
      "Hypopituitarism",
      "Low ACTH, other hormones low."
     ]
    ],
    "src": [
     [
      "semio-endo-adrenal",
      "Adrenal semiology",
      2
     ],
     [
      "biochem-steroids",
      "Steroid hormones",
      2
     ]
    ],
    "answer": "Addison's disease"
   },
   {
    "id": "f",
    "label": "Long term",
    "list": "edrug",
    "q": "Hydrocortisone replaces cortisol. What else does he need?",
    "ev": "His sodium is still low and potassium high.",
    "hints": [
     "The whole cortex is gone.",
     "A second hormone is missing.",
     "It keeps sodium, loses potassium.",
     "Renin is high.",
     "A synthetic mineralocorticoid."
    ],
    "key": 2,
    "why": "In primary failure aldosterone is lost too, so a mineralocorticoid, fludrocortisone, is added.",
    "contenders": [
     [
      "Fludrocortisone",
      "Replaces aldosterone."
     ],
     [
      "Desmopressin",
      "Replaces ADH."
     ],
     [
      "Levothyroxine",
      "Replaces thyroid hormone."
     ],
     [
      "Beta-blocker",
      "No role."
     ]
    ],
    "src": [
     [
      "semio-endo-adrenal",
      "Adrenal semiology",
      2
     ],
     [
      "biochem-steroids",
      "Steroid hormones",
      2
     ]
    ],
    "answer": "Fludrocortisone",
    "enrich": "Fludrocortisone is beyond the slides: it is the standard mineralocorticoid replacement in Addison's disease."
   }
  ],
  "n": 52
 },
 {
  "title": "Weak legs and high pressure",
  "who": "Woman, 44",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "78"
   ],
   [
    "BP",
    "178/104"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Hypertension found two years ago, still high on three drugs. Muscle cramps, weak legs and passing a lot of urine at night.",
  "dx": "Primary aldosteronism (Conn's syndrome) from an adrenal adenoma",
  "outcome": "Spironolactone first, then the adenoma was removed. Her pressure came down to normal.",
  "takeaways": [
   "Resistant hypertension with low potassium: look for primary aldosteronism.",
   "High aldosterone with suppressed renin.",
   "Spironolactone blocks aldosterone. Surgery cures an adenoma."
  ],
  "stages": [
   {
    "id": "k",
    "label": "Blood",
    "list": "dx",
    "q": "Potassium 2.8 mmol/L, sodium 145. Which electrolyte disorder explains her symptoms?",
    "ev": "She takes no diuretic.",
    "hints": [
     "Potassium is low.",
     "Cramps and weak legs.",
     "Polyuria at night.",
     "No vomiting, no diuretics.",
     "Lost in the urine."
    ],
    "key": 4,
    "why": "Low potassium explains the cramps, weakness and polyuria. With high blood pressure and no diuretic, the kidney is losing it under aldosterone.",
    "contenders": [
     [
      "Hypokalaemia",
      "Low K, cramps, weakness."
     ],
     [
      "Hyperkalaemia",
      "The opposite."
     ],
     [
      "Hypoglycaemia",
      "Would cause sweating and confusion."
     ],
     [
      "Diabetes insipidus",
      "Polyuria, but potassium normal."
     ]
    ],
    "src": [
     [
      "semio-endo-adrenal",
      "Adrenal semiology",
      2
     ],
     [
      "biochem-water",
      "Hydro-electrolytic balance",
      2
     ]
    ],
    "answer": "Hypokalaemia"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test screens for the cause?",
    "ev": "Her drugs that disturb renin are changed first.",
    "hints": [
     "Two hormones measured together.",
     "One high, one suppressed.",
     "Their ratio.",
     "In the morning, normal salt.",
     "Over 64 points to an adenoma."
    ],
    "key": 3,
    "why": "Aldosterone and renin: high aldosterone with suppressed renin, a high ratio, means primary aldosteronism.",
    "contenders": [
     [
      "Aldosterone and renin",
      "High ratio."
     ],
     [
      "Metanephrines",
      "For phaeochromocytoma."
     ],
     [
      "Cortisol and ACTH",
      "For Cushing."
     ],
     [
      "Synacthen test",
      "For adrenal failure."
     ]
    ],
    "src": [
     [
      "semio-endo-adrenal",
      "Adrenal semiology",
      2
     ]
    ],
    "answer": "Aldosterone and renin"
   },
   {
    "id": "z",
    "label": "Zone",
    "list": "zone",
    "q": "Which part of the adrenal makes too much?",
    "ev": "Aldosterone is high, renin suppressed.",
    "hints": [
     "Outermost layer of the cortex.",
     "Makes mineralocorticoids.",
     "Driven by angiotensin II and potassium.",
     "Not mainly by ACTH.",
     "Glomerulosa."
    ],
    "key": 2,
    "why": "Aldosterone is made in the zona glomerulosa, the outer layer of the cortex, driven by angiotensin II and potassium.",
    "contenders": [
     [
      "Zona glomerulosa",
      "Aldosterone."
     ],
     [
      "Zona fasciculata",
      "Cortisol."
     ],
     [
      "Zona reticularis",
      "Androgens."
     ],
     [
      "Adrenal medulla",
      "Catecholamines."
     ]
    ],
    "src": [
     [
      "semio-endo-adrenal",
      "Adrenal semiology",
      2
     ],
     [
      "biochem-steroids",
      "Steroid hormones",
      2
     ]
    ],
    "answer": "Zona glomerulosa"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "CT shows a 1.5 cm left adrenal nodule. Diagnosis?",
    "ev": "High aldosterone, low renin.",
    "hints": [
     "High blood pressure.",
     "Low potassium.",
     "High aldosterone.",
     "Suppressed renin.",
     "An adrenal adenoma."
    ],
    "key": 3,
    "why": "Hypertension, hypokalaemia, high aldosterone with suppressed renin and an adrenal adenoma: Conn's syndrome.",
    "contenders": [
     [
      "Conn's syndrome",
      "High aldosterone, low renin."
     ],
     [
      "Cushing's syndrome",
      "Cortisol excess, striae, central obesity."
     ],
     [
      "Phaeochromocytoma",
      "Spells of headache, sweats, palpitations."
     ],
     [
      "Chronic kidney disease",
      "High renin, high creatinine."
     ]
    ],
    "src": [
     [
      "semio-endo-adrenal",
      "Adrenal semiology",
      2
     ],
     [
      "biochem-steroids",
      "Steroid hormones",
      2
     ]
    ],
    "answer": "Conn's syndrome"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "ctx",
    "q": "Which drug before surgery?",
    "ev": "She will have the adenoma removed.",
    "hints": [
     "Blocks the hormone at its receptor.",
     "Keeps potassium.",
     "A diuretic.",
     "Can cause gynaecomastia in men.",
     "Eplerenone is a cousin."
    ],
    "key": 0,
    "why": "Spironolactone blocks the mineralocorticoid receptor, lowering the pressure and correcting potassium until surgery.",
    "contenders": [
     [
      "Spironolactone",
      "Blocks aldosterone."
     ],
     [
      "IV furosemide",
      "Would lose more potassium."
     ],
     [
      "Digoxin",
      "For heart rate."
     ],
     [
      "Statin",
      "For cholesterol."
     ]
    ],
    "src": [
     [
      "semio-endo-adrenal",
      "Adrenal semiology",
      2
     ]
    ],
    "answer": "Spironolactone",
    "enrich": "Spironolactone is beyond the slides: a mineralocorticoid receptor antagonist, the standard medical treatment of primary aldosteronism."
   }
  ],
  "n": 53
 },
 {
  "title": "Spells of pounding headache",
  "who": "Man, 41",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "96"
   ],
   [
    "BP",
    "196/118"
   ],
   [
    "RR",
    "18"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "37.1"
   ]
  ],
  "line": "For six months, spells lasting minutes: pounding headache, soaking sweats and palpitations, then pale and exhausted. Between spells the pressure is high too.",
  "dx": "Phaeochromocytoma of the right adrenal medulla",
  "outcome": "An alpha-blocker for two weeks, then a beta-blocker, then surgery. Cured.",
  "takeaways": [
   "Headache, sweating and palpitations in spells with high blood pressure: think phaeochromocytoma.",
   "Measure metanephrines.",
   "Alpha-blocker before any beta-blocker, to avoid a hypertensive crisis."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Suspicion",
    "list": "dx",
    "q": "What do you suspect?",
    "ev": "During a spell in clinic his BP is 240/130.",
    "hints": [
     "Headache, sweating, palpitations: the triad.",
     "Comes in spells.",
     "Pale during the spell.",
     "Very high pressure.",
     "Weight loss and a high glucose."
    ],
    "key": 0,
    "why": "Paroxysmal headache, sweating and palpitations with severe hypertension: phaeochromocytoma, a catecholamine-secreting tumour.",
    "contenders": [
     [
      "Phaeochromocytoma",
      "Triad in spells."
     ],
     [
      "Panic attack",
      "Anxiety, BP does not soar like this."
     ],
     [
      "Graves' disease",
      "Constant, not spells."
     ],
     [
      "Migraine",
      "No sweating spells with BP 240."
     ]
    ],
    "src": [
     [
      "semio-endo-adrenal",
      "Adrenal semiology",
      2
     ],
     [
      "biochem-adrenal-medulla",
      "Adrenal medulla hormones",
      2
     ]
    ],
    "answer": "Phaeochromocytoma"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test confirms it?",
    "ev": "Blood and urine are collected.",
    "hints": [
     "Breakdown products of adrenaline and noradrenaline.",
     "Made continuously inside the tumour.",
     "More reliable than the catecholamines themselves.",
     "Urine or plasma.",
     "Methoxylated derivatives."
    ],
    "key": 4,
    "why": "Metanephrines, the methoxylated derivatives of catecholamines, are made continuously by the tumour and are the key test.",
    "contenders": [
     [
      "Metanephrines",
      "Key test."
     ],
     [
      "Aldosterone and renin",
      "For Conn's."
     ],
     [
      "Cortisol and ACTH",
      "For Cushing."
     ],
     [
      "TSH and FT4",
      "For the thyroid."
     ]
    ],
    "src": [
     [
      "semio-endo-adrenal",
      "Adrenal semiology",
      2
     ],
     [
      "biochem-adrenal-medulla",
      "Adrenal medulla hormones",
      2
     ]
    ],
    "answer": "Metanephrines"
   },
   {
    "id": "z",
    "label": "Where",
    "list": "zone",
    "q": "Which part of the adrenal is the tumour from?",
    "ev": "CT shows a 4 cm adrenal mass.",
    "hints": [
     "The centre of the gland.",
     "Chromaffin cells.",
     "Derived from neural crest.",
     "Makes catecholamines.",
     "Under sympathetic nerves."
    ],
    "key": 3,
    "why": "Phaeochromocytoma arises from chromaffin cells of the adrenal medulla, which make catecholamines.",
    "contenders": [
     [
      "Adrenal medulla",
      "Catecholamines."
     ],
     [
      "Zona glomerulosa",
      "Aldosterone."
     ],
     [
      "Zona fasciculata",
      "Cortisol."
     ],
     [
      "Zona reticularis",
      "Androgens."
     ]
    ],
    "src": [
     [
      "biochem-adrenal-medulla",
      "Adrenal medulla hormones",
      2
     ]
    ],
    "answer": "Adrenal medulla"
   },
   {
    "id": "a",
    "label": "Before surgery",
    "list": "edrug",
    "q": "Which drug comes first?",
    "ev": "Surgery is in three weeks.",
    "hints": [
     "Blocks vasoconstriction.",
     "Given for 10 to 14 days.",
     "Lets the vessels relax and refill.",
     "Only then can the next drug be added.",
     "Phenoxybenzamine or doxazosin."
    ],
    "key": 4,
    "why": "An alpha-blocker comes first. A beta-blocker alone would leave alpha vasoconstriction unopposed and push the pressure higher.",
    "contenders": [
     [
      "Alpha-blocker",
      "First, always."
     ],
     [
      "Beta-blocker",
      "Only after alpha blockade."
     ],
     [
      "IV adrenaline",
      "Would be dangerous."
     ],
     [
      "Saline bolus",
      "Helps later, not first."
     ]
    ],
    "src": [
     [
      "biochem-adrenal-medulla",
      "Adrenal medulla hormones",
      2
     ],
     [
      "pharma-dynamics",
      "Pharmacodynamics",
      2
     ]
    ],
    "answer": "Alpha-blocker"
   },
   {
    "id": "g",
    "label": "Glucose",
    "list": "dx",
    "q": "His fasting glucose is 1.45 g/L. Why?",
    "ev": "He has no family history of diabetes.",
    "hints": [
     "Catecholamines raise glucose.",
     "They push glycogen breakdown.",
     "They block insulin release.",
     "Should resolve after surgery.",
     "Caused by a hormone excess."
    ],
    "key": 4,
    "why": "Catecholamine excess raises glucose and blocks insulin release: a secondary diabetes that resolves after removal.",
    "contenders": [
     [
      "Secondary diabetes",
      "From a hormone excess."
     ],
     [
      "Type 1 diabetes",
      "Autoimmune, young, ketosis."
     ],
     [
      "Type 2 diabetes",
      "Insulin resistance, obesity."
     ],
     [
      "Hypoglycaemia",
      "The opposite."
     ]
    ],
    "src": [
     [
      "semio-endo-adrenal",
      "Adrenal semiology",
      2
     ],
     [
      "biochem-adrenal-medulla",
      "Adrenal medulla hormones",
      2
     ]
    ],
    "answer": "Secondary diabetes",
    "enrich": "Diabetes from catecholamine excess is beyond the lecture."
   }
  ],
  "n": 54
 },
 {
  "title": "Tingling after the thyroid operation",
  "who": "Woman, 48",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "88"
   ],
   [
    "BP",
    "128/80"
   ],
   [
    "RR",
    "18"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Total thyroidectomy for a multinodular goitre yesterday. Now tingling around her mouth and in her fingers.",
  "dx": "Hypocalcaemia from parathyroid injury after thyroidectomy, with a recurrent laryngeal nerve injury",
  "outcome": "IV then oral calcium with vitamin D. The parathyroids recovered within weeks. Her voice improved with therapy.",
  "takeaways": [
   "Tingling and cramps after thyroid surgery: hypocalcaemia from parathyroid injury.",
   "Chvostek and Trousseau signs show neuromuscular irritability.",
   "The recurrent laryngeal nerve runs next to the thyroid: hoarseness."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which blood test do you check?",
    "ev": "Her hand cramps when the BP cuff is inflated.",
    "hints": [
     "The parathyroids sit behind the thyroid.",
     "They may be bruised or removed.",
     "The mineral they control.",
     "And their hormone.",
     "Adjust to albumin."
    ],
    "key": 4,
    "why": "After thyroidectomy, tingling and carpal spasm suggest hypocalcaemia from parathyroid injury: check calcium (adjusted to albumin) and PTH.",
    "contenders": [
     [
      "Calcium and PTH",
      "Parathyroid injury."
     ],
     [
      "TSH and FT4",
      "Not urgent today."
     ],
     [
      "Thyroid scintigraphy",
      "Gland is gone."
     ],
     [
      "Troponin",
      "Heart."
     ]
    ],
    "src": [
     [
      "semio-endo-parathyroid",
      "Parathyroid semiology",
      2
     ],
     [
      "anat3-thyroid",
      "Anatomy of the thyroid gland",
      2
     ]
    ],
    "answer": "Calcium and PTH"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Calcium 1.78 mmol/L, PTH undetectable. Diagnosis?",
    "ev": "Tapping in front of her ear twitches her lip.",
    "hints": [
     "Low calcium.",
     "Low PTH.",
     "After neck surgery.",
     "Facial twitch on tapping the facial nerve.",
     "Carpal spasm under a cuff."
    ],
    "key": 2,
    "why": "Low calcium with low PTH after thyroidectomy: hypoparathyroidism, with Chvostek and Trousseau signs.",
    "contenders": [
     [
      "Hypoparathyroidism",
      "Low Ca, low PTH."
     ],
     [
      "Primary hyperparathyroidism",
      "High Ca, high PTH."
     ],
     [
      "Hypokalaemia",
      "Weakness, no tetany signs."
     ],
     [
      "Vitamin B12 deficiency",
      "Tingling but normal calcium."
     ]
    ],
    "src": [
     [
      "semio-endo-parathyroid",
      "Parathyroid semiology",
      2
     ]
    ],
    "answer": "Hypoparathyroidism"
   },
   {
    "id": "r",
    "label": "Urgent",
    "list": "edrug",
    "q": "Her hands go into spasm and her throat feels tight. What do you give?",
    "ev": "Laryngeal spasm is feared.",
    "hints": [
     "IV.",
     "Slowly, with ECG monitoring.",
     "Raises calcium within minutes.",
     "Gluconate rather than chloride on a ward.",
     "Then oral calcium and vitamin D."
    ],
    "key": 3,
    "why": "Symptomatic hypocalcaemia with tetany: slow IV calcium gluconate under ECG monitoring.",
    "contenders": [
     [
      "IV calcium gluconate",
      "Fast correction."
     ],
     [
      "Saline bolus",
      "Does not raise calcium."
     ],
     [
      "IM adrenaline",
      "Not for tetany."
     ],
     [
      "IV insulin",
      "For high glucose or potassium."
     ]
    ],
    "src": [
     [
      "semio-endo-parathyroid",
      "Parathyroid semiology",
      2
     ]
    ],
    "answer": "IV calcium gluconate",
    "enrich": "IV calcium gluconate is beyond the slides: the standard emergency treatment of symptomatic hypocalcaemia."
   },
   {
    "id": "e",
    "label": "ECG",
    "list": "rhythm",
    "q": "The ECG shows a long QT. What is the rhythm?",
    "ev": "Rate 88, regular, P before every QRS.",
    "hints": [
     "Regular.",
     "P waves before each QRS.",
     "Rate between 60 and 100.",
     "The QT is long, but the rhythm is normal.",
     "From the sinus node."
    ],
    "key": 1,
    "why": "Regular, P before every QRS, rate 60 to 100: sinus rhythm. Low calcium lengthens the QT interval.",
    "contenders": [
     [
      "Sinus rhythm",
      "Normal rhythm, long QT."
     ],
     [
      "Sinus tachycardia",
      "Over 100."
     ],
     [
      "Atrial fibrillation",
      "Irregular, no P."
     ],
     [
      "Complete heart block",
      "P and QRS unrelated."
     ]
    ],
    "src": [
     [
      "physio1-ecg",
      "Electrocardiography (ECG)",
      1
     ],
     [
      "semio-endo-parathyroid",
      "Parathyroid semiology",
      2
     ]
    ],
    "answer": "Sinus rhythm"
   },
   {
    "id": "n",
    "label": "Her voice",
    "list": "lesion",
    "q": "She is also hoarse and coughs when drinking. Which nerve?",
    "ev": "One vocal cord does not move on laryngoscopy.",
    "hints": [
     "Runs in the groove between trachea and oesophagus.",
     "Close to the inferior thyroid artery.",
     "A branch of the vagus.",
     "Supplies all intrinsic laryngeal muscles but one.",
     "Hoarseness when cut on one side."
    ],
    "key": 1,
    "why": "The recurrent laryngeal nerve runs next to the thyroid and the inferior thyroid artery and is at risk in thyroidectomy. One-sided palsy causes hoarseness.",
    "contenders": [
     [
      "Recurrent laryngeal nerve palsy",
      "Hoarse, immobile cord."
     ],
     [
      "Hypoglossal nerve palsy",
      "Tongue deviates."
     ],
     [
      "Peripheral facial palsy",
      "Face, not voice."
     ],
     [
      "Horner syndrome",
      "Eye signs."
     ]
    ],
    "src": [
     [
      "anat3-thyroid",
      "Anatomy of the thyroid gland",
      2
     ],
     [
      "anat3-larynx",
      "Anatomy of the larynx",
      2
     ]
    ],
    "answer": "Recurrent laryngeal nerve palsy"
   }
  ],
  "n": 55
 },
 {
  "title": "Confused and very dry",
  "who": "Woman, 81",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "118"
   ],
   [
    "BP",
    "96/58"
   ],
   [
    "RR",
    "22"
   ],
   [
    "SpO₂",
    "96%"
   ],
   [
    "T",
    "38.3"
   ]
  ],
  "line": "Type 2 diabetes on tablets. A week of a chest infection, drinking little, passing lots of urine. Found confused by her son.",
  "dx": "Hyperosmolar hyperglycaemic state triggered by pneumonia",
  "outcome": "Slow IV fluids, then insulin, and antibiotics. Back to her usual self after five days.",
  "takeaways": [
   "Older type 2 diabetic, infection, very high glucose, severe dehydration, no ketones: hyperosmolar state.",
   "The danger is the water deficit. Replace fluid slowly first.",
   "Look for the trigger."
  ],
  "stages": [
   {
    "id": "g",
    "label": "Glucose",
    "list": "test",
    "q": "What do you check at the bedside first?",
    "ev": "She is confused and dry.",
    "hints": [
     "A finger prick.",
     "Takes seconds.",
     "Known diabetic.",
     "Confusion in a diabetic.",
     "Here it reads \"HI\"."
    ],
    "key": 2,
    "why": "In any confused diabetic, check the capillary glucose first.",
    "contenders": [
     [
      "Capillary blood glucose",
      "First check."
     ],
     [
      "Brain CT",
      "Later if needed."
     ],
     [
      "HbA1c",
      "Long-term control, not now."
     ],
     [
      "Lumbar puncture",
      "Not first."
     ]
    ],
    "src": [
     [
      "semio-endo-diabetes",
      "Diabetes semiology",
      2
     ]
    ],
    "answer": "Capillary blood glucose"
   },
   {
    "id": "k",
    "label": "Ketones",
    "list": "test",
    "q": "Which quick test excludes ketosis?",
    "ev": "A urine sample is collected.",
    "hints": [
     "A strip.",
     "In urine.",
     "Changes colour with acetoacetate.",
     "Negative here.",
     "Positive in DKA."
    ],
    "key": 2,
    "why": "A urine dipstick for ketones is negative in the hyperosmolar state and positive in DKA.",
    "contenders": [
     [
      "Urine dipstick for ketones",
      "Separates HHS from DKA."
     ],
     [
      "Electrolytes",
      "Needed, but do not show ketones."
     ],
     [
      "Blood cultures",
      "For the infection."
     ],
     [
      "Chest X-ray",
      "For the pneumonia."
     ]
    ],
    "src": [
     [
      "semio-endo-diabetes",
      "Diabetes semiology",
      2
     ]
    ],
    "answer": "Urine dipstick for ketones"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Glucose 9.8 g/L, plasma osmolality 360, pH 7.36. Diagnosis?",
    "ev": "She is very dehydrated.",
    "hints": [
     "Glucose very high.",
     "Osmolality very high.",
     "No ketones.",
     "pH normal.",
     "Older type 2 diabetic."
    ],
    "key": 2,
    "why": "Extreme hyperglycaemia and hyperosmolality without ketoacidosis in an elderly type 2 diabetic: the hyperosmolar hyperglycaemic state.",
    "contenders": [
     [
      "Hyperosmolar state",
      "Very high glucose, no ketones."
     ],
     [
      "Diabetic ketoacidosis",
      "Ketones and acidosis."
     ],
     [
      "Lactic acidosis",
      "Acidosis, metformin."
     ],
     [
      "Hypoglycaemia",
      "Low glucose."
     ]
    ],
    "src": [
     [
      "semio-endo-diabetes",
      "Diabetes semiology",
      2
     ]
    ],
    "answer": "Hyperosmolar state"
   },
   {
    "id": "f",
    "label": "First treatment",
    "list": "edrug",
    "q": "What comes first?",
    "ev": "Her BP is 96/58.",
    "hints": [
     "She has lost many litres of water.",
     "Restore circulation.",
     "Slowly, to avoid brain swelling.",
     "Before insulin.",
     "Isotonic."
    ],
    "key": 3,
    "why": "The main problem is water loss. IV isotonic fluid comes first and slowly lowers glucose. Insulin comes later and at a low dose.",
    "contenders": [
     [
      "IV isotonic saline",
      "Water first, slowly."
     ],
     [
      "IV insulin",
      "Later, low dose, after fluid."
     ],
     [
      "IV glucose",
      "Would raise it further."
     ],
     [
      "Noradrenaline",
      "Fluid first."
     ]
    ],
    "src": [
     [
      "semio-endo-diabetes",
      "Diabetes semiology",
      2
     ],
     [
      "fa-endocrine",
      "Endocrine function: endocrine crises",
      2
     ]
    ],
    "answer": "IV isotonic saline"
   },
   {
    "id": "c",
    "label": "Trigger",
    "list": "dx",
    "q": "Right basal crackles and fever. What set it off?",
    "ev": "Her chest X-ray shows a right lower lobe shadow.",
    "hints": [
     "Fever.",
     "Crackles at the right base.",
     "A week of cough.",
     "Consolidation on X-ray.",
     "Infection raises stress hormones and glucose."
    ],
    "key": 4,
    "why": "Pneumonia with consolidation is the trigger: infection raises stress hormones and glucose.",
    "contenders": [
     [
      "Pneumonia",
      "The trigger."
     ],
     [
      "Pulmonary embolism",
      "No fever, clear X-ray."
     ],
     [
      "Acute left heart failure",
      "Bilateral crackles, froth."
     ],
     [
      "Pyelonephritis",
      "Urinary, not chest."
     ]
    ],
    "src": [
     [
      "semio-resp-symptoms",
      "Respiratory clinical symptoms",
      2
     ]
    ],
    "answer": "Pneumonia"
   }
  ],
  "n": 56
 },
 {
  "title": "The toe that woke him",
  "who": "Man, 52",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "92"
   ],
   [
    "BP",
    "152/94"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "37.8"
   ]
  ],
  "line": "Woke at 3 am with excruciating pain in his right big toe. He can't bear the sheet touching it. A party with red meat and beer last night. Takes a thiazide for blood pressure.",
  "dx": "Acute gout of the first metatarsophalangeal joint",
  "outcome": "Colchicine settled it in two days. Diet advice. Urate lowering started weeks later.",
  "takeaways": [
   "Sudden, very painful, red, swollen big toe overnight: acute gout.",
   "Needle-shaped, negatively birefringent urate crystals in joint fluid.",
   "Excluding septic arthritis matters in a hot joint."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Presentation",
    "list": "dx",
    "q": "What is your diagnosis?",
    "ev": "The toe is red, hot and swollen.",
    "hints": [
     "Big toe base.",
     "Started overnight.",
     "Worst pain he has ever had.",
     "After meat and alcohol.",
     "He takes a thiazide."
    ],
    "key": 0,
    "why": "Sudden, intensely painful inflammation of the first metatarsophalangeal joint after a rich meal, on a thiazide: acute gout.",
    "contenders": [
     [
      "Gout",
      "Big toe, overnight."
     ],
     [
      "Septic arthritis",
      "Must be excluded, usually knee, fever and sepsis."
     ],
     [
      "Rheumatoid arthritis",
      "Symmetric, small joints, chronic."
     ],
     [
      "Peripheral artery disease",
      "Cold, pale, not red and hot."
     ]
    ],
    "src": [
     [
      "semio-endo-lipids",
      "Dyslipidaemia and hyperuricaemia semiology",
      2
     ]
    ],
    "answer": "Gout"
   },
   {
    "id": "t",
    "label": "Proof",
    "list": "test",
    "q": "How do you prove it?",
    "ev": "A needle is put into the joint.",
    "hints": [
     "Fluid from the joint.",
     "Under polarised light.",
     "Needle-shaped crystals.",
     "Negatively birefringent.",
     "Also excludes infection."
    ],
    "key": 3,
    "why": "Joint aspiration shows needle-shaped, negatively birefringent monosodium urate crystals and excludes infection.",
    "contenders": [
     [
      "Joint fluid microscopy",
      "Crystals and excludes sepsis."
     ],
     [
      "Blood cultures",
      "For bacteraemia."
     ],
     [
      "Liver tests",
      "Not the joint."
     ],
     [
      "Chest X-ray",
      "Unrelated."
     ]
    ],
    "src": [
     [
      "semio-endo-lipids",
      "Dyslipidaemia and hyperuricaemia semiology",
      2
     ]
    ],
    "answer": "Joint fluid microscopy",
    "enrich": "Joint aspiration is beyond the slides. Serum urate can be normal during an attack, so it does not rule gout in or out."
   },
   {
    "id": "m",
    "label": "Metabolism",
    "list": "dx",
    "q": "His urate is 92 mg/L. What is the metabolic disorder behind the attack?",
    "ev": "The lab adds a comment on the urate.",
    "hints": [
     "The end product of purine breakdown in humans.",
     "Too much made or too little excreted.",
     "Thiazides reduce its excretion.",
     "Precipitates in cool joints.",
     "Monosodium urate."
    ],
    "key": 0,
    "why": "Urate, the end product of purine breakdown, rises in the blood (hyperuricaemia) and precipitates in joints as monosodium urate crystals.",
    "contenders": [
     [
      "Hyperuricaemia",
      "High urate, the root of gout."
     ],
     [
      "Haemochromatosis",
      "Iron overload."
     ],
     [
      "Wilson's disease",
      "Copper overload."
     ],
     [
      "Primary hyperparathyroidism",
      "High calcium."
     ]
    ],
    "src": [
     [
      "semio-endo-lipids",
      "Dyslipidaemia and hyperuricaemia semiology",
      2
     ],
     [
      "biochem-renal",
      "Renal biochemical exploration",
      2
     ]
    ],
    "answer": "Hyperuricaemia"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "edrug",
    "q": "What settles the attack?",
    "ev": "He has normal kidneys.",
    "hints": [
     "Anti-inflammatory.",
     "Blocks neutrophil migration.",
     "Tablets.",
     "Diarrhoea at high doses.",
     "From the autumn crocus."
    ],
    "key": 4,
    "why": "Colchicine (or an NSAID or steroid) settles the acute attack. Urate-lowering drugs are usually started once it settles, or during it with anti-inflammatory cover.",
    "contenders": [
     [
      "Colchicine",
      "Settles the attack."
     ],
     [
      "Desmopressin",
      "An ADH analogue, no role."
     ],
     [
      "IM adrenaline",
      "No role."
     ],
     [
      "Beta-blocker",
      "No role."
     ]
    ],
    "src": [
     [
      "semio-endo-lipids",
      "Dyslipidaemia and hyperuricaemia semiology",
      2
     ],
     [
      "cellbio1-cytoskeleton",
      "The cytosol and the cytoskeleton",
      1
     ]
    ],
    "answer": "Colchicine",
    "enrich": "Colchicine binds tubulin and stops neutrophils moving into the joint. Allopurinol lowers urate in the long term but is not started during an acute attack."
   },
   {
    "id": "f",
    "label": "Fever check",
    "list": "dx",
    "q": "Two years later he has a hot knee with fever 39.5 and rigors. What must you exclude first?",
    "ev": "He has had gout before.",
    "hints": [
     "High fever, rigors.",
     "A single large joint.",
     "Raised white cells.",
     "Joint fluid looks cloudy.",
     "Destroys the joint in days."
    ],
    "key": 4,
    "why": "A hot joint with high fever and rigors is septic arthritis until proven otherwise, even in someone with gout. Aspirate and culture.",
    "contenders": [
     [
      "Septic arthritis",
      "Fever, rigors, cloudy fluid."
     ],
     [
      "Gout",
      "Possible, but sepsis must go first."
     ],
     [
      "Rheumatoid arthritis",
      "Not one hot joint."
     ],
     [
      "Deep vein thrombosis",
      "Calf, not joint."
     ]
    ],
    "src": [
     [
      "semio-endo-lipids",
      "Dyslipidaemia and hyperuricaemia semiology",
      2
     ]
    ],
    "answer": "Septic arthritis",
    "enrich": "Septic arthritis is beyond the course: a hot joint with fever is infected until aspiration proves otherwise."
   }
  ],
  "n": 57
 },
 {
  "title": "Fever after the flood",
  "who": "Man, 34",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "112"
   ],
   [
    "BP",
    "98/58"
   ],
   [
    "RR",
    "24"
   ],
   [
    "SpO₂",
    "95%"
   ],
   [
    "T",
    "39.4"
   ]
  ],
  "line": "Sewer worker. Two weeks ago he waded through flood water after heavy rain. High fever, severe calf pain, headache. Now yellow and passing little urine.",
  "dx": "Icterohaemorrhagic leptospirosis (Weil disease) with acute kidney injury",
  "outcome": "IV penicillin G, fluids and two sessions of dialysis. Kidney function recovered.",
  "takeaways": [
   "Fever, myalgia, jaundice and kidney failure after contact with rat urine or flood water: leptospirosis.",
   "Serology on two samples 15 days apart. MAT is the reference test.",
   "Penicillin G, amoxicillin, ceftriaxone or doxycycline."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Presentation",
    "list": "dx",
    "q": "What is your leading diagnosis?",
    "ev": "His eyes are red as well as yellow.",
    "hints": [
     "Sewer worker.",
     "Flood water two weeks ago.",
     "Severe calf pain.",
     "Jaundice and little urine.",
     "Rats live in the sewers."
    ],
    "key": 1,
    "why": "Fever, myalgia, jaundice and renal failure after exposure to water contaminated by rat urine: icterohaemorrhagic leptospirosis.",
    "contenders": [
     [
      "Leptospirosis",
      "Water, rats, jaundice, kidneys."
     ],
     [
      "Viral hepatitis",
      "Jaundice without kidney failure or calf pain."
     ],
     [
      "Malaria",
      "Travel to an endemic area."
     ],
     [
      "Mediterranean spotted fever",
      "Tick, rash, eschar."
     ]
    ],
    "src": [
     [
      "infect-leptospirosis",
      "Leptospirosis",
      2
     ]
    ],
    "answer": "Leptospirosis"
   },
   {
    "id": "g",
    "label": "Germ",
    "list": "germ",
    "q": "Which germ?",
    "ev": "He works in sewers.",
    "hints": [
     "A spiral bacterium.",
     "Thin, motile, hooked ends.",
     "Shed in the urine of rats.",
     "Enters through broken skin or mucosa.",
     "A spirochaete."
    ],
    "key": 4,
    "why": "Leptospira, a spirochaete carried in rodent urine, enters through skin wounds or mucosa.",
    "contenders": [
     [
      "Leptospira interrogans",
      "Spirochaete from rat urine."
     ],
     [
      "Rickettsia conorii",
      "Tick-borne."
     ],
     [
      "Escherichia coli",
      "Gut bacillus."
     ],
     [
      "Neisseria meningitidis",
      "Droplets."
     ]
    ],
    "src": [
     [
      "infect-leptospirosis",
      "Leptospirosis",
      2
     ]
    ],
    "answer": "Leptospira interrogans"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test confirms it?",
    "ev": "Blood is taken today and again in two weeks.",
    "hints": [
     "Antibodies.",
     "Two samples, 15 days apart.",
     "A rising titre.",
     "Agglutination under a microscope.",
     "Martin and Pettit."
    ],
    "key": 3,
    "why": "Serology on two samples 15 days apart. The microscopic agglutination test is the reference.",
    "contenders": [
     [
      "Leptospira serology",
      "Rising titre, MAT."
     ],
     [
      "Thick blood film",
      "For malaria."
     ],
     [
      "Rickettsia serology",
      "For spotted fever."
     ],
     [
      "Stool culture",
      "For gut infections."
     ]
    ],
    "src": [
     [
      "infect-leptospirosis",
      "Leptospirosis",
      2
     ]
    ],
    "answer": "Leptospira serology"
   },
   {
    "id": "k",
    "label": "Kidneys",
    "list": "dx",
    "q": "Creatinine 520 µmol/L, urine 200 mL a day. What is this?",
    "ev": "Potassium is 5.8.",
    "hints": [
     "Creatinine rose fast.",
     "Very little urine.",
     "Potassium climbing.",
     "Days, not months.",
     "May need dialysis."
    ],
    "key": 4,
    "why": "A rapid rise in creatinine with oliguria: acute kidney injury, a feature of severe leptospirosis.",
    "contenders": [
     [
      "Acute kidney injury",
      "Fast rise, oliguria."
     ],
     [
      "Chronic kidney disease",
      "Months, small kidneys."
     ],
     [
      "Nephrotic syndrome",
      "Protein loss and oedema."
     ],
     [
      "Renal colic",
      "Pain, stone."
     ]
    ],
    "src": [
     [
      "fa-renal",
      "Renal function: acute kidney injury",
      2
     ],
     [
      "infect-leptospirosis",
      "Leptospirosis",
      2
     ]
    ],
    "answer": "Acute kidney injury"
   },
   {
    "id": "a",
    "label": "Antibiotic",
    "list": "abx",
    "q": "Which antibiotic?",
    "ev": "He is in hospital, too ill for tablets.",
    "hints": [
     "IV.",
     "A penicillin.",
     "High dose.",
     "Ceftriaxone is an alternative.",
     "For about 10 days."
    ],
    "key": 1,
    "why": "Severe leptospirosis: IV penicillin G, or ceftriaxone or amoxicillin. Doxycycline for milder forms.",
    "contenders": [
     [
      "IV penicillin G",
      "First line, severe form."
     ],
     [
      "Oral metronidazole",
      "For anaerobes and amoebae."
     ],
     [
      "IV vancomycin",
      "Gram-positive cover."
     ],
     [
      "Fluconazole",
      "Antifungal."
     ]
    ],
    "src": [
     [
      "infect-leptospirosis",
      "Leptospirosis",
      2
     ]
    ],
    "answer": "IV penicillin G"
   }
  ],
  "n": 58
 },
 {
  "title": "A big belly and a fever",
  "who": "Girl, 3",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "146"
   ],
   [
    "BP",
    "92/56"
   ],
   [
    "RR",
    "32"
   ],
   [
    "SpO₂",
    "97%"
   ],
   [
    "T",
    "38.9"
   ]
  ],
  "line": "From a village in the north. Two months of fever on and off, pallor and a swelling belly. A family dog is thin and losing hair.",
  "dx": "Visceral leishmaniasis (kala-azar) from Leishmania infantum",
  "outcome": "Treated with liposomal amphotericin B. Fever gone in a week, spleen smaller within months.",
  "takeaways": [
   "Prolonged fever, pallor and a huge spleen in a child: think visceral leishmaniasis.",
   "Amastigotes in a bone marrow aspirate.",
   "The dog is the reservoir and the sandfly the vector."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Presentation",
    "list": "dx",
    "q": "What is your leading diagnosis?",
    "ev": "The spleen reaches her pelvis.",
    "hints": [
     "Fever for two months.",
     "Very large spleen.",
     "Pale and thin.",
     "Hb 6.2, white cells 2,100, platelets 64,000.",
     "A sick dog at home."
    ],
    "key": 4,
    "why": "Prolonged fever, pallor, massive splenomegaly and pancytopenia in a young child with a sick dog: zoonotic visceral leishmaniasis.",
    "contenders": [
     [
      "Visceral leishmaniasis",
      "Fever, huge spleen, pancytopenia."
     ],
     [
      "Malaria",
      "Episodic fever, travel, a smaller spleen."
     ],
     [
      "Acute myeloid leukaemia",
      "Possible, but the dog and huge spleen point elsewhere."
     ],
     [
      "Typhoid fever",
      "Shorter, gut symptoms."
     ]
    ],
    "src": [
     [
      "parasito-leishmaniasis",
      "Leishmaniasis",
      2
     ]
    ],
    "answer": "Visceral leishmaniasis"
   },
   {
    "id": "t",
    "label": "Proof",
    "list": "test",
    "q": "Which test shows the parasite?",
    "ev": "Serology is weakly positive.",
    "hints": [
     "A sample from the marrow.",
     "Iliac crest in children.",
     "Stained with MGG.",
     "Small oval forms inside macrophages.",
     "Amastigotes."
    ],
    "key": 4,
    "why": "A bone marrow aspirate stained with MGG shows amastigotes inside macrophages.",
    "contenders": [
     [
      "Bone marrow aspirate",
      "Amastigotes in macrophages."
     ],
     [
      "Thick blood film",
      "For malaria."
     ],
     [
      "Stool microscopy",
      "Gut parasites."
     ],
     [
      "Lumbar puncture",
      "Meningitis."
     ]
    ],
    "src": [
     [
      "parasito-leishmaniasis",
      "Leishmaniasis",
      2
     ]
    ],
    "answer": "Bone marrow aspirate"
   },
   {
    "id": "p",
    "label": "Parasite",
    "list": "para",
    "q": "Which species?",
    "ev": "In the Mediterranean, in a young child.",
    "hints": [
     "A protozoan.",
     "Lives in macrophages.",
     "Spread by the sandfly.",
     "The dog is the reservoir.",
     "The Mediterranean visceral species."
    ],
    "key": 3,
    "why": "Mediterranean zoonotic visceral leishmaniasis is caused by Leishmania infantum, with the dog as reservoir.",
    "contenders": [
     [
      "Leishmania infantum",
      "Mediterranean, dog reservoir."
     ],
     [
      "Toxoplasma gondii",
      "Cats, not sandflies."
     ],
     [
      "Echinococcus granulosus",
      "Dog tapeworm, cysts."
     ],
     [
      "Entamoeba histolytica",
      "Colon and liver abscess."
     ]
    ],
    "src": [
     [
      "parasito-leishmaniasis",
      "Leishmaniasis",
      2
     ]
    ],
    "answer": "Leishmania infantum"
   },
   {
    "id": "v",
    "label": "Vector",
    "list": "host",
    "q": "Which insect carries it?",
    "ev": "Her family sleeps outside on summer nights.",
    "hints": [
     "Small, hairy, yellowish.",
     "Active at dusk.",
     "Wings raised in a V.",
     "Phlebotomus.",
     "Not a mosquito."
    ],
    "key": 3,
    "why": "Leishmania is transmitted by the female sandfly (Phlebotomus), active at dusk.",
    "contenders": [
     [
      "Sandfly",
      "Phlebotomus."
     ],
     [
      "Anopheles mosquito",
      "Malaria."
     ],
     [
      "Brown dog tick",
      "Spotted fever."
     ],
     [
      "Dog",
      "The reservoir, not the vector."
     ]
    ],
    "src": [
     [
      "parasito-leishmaniasis",
      "Leishmaniasis",
      2
     ]
    ],
    "answer": "Sandfly"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "abx",
    "q": "Which short IV course, gentler on her kidneys, do you choose?",
    "ev": "She is weak and anaemic.",
    "hints": [
     "IV.",
     "Antifungal family, used here against a protozoan.",
     "Lipid form, less toxic to the kidney.",
     "A short course.",
     "The lecture also lists Glucantime IM for 28 days."
    ],
    "key": 2,
    "why": "Liposomal amphotericin B in a short course is effective and less toxic. The lecture also gives meglumine antimoniate (Glucantime) IM for 28 days.",
    "contenders": [
     [
      "Liposomal amphotericin B",
      "Effective, less toxic."
     ],
     [
      "Meglumine antimoniate",
      "Also in the lecture, but IM for 28 days and more toxic."
     ],
     [
      "Albendazole",
      "For worms and hydatid cysts."
     ],
     [
      "Chloroquine",
      "For some malaria."
     ]
    ],
    "src": [
     [
      "parasito-leishmaniasis",
      "Leishmaniasis",
      2
     ]
    ],
    "answer": "Liposomal amphotericin B"
   }
  ],
  "n": 59
 },
 {
  "title": "A seizure and a weak arm",
  "who": "Man, 33",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "96"
   ],
   [
    "BP",
    "124/78"
   ],
   [
    "RR",
    "18"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "38.1"
   ]
  ],
  "line": "Two weeks of headache and fever. This morning a seizure, and his right arm is weak. He has lost 10 kg this year and never had an HIV test.",
  "dx": "Cerebral toxoplasmosis revealing advanced HIV infection",
  "outcome": "Pyrimethamine and sulfadiazine with folinic acid, then antiretrovirals. The lesions shrank within weeks.",
  "takeaways": [
   "Fever, headache and focal signs in an immunocompromised patient: brain abscess, often toxoplasmosis.",
   "Ring-enhancing lesions on brain imaging.",
   "Prophylaxis with cotrimoxazole once CD4 are under 100."
  ],
  "stages": [
   {
    "id": "h",
    "label": "HIV",
    "list": "test",
    "q": "After brain imaging, which test reveals the underlying cause?",
    "ev": "He has oral thrush too.",
    "hints": [
     "Weight loss.",
     "Oral thrush.",
     "An unusual infection.",
     "Never tested.",
     "Consent is asked."
    ],
    "key": 3,
    "why": "Weight loss, thrush and an opportunistic brain infection: test for HIV.",
    "contenders": [
     [
      "HIV test",
      "The underlying cause."
     ],
     [
      "Thick blood film",
      "Malaria."
     ],
     [
      "Thyroid scintigraphy",
      "Unrelated."
     ],
     [
      "HbA1c",
      "Diabetes."
     ]
    ],
    "src": [
     [
      "infect-hiv",
      "HIV/AIDS infection",
      2
     ]
    ],
    "answer": "HIV test"
   },
   {
    "id": "c",
    "label": "CD4",
    "list": "test",
    "q": "HIV positive. Which test measures his immune damage?",
    "ev": "You need to know how weak his immunity is.",
    "hints": [
     "A count of a lymphocyte subset.",
     "Normal over 500/mm³.",
     "Under 200: AIDS.",
     "Guides prophylaxis.",
     "Here it is 38/mm³."
    ],
    "key": 4,
    "why": "The CD4 count measures immune damage. Toxoplasmosis reactivates below 100 CD4/mm³.",
    "contenders": [
     [
      "CD4 count",
      "Immune damage."
     ],
     [
      "Blood count",
      "General, not specific."
     ],
     [
      "Blood cultures",
      "Bacteraemia."
     ],
     [
      "Bronchoalveolar lavage",
      "Lungs."
     ]
    ],
    "src": [
     [
      "infect-hiv",
      "HIV/AIDS infection",
      2
     ],
     [
      "parasito-toxoplasmosis",
      "Toxoplasmosis",
      2
     ]
    ],
    "answer": "CD4 count"
   },
   {
    "id": "i",
    "label": "Imaging",
    "list": "test",
    "q": "Which image of the brain?",
    "ev": "Focal signs and a seizure.",
    "hints": [
     "Fast.",
     "With contrast.",
     "Shows several ring-enhancing lesions.",
     "With oedema around them.",
     "Needed before any lumbar puncture."
    ],
    "key": 2,
    "why": "Contrast brain imaging shows several ring-enhancing lesions with oedema, typical of toxoplasmosis.",
    "contenders": [
     [
      "Brain CT",
      "Ring-enhancing lesions."
     ],
     [
      "Lumbar puncture",
      "Dangerous before imaging with focal signs."
     ],
     [
      "Visual field test",
      "Not the question."
     ],
     [
      "Pituitary MRI",
      "Sella only."
     ]
    ],
    "src": [
     [
      "parasito-toxoplasmosis",
      "Toxoplasmosis",
      2
     ],
     [
      "infect-hiv-manifestations",
      "Other clinical manifestations of AIDS",
      2
     ]
    ],
    "answer": "Brain CT"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Several ring lesions, CD4 38, Toxoplasma IgG positive. Diagnosis?",
    "ev": "He ate undercooked mutton growing up.",
    "hints": [
     "Multiple ring-enhancing lesions.",
     "CD4 under 100.",
     "Positive Toxoplasma IgG: old infection.",
     "Reactivated cysts.",
     "The commonest brain mass in AIDS."
    ],
    "key": 4,
    "why": "Multiple ring-enhancing brain lesions in AIDS with CD4 under 100 and positive Toxoplasma IgG: reactivated cerebral toxoplasmosis.",
    "contenders": [
     [
      "Cerebral toxoplasmosis",
      "Rings, CD4 < 100, IgG+."
     ],
     [
      "Brain abscess",
      "Bacterial, usually single."
     ],
     [
      "Tuberculous meningitis",
      "Meningitis, not rings."
     ],
     [
      "Stroke",
      "Sudden, no fever."
     ]
    ],
    "src": [
     [
      "parasito-toxoplasmosis",
      "Toxoplasmosis",
      2
     ],
     [
      "infect-hiv-manifestations",
      "Other clinical manifestations of AIDS",
      2
     ]
    ],
    "answer": "Cerebral toxoplasmosis"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "abx",
    "q": "Which treatment?",
    "ev": "With folinic acid to protect the marrow.",
    "hints": [
     "Two drugs.",
     "Both block folate synthesis.",
     "Oral.",
     "Given for 6 weeks.",
     "Plus folinic acid."
    ],
    "key": 1,
    "why": "Cerebral toxoplasmosis: pyrimethamine with sulfadiazine and folinic acid.",
    "contenders": [
     [
      "Pyrimethamine + sulfadiazine",
      "Treatment of choice."
     ],
     [
      "Cotrimoxazole",
      "Prophylaxis, or an alternative."
     ],
     [
      "Fluconazole",
      "Antifungal."
     ],
     [
      "IV ceftriaxone",
      "Bacterial meningitis."
     ]
    ],
    "src": [
     [
      "parasito-toxoplasmosis",
      "Toxoplasmosis",
      2
     ]
    ],
    "answer": "Pyrimethamine + sulfadiazine",
    "enrich": "Cotrimoxazole can be used for treatment too, and is the prophylaxis once CD4 fall under 100."
   }
  ],
  "n": 60
 },
 {
  "title": "Headache for three weeks",
  "who": "Woman, 29",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "88"
   ],
   [
    "BP",
    "118/74"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "37.9"
   ]
  ],
  "line": "HIV positive, stopped her treatment a year ago. Three weeks of worsening headache, low fever, now blurred vision and vomiting.",
  "dx": "Cryptococcal meningitis in AIDS with raised intracranial pressure",
  "outcome": "Amphotericin B with flucytosine, repeated lumbar punctures to lower the pressure, then fluconazole and antiretrovirals.",
  "takeaways": [
   "Subacute headache and fever in AIDS: cryptococcal meningitis.",
   "India ink shows capsulated yeasts. Antigen confirms.",
   "Very high CSF pressure: repeated punctures save sight and life."
  ],
  "stages": [
   {
    "id": "c",
    "label": "CSF",
    "list": "csf",
    "q": "Opening pressure 38 cmH₂O. Clear CSF, 40 lymphocytes, glucose low. What pattern?",
    "ev": "The fluid looks like rock water.",
    "hints": [
     "Clear.",
     "Mostly lymphocytes.",
     "Glucose low.",
     "Protein raised.",
     "Subacute."
    ],
    "key": 2,
    "why": "Clear, lymphocytic CSF with low glucose: tuberculous or fungal meningitis.",
    "contenders": [
     [
      "Clear lymphocytic CSF with low glucose",
      "TB or fungus."
     ],
     [
      "Purulent CSF",
      "Bacterial."
     ],
     [
      "Clear lymphocytic CSF with normal glucose",
      "Viral."
     ],
     [
      "Normal CSF",
      "Not with these cells."
     ]
    ],
    "src": [
     [
      "parasito-cryptococcosis",
      "Cryptococcosis",
      2
     ],
     [
      "infect-meningitis",
      "Community-acquired bacterial meningitis",
      2
     ]
    ],
    "answer": "Clear lymphocytic CSF with low glucose"
   },
   {
    "id": "t",
    "label": "Stain",
    "list": "test",
    "q": "Which quick stain shows the germ?",
    "ev": "The lab centrifuges the CSF.",
    "hints": [
     "A dark background.",
     "The capsule shows as a clear halo.",
     "Round budding yeasts.",
     "On the CSF pellet.",
     "Ink."
    ],
    "key": 1,
    "why": "India ink shows capsulated yeasts with a clear halo. Cryptococcal antigen confirms.",
    "contenders": [
     [
      "India ink stain",
      "Capsulated yeasts."
     ],
     [
      "Sputum smear for AFB",
      "Acid-fast bacilli, tuberculosis."
     ],
     [
      "Stool microscopy",
      "Gut parasites."
     ],
     [
      "Thick blood film",
      "Malaria."
     ]
    ],
    "src": [
     [
      "parasito-cryptococcosis",
      "Cryptococcosis",
      2
     ]
    ],
    "answer": "India ink stain"
   },
   {
    "id": "p",
    "label": "Germ",
    "list": "para",
    "q": "Which organism?",
    "ev": "Round, budding yeasts with a capsule.",
    "hints": [
     "A yeast.",
     "Thick polysaccharide capsule.",
     "Found in pigeon droppings.",
     "Inhaled.",
     "Spreads to the meninges in AIDS."
    ],
    "key": 1,
    "why": "Cryptococcus neoformans, an encapsulated yeast from pigeon droppings, causes meningitis in AIDS.",
    "contenders": [
     [
      "Cryptococcus neoformans",
      "Capsulated yeast."
     ],
     [
      "Candida albicans",
      "Mucosal yeast, no capsule."
     ],
     [
      "Toxoplasma gondii",
      "Brain abscesses, not meningitis."
     ],
     [
      "Aspergillus fumigatus",
      "Mould, lungs."
     ]
    ],
    "src": [
     [
      "parasito-cryptococcosis",
      "Cryptococcosis",
      2
     ]
    ],
    "answer": "Cryptococcus neoformans"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is the diagnosis?",
    "ev": "Antigen is strongly positive.",
    "hints": [
     "AIDS.",
     "Subacute headache.",
     "Capsulated yeasts.",
     "High opening pressure.",
     "Positive antigen."
    ],
    "key": 2,
    "why": "Subacute meningitis with capsulated yeasts in AIDS: cryptococcal meningitis.",
    "contenders": [
     [
      "Cryptococcal meningitis",
      "Yeasts, AIDS."
     ],
     [
      "Tuberculous meningitis",
      "Similar CSF, but AFB, not yeasts."
     ],
     [
      "Viral meningitis",
      "Acute, normal glucose."
     ],
     [
      "Cerebral toxoplasmosis",
      "Ring lesions."
     ]
    ],
    "src": [
     [
      "parasito-cryptococcosis",
      "Cryptococcosis",
      2
     ]
    ],
    "answer": "Cryptococcal meningitis"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "abx",
    "q": "Which induction treatment?",
    "ev": "For two weeks.",
    "hints": [
     "Two antifungals.",
     "Amphotericin IV, flucytosine by mouth.",
     "For about two weeks.",
     "Then consolidation with fluconazole.",
     "Plus lowering the CSF pressure."
    ],
    "key": 1,
    "why": "Induction with amphotericin B and flucytosine for two weeks, then fluconazole.",
    "contenders": [
     [
      "Amphotericin B + flucytosine",
      "Induction."
     ],
     [
      "Fluconazole",
      "Consolidation, later."
     ],
     [
      "IV ceftriaxone",
      "Bacteria."
     ],
     [
      "Cotrimoxazole",
      "Pneumocystis and toxo."
     ]
    ],
    "src": [
     [
      "parasito-cryptococcosis",
      "Cryptococcosis",
      2
     ]
    ],
    "answer": "Amphotericin B + flucytosine"
   }
  ],
  "n": 61
 },
 {
  "title": "Bitten by a stray dog",
  "who": "Boy, 9",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "104"
   ],
   [
    "BP",
    "108/68"
   ],
   [
    "RR",
    "20"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "Bitten on the cheek and hands by a stray dog an hour ago. Deep wounds that bled. The dog ran away.",
  "dx": "Category III rabies exposure, given post-exposure prophylaxis. A second patient with furious rabies",
  "outcome": "Wounds washed, vaccine and rabies immunoglobulin. He stayed well.",
  "takeaways": [
   "Rabies is fatal once symptoms start, so prevention is everything.",
   "Wash the wound for 15 minutes with soap and water.",
   "Deep bites, especially on the face and hands: vaccine plus immunoglobulin."
  ],
  "stages": [
   {
    "id": "w",
    "label": "First step",
    "list": "act",
    "q": "What do you do first?",
    "ev": "The wounds are dirty.",
    "hints": [
     "Simple and immediate.",
     "Soap and running water.",
     "For a long time.",
     "Removes virus from the wound.",
     "Before anything else."
    ],
    "key": 1,
    "why": "Washing the wound with soap and running water for about 15 minutes is the first and a very effective step.",
    "contenders": [
     [
      "Wash the wound with soap and water",
      "First, at once."
     ],
     [
      "Suture the wound tightly at once",
      "Traps virus in the wound."
     ],
     [
      "Wait to watch the dog first",
      "Never delay prophylaxis."
     ],
     [
      "Recovery position",
      "He is conscious."
     ]
    ],
    "src": [
     [
      "infect-rabies",
      "Rabies",
      2
     ]
    ],
    "answer": "Wash the wound with soap and water"
   },
   {
    "id": "p",
    "label": "Prophylaxis",
    "list": "edrug",
    "q": "Deep bites on the face and hands, dog unknown. What prophylaxis?",
    "ev": "The dog cannot be observed.",
    "hints": [
     "Deep, bleeding bites.",
     "On the face, near the brain.",
     "Many nerve endings in the hands.",
     "Category III.",
     "Passive and active immunity."
    ],
    "key": 3,
    "why": "Category III exposure (deep bites, face, hands, unobservable animal): rabies immunoglobulin into the wounds plus a vaccine course.",
    "contenders": [
     [
      "Rabies vaccine and immunoglobulin",
      "Category III."
     ],
     [
      "Rabies vaccine alone",
      "Category II, minor wounds."
     ],
     [
      "IM adrenaline",
      "For anaphylaxis."
     ],
     [
      "IV hydrocortisone",
      "No role."
     ]
    ],
    "src": [
     [
      "infect-rabies",
      "Rabies",
      2
     ]
    ],
    "answer": "Rabies vaccine and immunoglobulin"
   },
   {
    "id": "v",
    "label": "Virus path",
    "list": "virus",
    "q": "Which virus?",
    "ev": "Bullet-shaped under the microscope.",
    "hints": [
     "The virus travels slowly.",
     "Along peripheral nerves.",
     "Incubation of 20 to 60 days.",
     "Shorter for bites on the face.",
     "Immunity forms before it reaches the brain."
    ],
    "key": 2,
    "why": "Rabies virus travels slowly along nerves to the brain. The long incubation lets vaccination build immunity first.",
    "contenders": [
     [
      "Rabies virus",
      "Slow neural spread."
     ],
     [
      "Herpes simplex virus",
      "Also neurotropic, but no bite and fast."
     ],
     [
      "Varicella-zoster virus",
      "Latent in ganglia, not from bites."
     ],
     [
      "Measles virus",
      "Respiratory."
     ]
    ],
    "src": [
     [
      "infect-rabies",
      "Rabies",
      2
     ],
     [
      "viro1-rabies",
      "Rabies",
      1
     ]
    ],
    "answer": "Rabies virus"
   },
   {
    "id": "n",
    "label": "Another patient",
    "list": "dx",
    "q": "A man bitten two months ago, untreated, now terrified of water and agitated. Diagnosis?",
    "ev": "He is awake and lucid between spasms.",
    "hints": [
     "Bitten two months ago, no prophylaxis.",
     "Tingling at the old bite.",
     "Spasms at the sight of water.",
     "Fear of air blown on his face.",
     "Clear consciousness between attacks."
    ],
    "key": 2,
    "why": "Hydrophobia, aerophobia and agitation with clear consciousness after an untreated bite: furious rabies, almost always fatal.",
    "contenders": [
     [
      "Rabies",
      "Hydrophobia, aerophobia."
     ],
     [
      "Tetanus",
      "Lockjaw and spasms, no hydrophobia."
     ],
     [
      "Meningitis",
      "Neck stiffness, fever, no hydrophobia."
     ],
     [
      "Panic attack",
      "No bite, no paralysis."
     ]
    ],
    "src": [
     [
      "infect-rabies",
      "Rabies",
      2
     ],
     [
      "viro1-rabies",
      "Rabies",
      1
     ]
    ],
    "answer": "Rabies"
   },
   {
    "id": "o",
    "label": "The dog",
    "list": "host",
    "q": "In Morocco, which animal is the main source of human rabies?",
    "ev": "Public health is notified.",
    "hints": [
     "A domestic animal.",
     "Often stray.",
     "Bites.",
     "Vaccinating them prevents human cases.",
     "Man's best friend."
    ],
    "key": 4,
    "why": "Dogs, often stray, are the main source of human rabies. Vaccinating dogs is the key prevention.",
    "contenders": [
     [
      "Dog",
      "Main source."
     ],
     [
      "Cattle",
      "Rarely bite people."
     ],
     [
      "Sandfly",
      "Leishmaniasis."
     ],
     [
      "Anopheles mosquito",
      "Malaria."
     ]
    ],
    "src": [
     [
      "infect-rabies",
      "Rabies",
      2
     ]
    ],
    "answer": "Dog"
   }
  ],
  "n": 62
 },
 {
  "title": "Red urine after swimming",
  "who": "Boy, 12",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "84"
   ],
   [
    "BP",
    "110/68"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "From a village near a canal where children swim in summer. For months, his urine turns red at the end of each stream. Some burning when he passes urine.",
  "dx": "Urinary schistosomiasis (Schistosoma haematobium)",
  "outcome": "One dose of praziquantel. The haematuria stopped. His friends were screened.",
  "takeaways": [
   "Terminal haematuria in a child who swims in fresh water: urinary schistosomiasis.",
   "Eggs with a terminal spine in the last drops of urine.",
   "Praziquantel cures it."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is your leading diagnosis?",
    "ev": "Blood appears at the end of each stream.",
    "hints": [
     "Haematuria at the end of the stream.",
     "Swims in a canal.",
     "Months, recurrent.",
     "Burning on passing urine.",
     "Historic foci south of the Atlas."
    ],
    "key": 1,
    "why": "Terminal haematuria in a child exposed to fresh water: urinary schistosomiasis.",
    "contenders": [
     [
      "Urinary schistosomiasis",
      "Terminal haematuria, fresh water."
     ],
     [
      "Renal colic",
      "Severe loin pain."
     ],
     [
      "Pyelonephritis",
      "Fever and loin pain."
     ],
     [
      "Nephrotic syndrome",
      "Proteinuria and oedema."
     ]
    ],
    "src": [
     [
      "parasito-bilharzia",
      "Schistosomiasis (bilharzia)",
      2
     ]
    ],
    "answer": "Urinary schistosomiasis"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test finds the cause?",
    "ev": "You collect the last drops after he exercises.",
    "hints": [
     "A urine sample.",
     "Around midday, after exercise.",
     "The last drops.",
     "Under the microscope.",
     "Eggs."
    ],
    "key": 4,
    "why": "Urine collected around midday after exercise, the last drops, under the microscope: eggs of Schistosoma haematobium.",
    "contenders": [
     [
      "Urine microscopy",
      "Eggs in urine."
     ],
     [
      "Stool microscopy",
      "For S. mansoni and gut parasites."
     ],
     [
      "Blood cultures",
      "Bacteraemia."
     ],
     [
      "Abdominal CT",
      "Later, for complications."
     ]
    ],
    "src": [
     [
      "parasito-bilharzia",
      "Schistosomiasis (bilharzia)",
      2
     ]
    ],
    "answer": "Urine microscopy",
    "enrich": "Finding eggs in urine is in the lecture as a diagnosis, but urine microscopy by name is not."
   },
   {
    "id": "p",
    "label": "Parasite",
    "list": "para",
    "q": "Oval eggs with a large terminal spine. Which species?",
    "ev": "Eggs in the urine.",
    "hints": [
     "A fluke.",
     "Lives in the veins around the bladder.",
     "Terminal spine.",
     "Eggs pass in the urine.",
     "Urogenital."
    ],
    "key": 2,
    "why": "Eggs with a terminal spine in urine: Schistosoma haematobium, the urogenital species and the only one in Morocco.",
    "contenders": [
     [
      "Schistosoma haematobium",
      "Terminal spine, urine."
     ],
     [
      "Schistosoma mansoni",
      "Lateral spine, stool."
     ],
     [
      "Fasciola hepatica",
      "Liver fluke."
     ],
     [
      "Echinococcus granulosus",
      "Hydatid cyst."
     ]
    ],
    "src": [
     [
      "parasito-bilharzia",
      "Schistosomiasis (bilharzia)",
      2
     ]
    ],
    "answer": "Schistosoma haematobium"
   },
   {
    "id": "h",
    "label": "Host",
    "list": "host",
    "q": "Which intermediate host lives in the canal?",
    "ev": "Larvae leave it and pierce the skin.",
    "hints": [
     "Lives in fresh water.",
     "Releases cercariae.",
     "Cercariae pierce human skin.",
     "Bulinus.",
     "A mollusc."
    ],
    "key": 4,
    "why": "Bulinus snails release cercariae that penetrate the skin of swimmers.",
    "contenders": [
     [
      "Freshwater snail",
      "Intermediate host."
     ],
     [
      "Sandfly",
      "Leishmania."
     ],
     [
      "Dog",
      "Hydatid and leishmania."
     ],
     [
      "Anopheles mosquito",
      "Malaria."
     ]
    ],
    "src": [
     [
      "parasito-bilharzia",
      "Schistosomiasis (bilharzia)",
      2
     ]
    ],
    "answer": "Freshwater snail"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "abx",
    "q": "Which drug?",
    "ev": "One day of treatment.",
    "hints": [
     "Anti-helminth.",
     "Single day.",
     "Works on adult flukes.",
     "Also for other flukes and tapeworms.",
     "Mass treatment in schools."
    ],
    "key": 2,
    "why": "Praziquantel is the treatment of schistosomiasis.",
    "contenders": [
     [
      "Praziquantel",
      "Treats schistosomiasis."
     ],
     [
      "Albendazole",
      "For roundworms and hydatid."
     ],
     [
      "Oral metronidazole",
      "Amoebae."
     ],
     [
      "Chloroquine",
      "Malaria."
     ]
    ],
    "src": [
     [
      "parasito-bilharzia",
      "Schistosomiasis (bilharzia)",
      2
     ]
    ],
    "answer": "Praziquantel"
   }
  ],
  "n": 63
 },
 {
  "title": "Drooling in the field",
  "who": "Man, 45",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "42"
   ],
   [
    "BP",
    "86/52"
   ],
   [
    "RR",
    "28"
   ],
   [
    "SpO₂",
    "88%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Farmer, sprayed his crops without gloves or mask this morning. Now drooling, sweating, vomiting, with diarrhoea and muscle twitching. Smells of garlic.",
  "dx": "Organophosphate poisoning (cholinergic crisis)",
  "outcome": "Decontamination, high-dose atropine and pralidoxime, ventilation for two days. He recovered.",
  "takeaways": [
   "Salivation, sweating, small pupils, slow heart, diarrhoea and twitching after pesticide exposure: organophosphate poisoning.",
   "Acetylcholinesterase is blocked, so acetylcholine piles up at every synapse.",
   "Atropine dries the secretions. It does not fix the muscle weakness."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Presentation",
    "list": "dx",
    "q": "What is going on?",
    "ev": "His pupils are pinpoint.",
    "hints": [
     "Pinpoint pupils.",
     "Drooling and sweating.",
     "Slow heart.",
     "Twitching muscles.",
     "After spraying pesticide."
    ],
    "key": 4,
    "why": "Muscarinic signs (salivation, sweating, miosis, bradycardia, diarrhoea) plus nicotinic twitching after pesticide exposure: organophosphate poisoning.",
    "contenders": [
     [
      "Organophosphate poisoning",
      "Cholinergic syndrome."
     ],
     [
      "Food poisoning",
      "No miosis or twitching."
     ],
     [
      "Carbon monoxide poisoning",
      "Headache, no secretions."
     ],
     [
      "Botulism",
      "Dry mouth, dilated pupils, descending paralysis."
     ]
    ],
    "src": [
     [
      "toxico-systemic",
      "Systemic toxicology",
      2
     ],
     [
      "physio-chemical",
      "Synapses and chemical communication",
      2
     ]
    ],
    "answer": "Organophosphate poisoning",
    "enrich": "Organophosphate poisoning by name is beyond the lecture."
   },
   {
    "id": "m",
    "label": "Mechanism",
    "list": "target",
    "q": "Which enzyme is blocked?",
    "ev": "You explain to a student.",
    "hints": [
     "An enzyme in the synaptic cleft is blocked.",
     "Acetylcholine is not broken down.",
     "Stimulation goes on and on.",
     "At muscarinic and nicotinic synapses.",
     "Then the muscles tire and fail."
    ],
    "key": 0,
    "why": "Organophosphates irreversibly block acetylcholinesterase, so acetylcholine accumulates at muscarinic and nicotinic synapses.",
    "contenders": [
     [
      "Acetylcholinesterase",
      "Blocked by organophosphates."
     ],
     [
      "Nicotinic acetylcholine receptor",
      "Targeted in myasthenia."
     ],
     [
      "Acetylcholine release",
      "Blocked in botulism."
     ],
     [
      "Muscarinic receptor",
      "Blocked by atropine, the antidote."
     ]
    ],
    "src": [
     [
      "physio-chemical",
      "Synapses and chemical communication",
      2
     ],
     [
      "physio-muscle-workshop",
      "Muscle physiology workshop",
      2
     ]
    ],
    "answer": "Acetylcholinesterase"
   },
   {
    "id": "a",
    "label": "Antidote",
    "list": "edrug",
    "q": "Which drug dries his lungs and speeds his heart?",
    "ev": "His chest is full of secretions.",
    "hints": [
     "Blocks muscarinic receptors.",
     "IV, repeated.",
     "Doubled until secretions dry.",
     "Speeds the heart.",
     "Does not reverse muscle weakness."
    ],
    "key": 2,
    "why": "Atropine blocks muscarinic receptors, drying bronchial secretions and treating bradycardia. Doses are doubled until the chest is dry.",
    "contenders": [
     [
      "Atropine",
      "Muscarinic blocker."
     ],
     [
      "Pralidoxime",
      "Reactivates the enzyme, for the muscles."
     ],
     [
      "Naloxone",
      "Opioids."
     ],
     [
      "IM adrenaline",
      "Anaphylaxis."
     ]
    ],
    "src": [
     [
      "toxico-systemic",
      "Systemic toxicology",
      2
     ],
     [
      "physio-chemical",
      "Synapses and chemical communication",
      2
     ]
    ],
    "answer": "Atropine",
    "enrich": "Atropine for organophosphates is beyond the slides. The muscarinic block it gives is in the synapse lecture."
   },
   {
    "id": "o",
    "label": "Second drug",
    "list": "edrug",
    "q": "His muscles are still weak. What reactivates the enzyme?",
    "ev": "Given early, before the enzyme ages.",
    "hints": [
     "An oxime.",
     "Frees the enzyme from the poison.",
     "Helps the nicotinic weakness.",
     "Must be early.",
     "2-PAM."
    ],
    "key": 2,
    "why": "Pralidoxime reactivates acetylcholinesterase if given before the bond ages, helping the nicotinic weakness.",
    "contenders": [
     [
      "Pralidoxime",
      "Reactivates the enzyme."
     ],
     [
      "Atropine",
      "Already given, muscarinic only."
     ],
     [
      "Methylene blue",
      "Methaemoglobinaemia."
     ],
     [
      "N-acetylcysteine",
      "Paracetamol."
     ]
    ],
    "src": [
     [
      "toxico-systemic",
      "Systemic toxicology",
      2
     ]
    ],
    "answer": "Pralidoxime"
   },
   {
    "id": "g",
    "label": "His breathing",
    "list": "gas",
    "q": "pH 7.24, PaCO₂ 66 mmHg, HCO₃⁻ 27. How do you read it?",
    "ev": "His breathing muscles are tiring.",
    "hints": [
     "Low pH.",
     "High PaCO₂.",
     "Bicarbonate about normal.",
     "Weak breathing muscles.",
     "Hours, not days."
    ],
    "key": 3,
    "why": "Low pH, high PaCO₂, normal bicarbonate: acute respiratory acidosis from respiratory muscle weakness and secretions.",
    "contenders": [
     [
      "Acute respiratory acidosis",
      "Hypoventilation."
     ],
     [
      "Metabolic acidosis",
      "Low bicarbonate."
     ],
     [
      "Compensated respiratory acidosis",
      "Days, high bicarbonate."
     ],
     [
      "Acute respiratory alkalosis",
      "High pH."
     ]
    ],
    "src": [
     [
      "biochem-acid-base",
      "Acid-base balance",
      2
     ],
     [
      "fa-respiratory",
      "Respiratory function: hypoxaemia and hypercapnia",
      2
     ]
    ],
    "answer": "Acute respiratory acidosis"
   }
  ],
  "n": 64
 },
 {
  "title": "Thirty tablets",
  "who": "Woman, 19",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "92"
   ],
   [
    "BP",
    "112/70"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Took thirty 500 mg paracetamol tablets six hours ago after an argument. Now she feels fine apart from some nausea.",
  "dx": "Paracetamol overdose treated in time with N-acetylcysteine",
  "outcome": "A full course of N-acetylcysteine. Her liver tests stayed normal. Seen by the psychiatry team before going home.",
  "takeaways": [
   "Paracetamol overdose can look harmless for the first day.",
   "Measure the level at 4 hours or later and treat on the nomogram.",
   "N-acetylcysteine refills glutathione and protects the liver."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Situation",
    "list": "dx",
    "q": "What is the problem?",
    "ev": "15 g, more than 150 mg/kg.",
    "hints": [
     "A large dose.",
     "Few symptoms now.",
     "The liver damage comes later.",
     "The commonest cause of drug-induced acute liver failure.",
     "Over-the-counter painkiller."
    ],
    "key": 3,
    "why": "A large paracetamol overdose: few symptoms at first, liver failure 2 to 4 days later if untreated.",
    "contenders": [
     [
      "Paracetamol overdose",
      "Large dose, silent first day."
     ],
     [
      "Alcoholic hepatitis",
      "Alcohol, not tablets."
     ],
     [
      "Viral hepatitis",
      "No overdose."
     ],
     [
      "Food poisoning",
      "No."
     ]
    ],
    "src": [
     [
      "fa-digestive",
      "Digestive and nutrition function",
      2
     ]
    ],
    "answer": "Paracetamol overdose"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test decides treatment?",
    "ev": "Six hours after the ingestion.",
    "hints": [
     "A drug level.",
     "Taken at least 4 hours after.",
     "Plotted on a nomogram.",
     "Above the line: treat.",
     "Plus liver tests."
    ],
    "key": 3,
    "why": "The paracetamol level, taken 4 hours or more after ingestion and plotted on a nomogram, decides treatment.",
    "contenders": [
     [
      "Paracetamol level",
      "Decides treatment."
     ],
     [
      "Liver tests",
      "Often normal this early."
     ],
     [
      "Abdominal CT",
      "No role."
     ],
     [
      "Troponin",
      "Heart."
     ]
    ],
    "src": [
     [
      "fa-digestive",
      "Digestive and nutrition function",
      2
     ]
    ],
    "answer": "Paracetamol level",
    "enrich": "The nomogram is beyond the slides. Liver tests can stay normal for the first day."
   },
   {
    "id": "a",
    "label": "Antidote",
    "list": "edrug",
    "q": "The level is above the line. What do you give?",
    "ev": "IV over 21 hours.",
    "hints": [
     "An antidote.",
     "IV.",
     "Refills glutathione.",
     "Best within 8 hours.",
     "Acetylcysteine."
    ],
    "key": 3,
    "why": "N-acetylcysteine refills glutathione, which neutralises the toxic metabolite NAPQI.",
    "contenders": [
     [
      "N-acetylcysteine",
      "Glutathione donor."
     ],
     [
      "Naloxone",
      "Opioids."
     ],
     [
      "Methylene blue",
      "Methaemoglobinaemia."
     ],
     [
      "Atropine",
      "Organophosphates."
     ]
    ],
    "src": [
     [
      "fa-digestive",
      "Digestive and nutrition function",
      2
     ]
    ],
    "answer": "N-acetylcysteine"
   },
   {
    "id": "m",
    "label": "Mechanism",
    "list": "jaund",
    "q": "If untreated, which jaundice would follow on day 3?",
    "ev": "You explain to her mother.",
    "hints": [
     "The liver cells die.",
     "ALT in the thousands.",
     "Centrilobular necrosis.",
     "Bilirubin rises.",
     "INR rises."
    ],
    "key": 2,
    "why": "Untreated, the toxic metabolite kills hepatocytes: hepatocellular jaundice with ALT in the thousands.",
    "contenders": [
     [
      "Hepatocellular jaundice",
      "Dying liver cells."
     ],
     [
      "Cholestatic jaundice",
      "Blocked bile."
     ],
     [
      "Haemolytic jaundice",
      "Red cell breakdown."
     ],
     [
      "Carotenaemia",
      "Not jaundice."
     ]
    ],
    "src": [
     [
      "fa-digestive",
      "Digestive and nutrition function",
      2
     ],
     [
      "biochem-hepatic",
      "Hepatic biochemical exploration",
      2
     ]
    ],
    "answer": "Hepatocellular jaundice"
   },
   {
    "id": "s",
    "label": "Pharmacology",
    "list": "target",
    "q": "Which liver enzyme makes the toxic metabolite, and is sped up by alcohol or enzyme inducers?",
    "ev": "A pharmacist asks.",
    "hints": [
     "More of the drug goes down a toxic pathway.",
     "Inducers speed it up.",
     "Glutathione stores are low in poor nutrition.",
     "Cytochrome P450 makes NAPQI.",
     "The liver is overwhelmed sooner."
    ],
    "key": 3,
    "why": "Enzyme inducers increase P450 activity, so more paracetamol becomes the toxic metabolite NAPQI. Low glutathione lowers protection.",
    "contenders": [
     [
      "Cytochrome P450",
      "Makes NAPQI."
     ],
     [
      "Acetylcholinesterase",
      "Organophosphates."
     ],
     [
      "Voltage-gated sodium channel",
      "Local anaesthetics."
     ],
     [
      "Muscarinic receptor",
      "Atropine."
     ]
    ],
    "src": [
     [
      "pharma-biotransformation",
      "Biotransformation (drug metabolism)",
      2
     ],
     [
      "fa-digestive",
      "Digestive and nutrition function",
      2
     ]
    ],
    "answer": "Cytochrome P450"
   }
  ],
  "n": 65
 },
 {
  "title": "Collapse at the gym",
  "who": "Man, 56",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "0"
   ],
   [
    "BP",
    "0/0"
   ],
   [
    "RR",
    "0"
   ],
   [
    "SpO₂",
    "-"
   ],
   [
    "T",
    "36.6"
   ]
  ],
  "line": "Collapsed on the treadmill. Not breathing normally, no pulse. A trainer started compressions. The defibrillator pads are on.",
  "dx": "Out-of-hospital cardiac arrest from ventricular fibrillation, from an acute coronary syndrome",
  "outcome": "Two shocks, then a pulse at 6 minutes. Angioplasty of the left anterior descending artery. He went home neurologically intact.",
  "takeaways": [
   "Unresponsive and not breathing normally: start compressions and call for help.",
   "VF: shock as early as possible.",
   "Find and treat the cause, often a blocked coronary artery."
  ],
  "stages": [
   {
    "id": "a",
    "label": "First",
    "list": "act",
    "q": "He is unresponsive and gasping. What do you do?",
    "ev": "Help has been called.",
    "hints": [
     "No pulse.",
     "Gasping is not normal breathing.",
     "Hard and fast in the centre of the chest.",
     "100 to 120 a minute.",
     "Minimal pauses."
    ],
    "key": 1,
    "why": "Gasping is not breathing: start chest compressions at once, 100 to 120 per minute, 5 to 6 cm deep.",
    "contenders": [
     [
      "Chest compressions",
      "Start now."
     ],
     [
      "Check the pulse for a full minute",
      "Wastes time. No more than 10 seconds."
     ],
     [
      "Recovery position",
      "Only for someone breathing normally."
     ],
     [
      "Two large IV lines and fluids",
      "Later. Compressions first."
     ]
    ],
    "src": [
     [
      "fa-cardiac-arrest",
      "Cardiac arrest",
      2
     ]
    ],
    "answer": "Chest compressions"
   },
   {
    "id": "r",
    "label": "Rhythm",
    "list": "rhythm",
    "q": "The monitor shows a chaotic, irregular line with no complexes. Rhythm?",
    "ev": "No pulse.",
    "hints": [
     "No QRS complexes.",
     "Chaotic, irregular waves.",
     "No cardiac output.",
     "Shockable.",
     "Often from ischaemia."
    ],
    "key": 1,
    "why": "Chaotic irregular activity without QRS complexes and no pulse: ventricular fibrillation.",
    "contenders": [
     [
      "Ventricular fibrillation",
      "Chaotic, shockable."
     ],
     [
      "Asystole",
      "Flat line, not shockable."
     ],
     [
      "Ventricular tachycardia",
      "Regular wide complexes."
     ],
     [
      "Atrial fibrillation",
      "Irregular, but QRS present."
     ]
    ],
    "src": [
     [
      "fa-cardiac-arrest",
      "Cardiac arrest",
      2
     ]
    ],
    "answer": "Ventricular fibrillation"
   },
   {
    "id": "s",
    "label": "Action",
    "list": "act",
    "q": "What now?",
    "ev": "The defibrillator is charged.",
    "hints": [
     "The rhythm is shockable.",
     "Every minute of delay lowers survival.",
     "Stand clear.",
     "Then resume compressions at once.",
     "Do not check the pulse first."
    ],
    "key": 1,
    "why": "VF: defibrillate immediately, then resume compressions without checking the pulse.",
    "contenders": [
     [
      "Defibrillation",
      "Shock now."
     ],
     [
      "Check the pulse for a full minute",
      "Delay kills."
     ],
     [
      "Recovery position",
      "No."
     ],
     [
      "Chest compressions",
      "Resume after the shock."
     ]
    ],
    "src": [
     [
      "fa-cardiac-arrest",
      "Cardiac arrest",
      2
     ]
    ],
    "answer": "Defibrillation"
   },
   {
    "id": "d",
    "label": "Return",
    "list": "act",
    "q": "After the second shock and two more minutes of CPR he coughs, opens his eyes and breathes normally. The ambulance is 5 minutes away. What do you do?",
    "ev": "He is drowsy but breathing on his own.",
    "hints": [
     "He now breathes normally.",
     "He is still drowsy.",
     "His airway must stay open.",
     "Keep the pads on and watch him.",
     "He lies on his side."
    ],
    "key": 3,
    "why": "Breathing normally after return of circulation, but drowsy: put him in the recovery position, keep the pads on and reassess his breathing until help takes over.",
    "contenders": [
     [
      "Recovery position",
      "Breathing, drowsy: protect the airway."
     ],
     [
      "Chest compressions",
      "Only while he does not breathe normally."
     ],
     [
      "Defibrillation",
      "Not when he is breathing and the AED advises no shock."
     ],
     [
      "Check the pulse for a full minute",
      "Watch his breathing continuously instead."
     ]
    ],
    "src": [
     [
      "fa-cardiac-arrest",
      "Cardiac arrest",
      2
     ],
     [
      "fa-protection",
      "Protection and alert",
      2
     ]
    ],
    "answer": "Recovery position",
    "enrich": "In hospital, IV adrenaline and amiodarone are given after the third shock in shockable arrest."
   },
   {
    "id": "c",
    "label": "Cause",
    "list": "dx",
    "q": "After return of a pulse, the ECG shows ST elevation in V1 to V4. Cause?",
    "ev": "He had chest tightness for a week.",
    "hints": [
     "ST elevation in the anterior leads.",
     "Chest tightness before.",
     "VF from ischaemic myocardium.",
     "Risk factors.",
     "Troponin high."
    ],
    "key": 0,
    "why": "Anterior ST elevation after VF arrest: an acute coronary syndrome, an anterior STEMI.",
    "contenders": [
     [
      "Acute coronary syndrome",
      "Anterior STEMI."
     ],
     [
      "Pulmonary embolism",
      "Right heart strain, no ST elevation pattern."
     ],
     [
      "Acute pericarditis",
      "Diffuse ST elevation, no arrest."
     ],
     [
      "Hypertrophic cardiomyopathy",
      "Young athlete, not this ECG."
     ]
    ],
    "src": [
     [
      "fa-cardiac-arrest",
      "Cardiac arrest",
      2
     ],
     [
      "semio-cv-angina",
      "Angina pectoris",
      2
     ]
    ],
    "answer": "Acute coronary syndrome"
   }
  ],
  "n": 66
 },
 {
  "title": "He talked, then slept",
  "who": "Man, 22",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "52"
   ],
   [
    "BP",
    "178/96"
   ],
   [
    "RR",
    "10"
   ],
   [
    "SpO₂",
    "95%"
   ],
   [
    "T",
    "37.0"
   ]
  ],
  "line": "Fell and struck the side of his head on the edge of a step. Knocked out for a minute, then fine and joking. Two hours later, worsening headache, vomiting, now drowsy.",
  "dx": "Extradural haematoma from a torn middle meningeal artery, with temporal lobe herniation",
  "outcome": "Emergency craniotomy and evacuation. Full recovery.",
  "takeaways": [
   "Knocked out, a lucid interval, then decline: extradural haematoma.",
   "A blow to the pterion tears the middle meningeal artery.",
   "A dilated pupil on one side and a slow pulse with high pressure: herniation."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Presentation",
    "list": "dx",
    "q": "What is your diagnosis?",
    "ev": "He was talking normally an hour after the blow.",
    "hints": [
     "Brief loss of consciousness.",
     "Then a lucid interval.",
     "Then headache, vomiting, drowsiness.",
     "Blow to the side of the head.",
     "Young man."
    ],
    "key": 1,
    "why": "Loss of consciousness, a lucid interval, then decline after a temporal blow: extradural haematoma.",
    "contenders": [
     [
      "Extradural haematoma",
      "Lucid interval."
     ],
     [
      "Subdural haematoma",
      "Older, slower, veins."
     ],
     [
      "Subarachnoid haemorrhage",
      "Thunderclap headache, not this pattern."
     ],
     [
      "Migraine",
      "No trauma."
     ]
    ],
    "src": [
     [
      "fa-neural",
      "Neural function: intracranial pressure",
      2
     ],
     [
      "anat3-blood-supply",
      "Blood supply of the facio-maxillary region",
      2
     ]
    ],
    "answer": "Extradural haematoma"
   },
   {
    "id": "t",
    "label": "Imaging",
    "list": "test",
    "q": "Which test now?",
    "ev": "He is getting drowsier.",
    "hints": [
     "Fast.",
     "No contrast needed.",
     "Shows fresh blood as white.",
     "A lens-shaped collection.",
     "Does not cross the sutures."
    ],
    "key": 3,
    "why": "A non-contrast CT shows a lens-shaped (biconvex) hyperdense collection that does not cross suture lines.",
    "contenders": [
     [
      "Brain CT",
      "Biconvex collection."
     ],
     [
      "Lumbar puncture",
      "Dangerous with raised pressure."
     ],
     [
      "Pituitary MRI",
      "Wrong target."
     ],
     [
      "Visual field test",
      "No."
     ]
    ],
    "src": [
     [
      "fa-neural",
      "Neural function: intracranial pressure",
      2
     ],
     [
      "anat3-skull-tutorial",
      "Neuroanatomy tutorial: osteology of the skull",
      2
     ]
    ],
    "answer": "Brain CT"
   },
   {
    "id": "a",
    "label": "Vessel",
    "list": "hart",
    "q": "Which vessel tore?",
    "ev": "The skull is fractured at the pterion.",
    "hints": [
     "Runs under the pterion.",
     "A branch of the maxillary artery.",
     "Enters through the foramen spinosum.",
     "Between the bone and dura.",
     "Arterial: fast bleeding."
    ],
    "key": 2,
    "why": "The middle meningeal artery, a branch of the maxillary artery entering through the foramen spinosum, runs under the thin pterion and tears with fractures there.",
    "contenders": [
     [
      "Middle meningeal artery",
      "Extradural bleeding."
     ],
     [
      "Bridging veins",
      "Subdural haematoma."
     ],
     [
      "Berry aneurysm of the circle of Willis",
      "Subarachnoid haemorrhage."
     ],
     [
      "Superficial temporal artery",
      "Scalp bleeding, outside the skull."
     ]
    ],
    "src": [
     [
      "anat3-blood-supply",
      "Blood supply of the facio-maxillary region",
      2
     ],
     [
      "anat3-skull-tutorial",
      "Neuroanatomy tutorial: osteology of the skull",
      2
     ]
    ],
    "answer": "Middle meningeal artery"
   },
   {
    "id": "p",
    "label": "Pupil",
    "list": "lesion",
    "q": "His right pupil is now large and fixed. Which nerve is compressed?",
    "ev": "The haematoma is on the right.",
    "hints": [
     "Same side as the clot.",
     "The pupil dilates first.",
     "Parasympathetic fibres on the outside of the nerve.",
     "Pinched by the herniating temporal lobe.",
     "Later, the eye turns down and out."
    ],
    "key": 2,
    "why": "The uncus herniates and compresses the oculomotor nerve. Its outer parasympathetic fibres are hit first, so the pupil dilates on the same side.",
    "contenders": [
     [
      "Oculomotor nerve palsy",
      "Fixed dilated pupil."
     ],
     [
      "Horner syndrome",
      "Small pupil."
     ],
     [
      "Abducens nerve palsy",
      "Lateral gaze, pupil normal."
     ],
     [
      "Optic chiasm compression",
      "Field loss, pupils equal."
     ]
    ],
    "src": [
     [
      "anat3-eye-innervation",
      "Motor and sensory innervation of the eye and its appendages",
      2
     ],
     [
      "fa-neural",
      "Neural function: intracranial pressure",
      2
     ]
    ],
    "answer": "Oculomotor nerve palsy",
    "enrich": "The blown pupil from uncal herniation is beyond the lecture."
   },
   {
    "id": "i",
    "label": "Vitals",
    "list": "dx",
    "q": "Pulse 52, BP 178/96, slow irregular breathing. What does it mean?",
    "ev": "GCS falls to 8.",
    "hints": [
     "Slow pulse.",
     "High blood pressure.",
     "Irregular breathing.",
     "Falling consciousness.",
     "The brain is being squeezed."
    ],
    "key": 4,
    "why": "Bradycardia, hypertension and irregular breathing (Cushing triad) with falling consciousness: raised intracranial pressure and impending herniation.",
    "contenders": [
     [
      "Raised intracranial pressure",
      "Cushing triad."
     ],
     [
      "Hypovolaemic shock",
      "Fast pulse, low pressure."
     ],
     [
      "Distributive shock",
      "Warm, vasodilated."
     ],
     [
      "Complete heart block",
      "Slow pulse, but no head injury pattern."
     ]
    ],
    "src": [
     [
      "fa-neural",
      "Neural function: intracranial pressure",
      2
     ]
    ],
    "answer": "Raised intracranial pressure"
   }
  ],
  "n": 67
 },
 {
  "title": "Hiccups and a hoarse voice",
  "who": "Man, 64",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "88"
   ],
   [
    "BP",
    "168/96"
   ],
   [
    "RR",
    "18"
   ],
   [
    "SpO₂",
    "96%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Smoker with hypertension. Sudden vertigo and vomiting this morning, can't walk straight. His voice is hoarse, he chokes on water and keeps hiccuping. His right eyelid droops.",
  "dx": "Lateral medullary (Wallenberg) syndrome from a right vertebral and PICA infarct",
  "outcome": "Admitted to the stroke unit. Swallowing therapy. Walking again within two months.",
  "takeaways": [
   "Crossed signs, face on one side and body on the other, point to the brainstem.",
   "Lateral medulla: vertigo, ataxia, dysphagia, hoarseness, Horner and crossed pain loss.",
   "The posterior inferior cerebellar artery or vertebral artery is blocked."
  ],
  "stages": [
   {
    "id": "d",
    "label": "First",
    "list": "dx",
    "q": "Sudden neurological deficit. What category?",
    "ev": "It came on in minutes.",
    "hints": [
     "Sudden onset.",
     "Several neurological deficits at once.",
     "Smoker with hypertension.",
     "No trauma, no fever.",
     "A vascular territory."
    ],
    "key": 0,
    "why": "Sudden focal neurological deficits in a vascular risk patient: a stroke.",
    "contenders": [
     [
      "Stroke",
      "Sudden, vascular."
     ],
     [
      "Migraine",
      "Headache and aura, reversible."
     ],
     [
      "Vestibular neuritis",
      "Vertigo alone, no other deficits."
     ],
     [
      "Multiple sclerosis",
      "Younger, relapses."
     ]
    ],
    "src": [
     [
      "anat3-brainstem",
      "Anatomy of the brainstem",
      2
     ]
    ],
    "answer": "Stroke"
   },
   {
    "id": "l",
    "label": "Where",
    "list": "lesion",
    "q": "Pain lost on the right face and the left body. Right Horner. Hoarse. Where?",
    "ev": "Strength is normal.",
    "hints": [
     "Face on one side, body on the other: brainstem.",
     "Vertigo and nystagmus.",
     "Hoarseness and dysphagia: nucleus ambiguus.",
     "Horner: descending sympathetic fibres.",
     "No weakness: the pyramids are spared."
    ],
    "key": 4,
    "why": "Crossed pain and temperature loss, vertigo, Horner, dysphagia and hoarseness without weakness: the lateral medulla.",
    "contenders": [
     [
      "Lateral medullary syndrome",
      "Crossed sensory loss, no weakness."
     ],
     [
      "Brown-Séquard syndrome",
      "Spinal cord, no face signs."
     ],
     [
      "Cerebellar syndrome",
      "Ataxia without cranial nerve signs."
     ],
     [
      "Central facial palsy",
      "Lower face weakness, cortex."
     ]
    ],
    "src": [
     [
      "anat3-brainstem",
      "Anatomy of the brainstem",
      2
     ],
     [
      "anat3-ascending-tracts",
      "Functional anatomy: the ascending tracts",
      2
     ]
    ],
    "answer": "Lateral medullary syndrome",
    "enrich": "Wallenberg syndrome is beyond the lecture."
   },
   {
    "id": "a",
    "label": "Artery",
    "list": "hart",
    "q": "Which artery supplies this area?",
    "ev": "The MRI shows a small wedge in the lateral medulla.",
    "hints": [
     "A branch of the vertebral artery.",
     "The largest cerebellar branch of the vertebral.",
     "Supplies the lateral medulla.",
     "And the underside of the cerebellum.",
     "Posterior circulation."
    ],
    "key": 1,
    "why": "The posterior inferior cerebellar artery (or the vertebral artery itself) supplies the lateral medulla.",
    "contenders": [
     [
      "Posterior inferior cerebellar artery",
      "Lateral medulla."
     ],
     [
      "Middle cerebral artery",
      "Cortex, face and arm weakness."
     ],
     [
      "Posterior cerebral artery",
      "Occipital lobe, hemianopia."
     ],
     [
      "Middle meningeal artery",
      "Dura, trauma."
     ]
    ],
    "src": [
     [
      "anat3-cerebellum",
      "Anatomy of the cerebellum",
      2
     ],
     [
      "anat3-brainstem",
      "Anatomy of the brainstem",
      2
     ]
    ],
    "answer": "Posterior inferior cerebellar artery"
   },
   {
    "id": "n",
    "label": "Voice",
    "list": "cn",
    "q": "Which cranial nerve explains the hoarse voice and choking?",
    "ev": "His palate rises on one side only.",
    "hints": [
     "Supplies the larynx and pharynx.",
     "Exits through the jugular foramen.",
     "Gives the recurrent laryngeal branch.",
     "Also slows the heart.",
     "Nucleus ambiguus."
    ],
    "key": 4,
    "why": "The nucleus ambiguus of the vagus (and glossopharyngeal) supplies the pharynx and larynx: dysphagia and hoarseness.",
    "contenders": [
     [
      "Vagus nerve",
      "Larynx and pharynx."
     ],
     [
      "Hypoglossal nerve",
      "Tongue."
     ],
     [
      "Facial nerve",
      "Face muscles."
     ],
     [
      "Trigeminal nerve",
      "Face sensation, chewing."
     ]
    ],
    "src": [
     [
      "anat3-brainstem",
      "Anatomy of the brainstem",
      2
     ],
     [
      "anat3-larynx",
      "Anatomy of the larynx",
      2
     ]
    ],
    "answer": "Vagus nerve"
   },
   {
    "id": "s",
    "label": "Swallowing",
    "list": "dys",
    "q": "What kind of dysphagia?",
    "ev": "He coughs as soon as he swallows water.",
    "hints": [
     "Coughing at the start of the swallow.",
     "Fluid comes back through the nose.",
     "A neurological cause.",
     "Pharyngeal muscles weak.",
     "Aspiration risk."
    ],
    "key": 0,
    "why": "Coughing and choking at the start of the swallow from pharyngeal weakness: oropharyngeal dysphagia.",
    "contenders": [
     [
      "Oropharyngeal dysphagia",
      "Start of the swallow."
     ],
     [
      "Organic oesophageal dysphagia",
      "Food sticks lower, solids first."
     ],
     [
      "Motor oesophageal dysphagia",
      "Achalasia-type, liquids lower down."
     ],
     [
      "Globus",
      "Lump feeling, no real dysphagia."
     ]
    ],
    "src": [
     [
      "semio-gi-dysphagia",
      "Dysphagia",
      2
     ]
    ],
    "answer": "Oropharyngeal dysphagia"
   }
  ],
  "n": 68
 },
 {
  "title": "Stabbed in the back",
  "who": "Man, 26",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "96"
   ],
   [
    "BP",
    "124/78"
   ],
   [
    "RR",
    "18"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "Stabbed in the back on the left, just below the shoulder blades, an hour ago. His left leg is weak. He says his right leg \"feels strange in the bath\".",
  "dx": "Hemisection of the spinal cord at T8: Brown-Séquard syndrome",
  "outcome": "Surgical exploration and rehabilitation. Partial recovery of the left leg.",
  "takeaways": [
   "Weakness and lost vibration on the side of the lesion, lost pain and temperature on the other: cord hemisection.",
   "Dorsal columns and corticospinal tracts cross in the medulla. Spinothalamic fibres cross in the cord.",
   "Brisk reflexes and Babinski: upper motor neurone."
  ],
  "stages": [
   {
    "id": "l",
    "label": "Where",
    "list": "lesion",
    "q": "What is the pattern?",
    "ev": "You test sensation and power.",
    "hints": [
     "Left leg weak.",
     "Left leg: no vibration or joint position sense.",
     "Right leg: no pain or temperature.",
     "A level at T8.",
     "One half of the cord cut."
    ],
    "key": 4,
    "why": "Same-side weakness and loss of vibration, opposite-side loss of pain and temperature below a level: Brown-Séquard syndrome, hemisection of the cord.",
    "contenders": [
     [
      "Brown-Séquard syndrome",
      "Hemisection."
     ],
     [
      "Lateral medullary syndrome",
      "Brainstem, face involved."
     ],
     [
      "Lower motor neurone lesion",
      "Peripheral, no crossed sensory loss."
     ],
     [
      "Cerebellar syndrome",
      "Ataxia, sensation normal."
     ]
    ],
    "src": [
     [
      "anat3-spinal-cord",
      "Anatomy of the spinal cord",
      2
     ],
     [
      "anat3-ascending-tracts",
      "Functional anatomy: the ascending tracts",
      2
     ]
    ],
    "answer": "Brown-Séquard syndrome"
   },
   {
    "id": "v",
    "label": "Vibration",
    "list": "tract",
    "q": "Which pathway explains the lost vibration in the left leg?",
    "ev": "Same side as the wound.",
    "hints": [
     "Fine touch, vibration, joint position.",
     "Ascends on the same side in the cord.",
     "Crosses in the medulla.",
     "Gracile fasciculus for the leg.",
     "So a cord lesion gives same-side loss."
    ],
    "key": 1,
    "why": "The dorsal columns carry vibration and proprioception up the same side and cross in the medulla, so the loss is on the side of the lesion.",
    "contenders": [
     [
      "Dorsal columns",
      "Same-side vibration loss."
     ],
     [
      "Spinothalamic tract",
      "Pain, crosses in the cord."
     ],
     [
      "Lateral corticospinal tract",
      "Motor."
     ],
     [
      "Spinocerebellar tracts",
      "Unconscious proprioception."
     ]
    ],
    "src": [
     [
      "anat3-ascending-tracts",
      "Functional anatomy: the ascending tracts",
      2
     ]
    ],
    "answer": "Dorsal columns"
   },
   {
    "id": "p",
    "label": "Pain",
    "list": "tract",
    "q": "Which pathway explains the lost pain and temperature in the right leg?",
    "ev": "The opposite side.",
    "hints": [
     "Pain and temperature.",
     "Crosses within one or two segments.",
     "In the cord, near the entry level.",
     "So a cord lesion gives opposite-side loss.",
     "Anterolateral."
    ],
    "key": 1,
    "why": "Spinothalamic fibres cross in the cord near their entry, so a cord hemisection removes pain and temperature on the opposite side below the level.",
    "contenders": [
     [
      "Spinothalamic tract",
      "Opposite pain loss."
     ],
     [
      "Dorsal columns",
      "Same side, vibration."
     ],
     [
      "Lateral corticospinal tract",
      "Motor."
     ],
     [
      "Spinocerebellar tracts",
      "Unconscious proprioception."
     ]
    ],
    "src": [
     [
      "anat3-ascending-tracts",
      "Functional anatomy: the ascending tracts",
      2
     ]
    ],
    "answer": "Spinothalamic tract"
   },
   {
    "id": "m",
    "label": "Weakness",
    "list": "tract",
    "q": "Which pathway explains the weak left leg?",
    "ev": "Same side.",
    "hints": [
     "Voluntary movement.",
     "From the motor cortex.",
     "Crosses in the medullary pyramids.",
     "Descends on the side it supplies.",
     "Pyramidal."
    ],
    "key": 2,
    "why": "The lateral corticospinal tract has already crossed in the medulla, so a cord lesion weakens the same side below.",
    "contenders": [
     [
      "Lateral corticospinal tract",
      "Same-side weakness."
     ],
     [
      "Spinothalamic tract",
      "Sensory."
     ],
     [
      "Dorsal columns",
      "Sensory."
     ],
     [
      "Spinocerebellar tracts",
      "Coordination input."
     ]
    ],
    "src": [
     [
      "anat3-descending-tracts",
      "Functional anatomy: the descending tracts",
      2
     ]
    ],
    "answer": "Lateral corticospinal tract"
   },
   {
    "id": "r",
    "label": "Two weeks later",
    "list": "lesion",
    "q": "Three weeks later, his left knee jerk is brisk and the toe goes up. What type of lesion?",
    "ev": "The leg is stiff.",
    "hints": [
     "Brisk reflexes.",
     "Up-going plantar.",
     "Increased tone.",
     "No wasting.",
     "Above the anterior horn cell."
    ],
    "key": 1,
    "why": "Brisk reflexes, spasticity and an extensor plantar response: an upper motor neurone lesion.",
    "contenders": [
     [
      "Upper motor neurone lesion",
      "Brisk, spastic, Babinski."
     ],
     [
      "Lower motor neurone lesion",
      "Weak reflexes, wasting."
     ],
     [
      "Cerebellar syndrome",
      "Hypotonia, ataxia."
     ],
     [
      "Peripheral facial palsy",
      "Face."
     ]
    ],
    "src": [
     [
      "anat3-descending-tracts",
      "Functional anatomy: the descending tracts",
      2
     ]
    ],
    "answer": "Upper motor neurone lesion"
   }
  ],
  "n": 69
 },
 {
  "title": "Half her face slipped",
  "who": "Woman, 31",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "76"
   ],
   [
    "BP",
    "118/72"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Woke up with the right side of her face drooping. She can't close her right eye or whistle. Food tastes strange and loud sounds hurt her right ear. Six weeks pregnant.",
  "dx": "Bell's palsy (right peripheral facial nerve palsy)",
  "outcome": "Oral prednisolone and eye protection. Full recovery in two months.",
  "takeaways": [
   "Whole half of the face weak, forehead included: lower motor neurone facial palsy.",
   "Forehead spared: think a central lesion, such as a stroke.",
   "Protect the eye that cannot close."
  ],
  "stages": [
   {
    "id": "l",
    "label": "Pattern",
    "list": "lesion",
    "q": "She cannot wrinkle her right forehead. What type of palsy?",
    "ev": "Her right eye stays open when she tries to close it.",
    "hints": [
     "The forehead is weak too.",
     "The eye cannot close.",
     "Whole half of the face.",
     "Same side as the lesion.",
     "The nerve itself is affected."
    ],
    "key": 0,
    "why": "Weakness of the whole half face including the forehead: a lower motor neurone (peripheral) facial palsy.",
    "contenders": [
     [
      "Peripheral facial palsy",
      "Forehead involved."
     ],
     [
      "Central facial palsy",
      "Forehead spared."
     ],
     [
      "Horner syndrome",
      "Small pupil, slight ptosis."
     ],
     [
      "Oculomotor nerve palsy",
      "Eyelid droops, eye down and out."
     ]
    ],
    "src": [
     [
      "anat3-pns",
      "Anatomy of the peripheral nervous system",
      2
     ],
     [
      "anat3-brainstem",
      "Anatomy of the brainstem",
      2
     ]
    ],
    "answer": "Peripheral facial palsy"
   },
   {
    "id": "n",
    "label": "Nerve",
    "list": "cn",
    "q": "Which nerve?",
    "ev": "Taste on the front of her tongue is off.",
    "hints": [
     "Muscles of facial expression.",
     "Taste, front two thirds of the tongue.",
     "Stapedius: loud sounds hurt.",
     "Leaves the skull at the stylomastoid foramen.",
     "Seventh."
    ],
    "key": 1,
    "why": "The facial nerve supplies facial muscles, stapedius and taste to the front two thirds of the tongue (chorda tympani).",
    "contenders": [
     [
      "Facial nerve",
      "Face, taste, stapedius."
     ],
     [
      "Trigeminal nerve",
      "Sensation and chewing."
     ],
     [
      "Glossopharyngeal nerve",
      "Taste back of tongue."
     ],
     [
      "Hypoglossal nerve",
      "Tongue movement."
     ]
    ],
    "src": [
     [
      "anat3-pns",
      "Anatomy of the peripheral nervous system",
      2
     ],
     [
      "physio-taste-smell",
      "Taste and olfaction",
      2
     ]
    ],
    "answer": "Facial nerve"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "No other signs, no rash, normal ears. Diagnosis?",
    "ev": "It came on overnight.",
    "hints": [
     "Sudden, one-sided.",
     "Whole half face.",
     "No other neurological sign.",
     "No vesicles in the ear.",
     "Pregnancy increases the risk."
    ],
    "key": 2,
    "why": "Sudden isolated peripheral facial palsy without another cause: Bell's palsy.",
    "contenders": [
     [
      "Bell's palsy",
      "Isolated, sudden."
     ],
     [
      "Stroke",
      "Forehead spared, other signs."
     ],
     [
      "Guillain-Barré syndrome",
      "Both sides, limbs weak."
     ],
     [
      "Multiple sclerosis",
      "Other signs, relapses."
     ]
    ],
    "src": [
     [
      "anat3-pns",
      "Anatomy of the peripheral nervous system",
      2
     ]
    ],
    "answer": "Bell's palsy",
    "enrich": "Bell's palsy itself is beyond the course. The facial nerve anatomy is in the lecture."
   },
   {
    "id": "t",
    "label": "Treatment",
    "list": "edrug",
    "q": "Within 72 hours, what helps recovery?",
    "ev": "She is in her first trimester.",
    "hints": [
     "Started early.",
     "By mouth.",
     "Reduces swelling of the nerve in its bony canal.",
     "Short course.",
     "A steroid."
    ],
    "key": 2,
    "why": "Oral corticosteroids started within 72 hours improve recovery in Bell's palsy. Eye protection prevents corneal damage.",
    "contenders": [
     [
      "Oral prednisolone",
      "Improves recovery."
     ],
     [
      "IV hydrocortisone",
      "For adrenal crisis."
     ],
     [
      "IM adrenaline",
      "Anaphylaxis."
     ],
     [
      "Pyridostigmine",
      "For myasthenia."
     ]
    ],
    "src": [
     [
      "anat3-pns",
      "Anatomy of the peripheral nervous system",
      2
     ]
    ],
    "answer": "Oral prednisolone",
    "enrich": "Steroids for Bell's palsy are beyond the slides."
   },
   {
    "id": "c",
    "label": "Comparison",
    "list": "lesion",
    "q": "Next patient: right lower face weak, forehead moves normally, right arm weak. What type?",
    "ev": "He is 70 and hypertensive.",
    "hints": [
     "Forehead spared.",
     "The upper face has input from both hemispheres.",
     "Arm weak on the same side as the face.",
     "A lesion above the facial nucleus.",
     "Stroke."
    ],
    "key": 1,
    "why": "Lower face only, forehead spared, with arm weakness: a central (upper motor neurone) facial palsy, from the opposite hemisphere.",
    "contenders": [
     [
      "Central facial palsy",
      "Forehead spared."
     ],
     [
      "Peripheral facial palsy",
      "Forehead weak."
     ],
     [
      "Lower motor neurone lesion",
      "Would involve the forehead."
     ],
     [
      "Lateral medullary syndrome",
      "No face weakness."
     ]
    ],
    "src": [
     [
      "anat3-pns",
      "Anatomy of the peripheral nervous system",
      2
     ],
     [
      "anat3-descending-tracts",
      "Functional anatomy: the descending tracts",
      2
     ]
    ],
    "answer": "Central facial palsy",
    "enrich": "Central versus peripheral facial palsy is beyond the lecture."
   }
  ],
  "n": 70
 },
 {
  "title": "Staggering to the left",
  "who": "Man, 67",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "78"
   ],
   [
    "BP",
    "186/104"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "97%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "Hypertensive, stopped his pills. Sudden severe headache at the back of his head, vomiting, and he can't walk. He veers to the left. Now more drowsy.",
  "dx": "Left cerebellar haemorrhage compressing the fourth ventricle, with hydrocephalus",
  "outcome": "Emergency drain then surgical evacuation. Rehabilitation for balance.",
  "takeaways": [
   "Ataxia, nystagmus and clumsiness on one side: the cerebellum on that side.",
   "A cerebellar bleed can block the fourth ventricle and cause hydrocephalus.",
   "Brain CT first in any sudden neurological deficit."
  ],
  "stages": [
   {
    "id": "l",
    "label": "Pattern",
    "list": "lesion",
    "q": "His left finger-nose test overshoots and he cannot do fast alternating movements with the left hand. Where?",
    "ev": "Strength is normal.",
    "hints": [
     "Overshooting the target.",
     "Clumsy fast alternating movements.",
     "Wide-based, veering gait.",
     "Nystagmus.",
     "Same side as the signs."
    ],
    "key": 4,
    "why": "Dysmetria, dysdiadochokinesia, ataxia and nystagmus with normal strength: a cerebellar syndrome, on the same side as the lesion.",
    "contenders": [
     [
      "Cerebellar syndrome",
      "Same-side ataxia."
     ],
     [
      "Upper motor neurone lesion",
      "Weakness and brisk reflexes."
     ],
     [
      "Lateral medullary syndrome",
      "Crossed sensory signs too."
     ],
     [
      "Peripheral facial palsy",
      "Face."
     ]
    ],
    "src": [
     [
      "anat3-cerebellum",
      "Anatomy of the cerebellum",
      2
     ]
    ],
    "answer": "Cerebellar syndrome"
   },
   {
    "id": "t",
    "label": "Imaging",
    "list": "test",
    "q": "Which test first?",
    "ev": "He is getting drowsy.",
    "hints": [
     "Fast.",
     "Shows fresh blood.",
     "Done before any lumbar puncture.",
     "Shows the ventricles.",
     "Non-contrast."
    ],
    "key": 1,
    "why": "Non-contrast brain CT shows a bleed and the size of the ventricles.",
    "contenders": [
     [
      "Brain CT",
      "First test."
     ],
     [
      "Lumbar puncture",
      "Dangerous with a mass."
     ],
     [
      "Visual field test",
      "No."
     ],
     [
      "ECG",
      "Not the first test."
     ]
    ],
    "src": [
     [
      "anat3-cerebellum",
      "Anatomy of the cerebellum",
      2
     ],
     [
      "fa-neural",
      "Neural function: intracranial pressure",
      2
     ]
    ],
    "answer": "Brain CT"
   },
   {
    "id": "d",
    "label": "Cause",
    "list": "dx",
    "q": "A 3 cm bleed in the left cerebellar hemisphere. What is it?",
    "ev": "His blood pressure is very high.",
    "hints": [
     "Sudden.",
     "Untreated hypertension.",
     "Bleeding into brain tissue.",
     "Posterior fossa.",
     "A type of stroke."
    ],
    "key": 1,
    "why": "A haemorrhage into the cerebellum from hypertension: a haemorrhagic stroke.",
    "contenders": [
     [
      "Stroke",
      "Haemorrhagic."
     ],
     [
      "Subarachnoid haemorrhage",
      "Blood around the brain."
     ],
     [
      "Brain abscess",
      "Fever, ring lesion."
     ],
     [
      "Migraine",
      "No bleed."
     ]
    ],
    "src": [
     [
      "anat3-cerebellum",
      "Anatomy of the cerebellum",
      2
     ]
    ],
    "answer": "Stroke"
   },
   {
    "id": "h",
    "label": "Worse",
    "list": "dx",
    "q": "Six hours later: drowsier, the lateral and third ventricles are large. Why?",
    "ev": "The fourth ventricle is squashed.",
    "hints": [
     "The ventricles above are dilated.",
     "The fourth ventricle is compressed.",
     "CSF cannot leave.",
     "Pressure rises.",
     "A drain is placed."
    ],
    "key": 3,
    "why": "The bleed compresses the fourth ventricle. CSF cannot drain, the ventricles above dilate: obstructive hydrocephalus.",
    "contenders": [
     [
      "Obstructive hydrocephalus",
      "Blocked CSF flow."
     ],
     [
      "Cerebral oedema",
      "Swelling, ventricles small."
     ],
     [
      "Subdural haematoma",
      "Collection outside the brain."
     ],
     [
      "Meningitis",
      "Infection."
     ]
    ],
    "src": [
     [
      "anat3-ventricles",
      "Anatomy of the ventricles and CSF",
      2
     ],
     [
      "fa-neural",
      "Neural function: intracranial pressure",
      2
     ]
    ],
    "answer": "Obstructive hydrocephalus"
   },
   {
    "id": "c",
    "label": "Pathway",
    "list": "tract",
    "q": "Which pathways bring unconscious information on limb position to the cerebellum?",
    "ev": "A student asks during the ward round.",
    "hints": [
     "Unconscious proprioception.",
     "From muscle spindles and tendons.",
     "Mostly to the same side of the cerebellum.",
     "Through the inferior and superior peduncles.",
     "Not the dorsal columns."
    ],
    "key": 2,
    "why": "The spinocerebellar tracts carry unconscious proprioception to the same side of the cerebellum.",
    "contenders": [
     [
      "Spinocerebellar tracts",
      "To the cerebellum."
     ],
     [
      "Dorsal columns",
      "Conscious proprioception, to the cortex."
     ],
     [
      "Spinothalamic tract",
      "Pain."
     ],
     [
      "Lateral corticospinal tract",
      "Motor."
     ]
    ],
    "src": [
     [
      "anat3-ascending-tracts",
      "Functional anatomy: the ascending tracts",
      2
     ],
     [
      "anat3-cerebellum",
      "Anatomy of the cerebellum",
      2
     ]
    ],
    "answer": "Spinocerebellar tracts"
   }
  ],
  "n": 71
 },
 {
  "title": "Double vision by evening",
  "who": "Woman, 28",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "78"
   ],
   [
    "BP",
    "116/70"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "For two months her eyelids droop and she sees double by the end of the day. Chewing a steak tires her jaw. Mornings are better.",
  "dx": "Generalised myasthenia gravis with a thymoma, then a myasthenic crisis",
  "outcome": "Pyridostigmine, thymectomy, steroids. A crisis after a chest infection needed ventilation and IV immunoglobulin. She recovered.",
  "takeaways": [
   "Fatigable weakness, worse with use and by evening: myasthenia gravis.",
   "Antibodies against the nicotinic acetylcholine receptor.",
   "Look for a thymoma."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is your diagnosis?",
    "ev": "Her eyelid droops more after she looks up for a minute.",
    "hints": [
     "Weakness worsens with use.",
     "Better after rest.",
     "Eyes and face first.",
     "Sensation and reflexes are normal.",
     "Pupils normal."
    ],
    "key": 0,
    "why": "Fatigable weakness of the eyelids, eye muscles and chewing, with normal pupils and sensation: myasthenia gravis.",
    "contenders": [
     [
      "Myasthenia gravis",
      "Fatigable weakness."
     ],
     [
      "Botulism",
      "Descending, pupils dilated, acute."
     ],
     [
      "Guillain-Barré syndrome",
      "Ascending, reflexes lost."
     ],
     [
      "Multiple sclerosis",
      "Sensory and other signs."
     ]
    ],
    "src": [
     [
      "physio-muscle-2",
      "Muscle physiology, part II",
      2
     ]
    ],
    "answer": "Myasthenia gravis"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which blood test confirms it?",
    "ev": "You order a specific antibody.",
    "hints": [
     "Autoantibodies.",
     "Positive in most generalised cases.",
     "Against the receptor.",
     "A blood test.",
     "AChR."
    ],
    "key": 4,
    "why": "Anti-acetylcholine receptor antibodies confirm myasthenia gravis.",
    "contenders": [
     [
      "Anti-acetylcholine receptor antibodies",
      "Confirm the diagnosis."
     ],
     [
      "Anti-TPO antibodies",
      "Thyroid."
     ],
     [
      "Lumbar puncture",
      "Guillain-Barré."
     ],
     [
      "Brain CT",
      "No."
     ]
    ],
    "src": [
     [
      "physio-muscle-2",
      "Muscle physiology, part II",
      2
     ]
    ],
    "answer": "Anti-acetylcholine receptor antibodies"
   },
   {
    "id": "m",
    "label": "Target",
    "list": "target",
    "q": "What do her antibodies attack?",
    "ev": "Her antibody test is positive.",
    "hints": [
     "On the muscle side of the junction.",
     "Receptors for acetylcholine.",
     "Ion channels opened by ACh.",
     "Fewer receptors, weaker signal.",
     "Nicotinic."
    ],
    "key": 3,
    "why": "Autoantibodies reduce postsynaptic nicotinic acetylcholine receptors at the neuromuscular junction.",
    "contenders": [
     [
      "Nicotinic acetylcholine receptor",
      "Postsynaptic."
     ],
     [
      "Acetylcholine release",
      "Presynaptic: Lambert-Eaton or botulism."
     ],
     [
      "Acetylcholinesterase",
      "Organophosphates."
     ],
     [
      "Muscarinic receptor",
      "Smooth muscle and glands."
     ]
    ],
    "src": [
     [
      "physio-muscle-2",
      "Muscle physiology, part II",
      2
     ],
     [
      "physio-chemical",
      "Synapses and chemical communication",
      2
     ]
    ],
    "answer": "Nicotinic acetylcholine receptor",
    "enrich": "Antibody testing is beyond the lecture."
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "edrug",
    "q": "Which tablet improves her symptoms?",
    "ev": "She takes it three times a day.",
    "hints": [
     "Keeps acetylcholine longer in the cleft.",
     "Inhibits the enzyme that breaks it down.",
     "Acts in hours.",
     "Can cause cramps and diarrhoea.",
     "Mestinon."
    ],
    "key": 1,
    "why": "An acetylcholinesterase inhibitor such as pyridostigmine keeps acetylcholine in the cleft longer to act on the remaining receptors.",
    "contenders": [
     [
      "Pyridostigmine",
      "Anticholinesterase."
     ],
     [
      "Atropine",
      "The opposite effect at muscarinic sites."
     ],
     [
      "Pralidoxime",
      "Reactivates cholinesterase."
     ],
     [
      "Beta-blocker",
      "Can worsen myasthenia."
     ]
    ],
    "src": [
     [
      "physio-muscle-2",
      "Muscle physiology, part II",
      2
     ]
    ],
    "answer": "Pyridostigmine"
   },
   {
    "id": "c",
    "label": "Crisis",
    "list": "gas",
    "q": "After a chest infection she can barely breathe. pH 7.29, PaCO₂ 58, HCO₃⁻ 26. How do you read it?",
    "ev": "She can only count to 8 in one breath.",
    "hints": [
     "Low pH.",
     "High PaCO₂.",
     "Normal bicarbonate.",
     "Weak breathing muscles.",
     "Hours."
    ],
    "key": 3,
    "why": "Low pH with high PaCO₂ and normal bicarbonate: acute respiratory acidosis from respiratory muscle weakness, a myasthenic crisis.",
    "contenders": [
     [
      "Acute respiratory acidosis",
      "Weak breathing."
     ],
     [
      "Metabolic acidosis",
      "Low bicarbonate."
     ],
     [
      "Acute respiratory alkalosis",
      "Fast breathing."
     ],
     [
      "Compensated respiratory acidosis",
      "Chronic."
     ]
    ],
    "src": [
     [
      "biochem-acid-base",
      "Acid-base balance",
      2
     ]
    ],
    "answer": "Acute respiratory acidosis",
    "enrich": "A myasthenic crisis is treated with ventilation and IV immunoglobulin or plasma exchange."
   }
  ],
  "n": 72
 },
 {
  "title": "Legs gave way after the diarrhoea",
  "who": "Man, 37",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "108"
   ],
   [
    "BP",
    "148/92"
   ],
   [
    "RR",
    "22"
   ],
   [
    "SpO₂",
    "96%"
   ],
   [
    "T",
    "37.0"
   ]
  ],
  "line": "Three weeks after a bout of diarrhoea, tingling in his feet, then weakness rising up his legs over five days. Now he can't stand and his hands are getting weak.",
  "dx": "Guillain-Barré syndrome after Campylobacter enteritis",
  "outcome": "IV immunoglobulin, close monitoring of breathing in the intensive care unit. He walked again after three months of rehabilitation.",
  "takeaways": [
   "Ascending, symmetric weakness with lost reflexes after an infection: Guillain-Barré syndrome.",
   "CSF: high protein with normal cells.",
   "Watch the vital capacity. Breathing can fail."
  ],
  "stages": [
   {
    "id": "l",
    "label": "Pattern",
    "list": "lesion",
    "q": "Weak legs, no knee or ankle jerks, soft muscles. What type of lesion?",
    "ev": "Plantar responses are down-going.",
    "hints": [
     "Reflexes absent.",
     "Floppy muscles.",
     "Plantars down.",
     "Symmetric.",
     "Peripheral nerves."
    ],
    "key": 0,
    "why": "Weakness with lost reflexes and low tone: a lower motor neurone pattern, here in the peripheral nerves.",
    "contenders": [
     [
      "Lower motor neurone lesion",
      "Areflexia, low tone."
     ],
     [
      "Upper motor neurone lesion",
      "Brisk reflexes."
     ],
     [
      "Brown-Séquard syndrome",
      "Crossed sensory loss."
     ],
     [
      "Cerebellar syndrome",
      "Ataxia, strength normal."
     ]
    ],
    "src": [
     [
      "anat3-descending-tracts",
      "Functional anatomy: the descending tracts",
      2
     ]
    ],
    "answer": "Lower motor neurone lesion"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is your diagnosis?",
    "ev": "It began three weeks after diarrhoea.",
    "hints": [
     "After an infection.",
     "Rising from the feet.",
     "Symmetric.",
     "Reflexes lost.",
     "Immune attack on the peripheral nerves."
    ],
    "key": 1,
    "why": "Ascending symmetric weakness with areflexia after an infection: Guillain-Barré syndrome, an immune attack on the peripheral nerves, their myelin or axons.",
    "contenders": [
     [
      "Guillain-Barré syndrome",
      "Ascending, areflexic."
     ],
     [
      "Myasthenia gravis",
      "Fatigable, reflexes normal."
     ],
     [
      "Botulism",
      "Descending, from the eyes."
     ],
     [
      "Multiple sclerosis",
      "Central, brisk reflexes."
     ]
    ],
    "src": [
     [
      "physio-neurons",
      "Neurons and electrical communication",
      2
     ],
     [
      "histo1-nervous",
      "Nervous tissue",
      1
     ]
    ],
    "answer": "Guillain-Barré syndrome",
    "enrich": "Guillain-Barré syndrome itself is beyond the course. Myelin and conduction are in the lectures."
   },
   {
    "id": "c",
    "label": "CSF",
    "list": "csf",
    "q": "CSF: protein 1.8 g/L, 2 cells, glucose normal. Pattern?",
    "ev": "The fluid is clear.",
    "hints": [
     "Protein high.",
     "Cells normal.",
     "Glucose normal.",
     "Clear.",
     "Dissociation between the two."
    ],
    "key": 1,
    "why": "Raised CSF protein with a normal cell count (albuminocytological dissociation) is typical of Guillain-Barré syndrome.",
    "contenders": [
     [
      "High protein with normal cells",
      "Guillain-Barré."
     ],
     [
      "Clear lymphocytic CSF with normal glucose",
      "Viral meningitis."
     ],
     [
      "Purulent CSF",
      "Bacterial."
     ],
     [
      "Normal CSF",
      "Protein is high."
     ]
    ],
    "src": [
     [
      "infect-meningitis",
      "Community-acquired bacterial meningitis",
      2
     ]
    ],
    "answer": "High protein with normal cells",
    "enrich": "CSF in Guillain-Barré is beyond the lecture."
   },
   {
    "id": "m",
    "label": "Trigger",
    "list": "germ",
    "q": "His stool culture three weeks ago grew a curved Gram-negative rod. Which germ triggers this most often?",
    "ev": "He ate undercooked chicken.",
    "hints": [
     "Gram-negative.",
     "Curved, S-shaped.",
     "From poultry.",
     "The commonest trigger of this syndrome.",
     "Its sugars mimic nerve gangliosides."
    ],
    "key": 4,
    "why": "Campylobacter jejuni, from undercooked poultry, is the commonest trigger: its lipo-oligosaccharides mimic nerve gangliosides.",
    "contenders": [
     [
      "Campylobacter jejuni",
      "Molecular mimicry."
     ],
     [
      "Escherichia coli",
      "Straight rod."
     ],
     [
      "Staphylococcus aureus",
      "Cocci, food toxin."
     ],
     [
      "Listeria monocytogenes",
      "Gram-positive."
     ]
    ],
    "src": [
     [
      "bacterio1-enterobacteria-2",
      "Enterobacteriaceae II: Salmonella, Enterobacter and Proteus",
      1
     ],
     [
      "infect-tiac",
      "Collective foodborne toxi-infections (TIAC)",
      2
     ]
    ],
    "answer": "Campylobacter jejuni",
    "enrich": "Campylobacter as the trigger is beyond the course."
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "edrug",
    "q": "Which treatment shortens the illness?",
    "ev": "His vital capacity is falling.",
    "hints": [
     "Given IV.",
     "Pooled donor antibodies.",
     "Over five days.",
     "Plasma exchange is the alternative.",
     "Steroids do not help here."
    ],
    "key": 4,
    "why": "IV immunoglobulin (or plasma exchange) shortens Guillain-Barré syndrome. Steroids do not help.",
    "contenders": [
     [
      "IV immunoglobulin",
      "Shortens the illness."
     ],
     [
      "Oral prednisolone",
      "Not effective here."
     ],
     [
      "Pyridostigmine",
      "For myasthenia."
     ],
     [
      "IV hydrocortisone",
      "Not effective here."
     ]
    ],
    "src": [
     [
      "physio-neurons",
      "Neurons and electrical communication",
      2
     ]
    ],
    "answer": "IV immunoglobulin",
    "enrich": "IV immunoglobulin and plasma exchange are beyond the course."
   }
  ],
  "n": 73
 },
 {
  "title": "The worst headache of her life",
  "who": "Woman, 48",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "64"
   ],
   [
    "BP",
    "172/98"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "37.2"
   ]
  ],
  "line": "Sudden explosive headache while lifting a box, at its worst within seconds. Vomited twice. Her neck is stiff and light hurts her eyes.",
  "dx": "Subarachnoid haemorrhage from a ruptured berry aneurysm",
  "outcome": "The aneurysm was coiled the next day. She recovered with mild memory problems.",
  "takeaways": [
   "A thunderclap headache, maximal in seconds: subarachnoid haemorrhage until proven otherwise.",
   "CT first. If normal, a lumbar puncture after 12 hours looks for blood products.",
   "Berry aneurysms of the circle of Willis are the usual cause."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Presentation",
    "list": "dx",
    "q": "What must you exclude first?",
    "ev": "She has never had a headache like it.",
    "hints": [
     "Thunderclap onset.",
     "Worst ever.",
     "Neck stiffness.",
     "Light hurts.",
     "No fever."
    ],
    "key": 0,
    "why": "A sudden thunderclap headache with neck stiffness and vomiting: subarachnoid haemorrhage.",
    "contenders": [
     [
      "Subarachnoid haemorrhage",
      "Thunderclap."
     ],
     [
      "Migraine",
      "Builds over minutes to hours, known pattern."
     ],
     [
      "Meningitis",
      "Fever, not seconds."
     ],
     [
      "Raised intracranial pressure",
      "Gradual, morning headaches."
     ]
    ],
    "src": [
     [
      "anat3-ventricles",
      "Anatomy of the ventricles and CSF",
      2
     ],
     [
      "fa-neural",
      "Neural function: intracranial pressure",
      2
     ]
    ],
    "answer": "Subarachnoid haemorrhage"
   },
   {
    "id": "t",
    "label": "Imaging",
    "list": "test",
    "q": "Which test first?",
    "ev": "She is alert.",
    "hints": [
     "Fast.",
     "Non-contrast.",
     "Shows blood in the cisterns and sulci.",
     "Most sensitive in the first hours.",
     "Before any puncture."
    ],
    "key": 3,
    "why": "Non-contrast CT shows blood in the basal cisterns and sulci. It is most sensitive in the first hours.",
    "contenders": [
     [
      "Brain CT",
      "First."
     ],
     [
      "Lumbar puncture",
      "Only if CT is normal, after 12 hours."
     ],
     [
      "Pituitary MRI",
      "No."
     ],
     [
      "Fundoscopy",
      "Not the test."
     ]
    ],
    "src": [
     [
      "fa-neural",
      "Neural function: intracranial pressure",
      2
     ]
    ],
    "answer": "Brain CT"
   },
   {
    "id": "c",
    "label": "If CT normal",
    "list": "csf",
    "q": "Another patient: CT normal, puncture at 12 h. Which CSF result confirms the bleed?",
    "ev": "Three tubes are collected.",
    "hints": [
     "Blood in all three tubes.",
     "The colour does not fade from tube 1 to 3.",
     "Yellow supernatant after spinning.",
     "Bilirubin from broken red cells.",
     "Not from the needle."
    ],
    "key": 1,
    "why": "Blood that stays the same across three tubes, with yellow supernatant (xanthochromia), means a true subarachnoid bleed, not a traumatic tap.",
    "contenders": [
     [
      "Bloody CSF that does not clear",
      "True bleed."
     ],
     [
      "Bloody CSF that clears",
      "Traumatic tap."
     ],
     [
      "Purulent CSF",
      "Bacterial meningitis."
     ],
     [
      "Normal CSF",
      "Excludes it."
     ]
    ],
    "src": [
     [
      "anat3-ventricles",
      "Anatomy of the ventricles and CSF",
      2
     ],
     [
      "infect-meningitis",
      "Community-acquired bacterial meningitis",
      2
     ]
    ],
    "answer": "Bloody CSF that does not clear"
   },
   {
    "id": "a",
    "label": "Source",
    "list": "hart",
    "q": "Angiography shows the source. What usually bleeds?",
    "ev": "At a branch point at the base of the brain.",
    "hints": [
     "At a branching point.",
     "At the base of the brain.",
     "A thin-walled sac.",
     "Linked to smoking and high blood pressure.",
     "Circle of Willis."
    ],
    "key": 4,
    "why": "Most non-traumatic subarachnoid haemorrhages come from a ruptured berry aneurysm of the circle of Willis.",
    "contenders": [
     [
      "Berry aneurysm of the circle of Willis",
      "Usual source."
     ],
     [
      "Middle meningeal artery",
      "Extradural, trauma."
     ],
     [
      "Bridging veins",
      "Subdural."
     ],
     [
      "Posterior inferior cerebellar artery",
      "Infarct of the medulla."
     ]
    ],
    "src": [
     [
      "anat3-ventricles",
      "Anatomy of the ventricles and CSF",
      2
     ],
     [
      "anat3-blood-supply",
      "Blood supply of the facio-maxillary region",
      2
     ]
    ],
    "answer": "Berry aneurysm of the circle of Willis",
    "enrich": "Berry aneurysms are beyond the lecture."
   },
   {
    "id": "s",
    "label": "Warning sign",
    "list": "cn",
    "q": "Another patient: sudden headache, eyelid fully closed, eye down and out, large pupil. Which nerve does an aneurysm press on?",
    "ev": "A posterior communicating artery aneurysm.",
    "hints": [
     "Complete ptosis.",
     "Eye down and out.",
     "Large pupil.",
     "Runs next to the posterior communicating artery.",
     "Third nerve."
    ],
    "key": 4,
    "why": "A posterior communicating artery aneurysm compresses the oculomotor nerve: ptosis, eye down and out and a dilated pupil. A painful third nerve palsy needs urgent imaging.",
    "contenders": [
     [
      "Oculomotor nerve",
      "Pupil-involving third nerve palsy."
     ],
     [
      "Abducens nerve",
      "Eye cannot look out."
     ],
     [
      "Facial nerve",
      "Face."
     ],
     [
      "Trigeminal nerve",
      "Face sensation."
     ]
    ],
    "src": [
     [
      "anat3-eye-innervation",
      "Motor and sensory innervation of the eye and its appendages",
      2
     ],
     [
      "anat3-blood-supply",
      "Blood supply of the facio-maxillary region",
      2
     ]
    ],
    "answer": "Oculomotor nerve"
   }
  ],
  "n": 74
 },
 {
  "title": "Bumping into the left",
  "who": "Man, 71",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "84"
   ],
   [
    "BP",
    "152/88"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "97%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Since yesterday he keeps knocking his left shoulder on door frames and misses food on the left of his plate. He has atrial fibrillation and stopped his anticoagulant.",
  "dx": "Left homonymous hemianopia from a right posterior cerebral artery stroke (cardioembolic)",
  "outcome": "Anticoagulant restarted. He learned scanning techniques for reading.",
  "takeaways": [
   "Losing the same half of the field in both eyes: a lesion behind the chiasm, on the opposite side.",
   "Occipital stroke: posterior cerebral artery.",
   "Atrial fibrillation without anticoagulation throws clots to the brain."
  ],
  "stages": [
   {
    "id": "f",
    "label": "Fields",
    "list": "field",
    "q": "Confrontation testing: the left half is missing in both eyes. Which defect?",
    "ev": "Each eye is tested alone.",
    "hints": [
     "Both eyes.",
     "The same side in each.",
     "The whole half.",
     "Left side.",
     "Behind the chiasm."
    ],
    "key": 4,
    "why": "The same half of the field lost in both eyes: a homonymous hemianopia, from a lesion of the opposite optic tract, radiation or occipital cortex.",
    "contenders": [
     [
      "Homonymous hemianopia",
      "Same half, both eyes."
     ],
     [
      "Bitemporal hemianopia",
      "Outer halves, chiasm."
     ],
     [
      "Monocular blindness",
      "One eye."
     ],
     [
      "Central scotoma",
      "Optic nerve."
     ]
    ],
    "src": [
     [
      "physio-vision",
      "Physiology of vision",
      2
     ],
     [
      "anat3-pns",
      "Anatomy of the peripheral nervous system",
      2
     ]
    ],
    "answer": "Homonymous hemianopia"
   },
   {
    "id": "w",
    "label": "Cause",
    "list": "dx",
    "q": "It began suddenly yesterday. What is the cause?",
    "ev": "No headache, no injury.",
    "hints": [
     "Sudden.",
     "Atrial fibrillation without anticoagulation.",
     "Older, hypertensive.",
     "A vascular territory.",
     "MRI shows a fresh infarct."
    ],
    "key": 1,
    "why": "Sudden field loss in a patient with untreated atrial fibrillation: an ischaemic stroke from an embolus.",
    "contenders": [
     [
      "Stroke",
      "Sudden, embolic."
     ],
     [
      "Pituitary apoplexy",
      "Sudden headache, bitemporal loss."
     ],
     [
      "Migraine",
      "Transient aura with headache."
     ],
     [
      "Multiple sclerosis",
      "Younger, optic neuritis."
     ]
    ],
    "src": [
     [
      "anat3-pns",
      "Anatomy of the peripheral nervous system",
      2
     ],
     [
      "semio-cv-arrhythmia",
      "Arrhythmias",
      2
     ]
    ],
    "answer": "Stroke"
   },
   {
    "id": "a",
    "label": "Artery",
    "list": "hart",
    "q": "Which artery supplies the occipital visual cortex?",
    "ev": "The MRI shows a right occipital infarct.",
    "hints": [
     "From the basilar artery.",
     "Posterior circulation.",
     "Supplies the occipital lobe.",
     "And the underside of the temporal lobe.",
     "Posterior cerebral."
    ],
    "key": 4,
    "why": "The posterior cerebral artery supplies the occipital lobe. Its occlusion gives a contralateral homonymous hemianopia.",
    "contenders": [
     [
      "Posterior cerebral artery",
      "Occipital lobe."
     ],
     [
      "Middle cerebral artery",
      "Face and arm, language."
     ],
     [
      "Ophthalmic artery",
      "Retina: one eye."
     ],
     [
      "Posterior inferior cerebellar artery",
      "Medulla and cerebellum."
     ]
    ],
    "src": [
     [
      "anat3-pns",
      "Anatomy of the peripheral nervous system",
      2
     ]
    ],
    "answer": "Posterior cerebral artery"
   },
   {
    "id": "r",
    "label": "Rhythm",
    "list": "rhythm",
    "q": "Which rhythm on the ECG?",
    "ev": "His pulse is irregular.",
    "hints": [
     "Irregular.",
     "No P waves.",
     "Narrow QRS.",
     "Fibrillatory baseline.",
     "Clots form in the left atrial appendage."
    ],
    "key": 4,
    "why": "Atrial fibrillation: irregular, no P waves. Stasis in the left atrium forms clots that embolise to the brain.",
    "contenders": [
     [
      "Atrial fibrillation",
      "Irregular, no P."
     ],
     [
      "Atrial flutter",
      "Sawtooth waves."
     ],
     [
      "Sinus rhythm",
      "Regular with P waves."
     ],
     [
      "Complete heart block",
      "Slow, dissociated."
     ]
    ],
    "src": [
     [
      "semio-cv-arrhythmia",
      "Arrhythmias",
      2
     ],
     [
      "physio1-ecg",
      "Electrocardiography (ECG)",
      1
     ]
    ],
    "answer": "Atrial fibrillation"
   },
   {
    "id": "p",
    "label": "Prevention",
    "list": "ctx",
    "q": "What prevents the next stroke?",
    "ev": "He stopped it because of bruising.",
    "hints": [
     "Prevents clots in the atria.",
     "Taken every day.",
     "Warfarin or a direct oral agent.",
     "Bleeding is the side effect.",
     "Long term."
    ],
    "key": 1,
    "why": "An oral anticoagulant prevents cardioembolic stroke in atrial fibrillation.",
    "contenders": [
     [
      "Oral anticoagulant",
      "Prevents emboli."
     ],
     [
      "Digoxin",
      "Rate control only."
     ],
     [
      "Statin",
      "Atheroma, not AF clots."
     ],
     [
      "Thrombolysis",
      "Acute only, and too late here."
     ]
    ],
    "src": [
     [
      "semio-cv-arrhythmia",
      "Arrhythmias",
      2
     ]
    ],
    "answer": "Oral anticoagulant"
   }
  ],
  "n": 75
 },
 {
  "title": "The room spins when she rolls over",
  "who": "Woman, 58",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "78"
   ],
   [
    "BP",
    "128/76"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "For a week, the room spins for less than a minute whenever she rolls onto her right side in bed or looks up to a shelf. Between attacks she is fine. Hearing normal.",
  "dx": "Benign paroxysmal positional vertigo of the right posterior canal",
  "outcome": "A repositioning manoeuvre cured it in one session.",
  "takeaways": [
   "Brief vertigo triggered by head position, normal hearing: benign paroxysmal positional vertigo.",
   "Otoconia from the utricle float into a semicircular canal.",
   "Dix-Hallpike provokes it. A repositioning manoeuvre treats it."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is your diagnosis?",
    "ev": "She feels sick during the spins.",
    "hints": [
     "Seconds, not hours.",
     "Triggered by turning in bed.",
     "Hearing normal.",
     "No tinnitus.",
     "Otherwise well."
    ],
    "key": 1,
    "why": "Brief positional vertigo with normal hearing: benign paroxysmal positional vertigo.",
    "contenders": [
     [
      "Benign paroxysmal positional vertigo",
      "Brief, positional."
     ],
     [
      "Vestibular neuritis",
      "Days of constant vertigo after a virus."
     ],
     [
      "Ménière's disease",
      "Hours, with hearing loss and tinnitus."
     ],
     [
      "Stroke",
      "Other neurological signs."
     ]
    ],
    "src": [
     [
      "physio-vestibular",
      "The vestibular system",
      2
     ]
    ],
    "answer": "Benign paroxysmal positional vertigo",
    "enrich": "BPPV is beyond the course. The otolith organs and canals are in the vestibular lecture."
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which bedside test provokes it?",
    "ev": "You lay her back quickly with her head turned and hanging.",
    "hints": [
     "Quick lying back.",
     "Head turned 45°.",
     "Head hangs below the bed.",
     "Torsional nystagmus after a few seconds.",
     "Fades within a minute."
    ],
    "key": 3,
    "why": "The Dix-Hallpike manoeuvre provokes torsional nystagmus and vertigo after a short latency when the posterior canal is involved.",
    "contenders": [
     [
      "Dix-Hallpike test",
      "Provokes positional nystagmus."
     ],
     [
      "Visual field test",
      "Vision."
     ],
     [
      "Brain CT",
      "Not needed for typical BPPV."
     ],
     [
      "Lumbar puncture",
      "No."
     ]
    ],
    "src": [
     [
      "physio-vestibular",
      "The vestibular system",
      2
     ]
    ],
    "answer": "Dix-Hallpike test",
    "enrich": "The Dix-Hallpike test is beyond the course."
   },
   {
    "id": "m",
    "label": "Another patient",
    "list": "dx",
    "q": "A woman with attacks lasting hours: spinning, roaring in one ear, a full ear and fluctuating hearing loss. Diagnosis?",
    "ev": "Between attacks her hearing is down on that side.",
    "hints": [
     "Attacks last hours.",
     "Tinnitus.",
     "Fullness in the ear.",
     "Hearing loss that fluctuates.",
     "Too much endolymph."
    ],
    "key": 4,
    "why": "Hour-long attacks of vertigo with tinnitus, aural fullness and fluctuating hearing loss: Ménière's disease, from endolymphatic hydrops.",
    "contenders": [
     [
      "Ménière's disease",
      "Vertigo with hearing loss."
     ],
     [
      "Benign paroxysmal positional vertigo",
      "Seconds, positional, normal hearing."
     ],
     [
      "Vestibular neuritis",
      "Days, normal hearing."
     ],
     [
      "Migraine",
      "Can cause vertigo, but no hearing loss."
     ]
    ],
    "src": [
     [
      "physio-vestibular",
      "The vestibular system",
      2
     ],
     [
      "anat3-ear-2",
      "Anatomy of the ear, part 2: the inner ear",
      2
     ]
    ],
    "answer": "Ménière's disease",
    "enrich": "Ménière's disease is beyond the course."
   },
   {
    "id": "n",
    "label": "Nerve",
    "list": "cn",
    "q": "Which cranial nerve carries the signal from the canals?",
    "ev": "To the vestibular nuclei.",
    "hints": [
     "Balance and hearing.",
     "Through the internal acoustic meatus.",
     "To the brainstem.",
     "Eighth.",
     "Vestibular part."
    ],
    "key": 3,
    "why": "The vestibular part of the vestibulocochlear nerve carries the canal signals to the vestibular nuclei.",
    "contenders": [
     [
      "Vestibulocochlear nerve",
      "Balance and hearing."
     ],
     [
      "Facial nerve",
      "Shares the meatus, but face and taste."
     ],
     [
      "Trigeminal nerve",
      "Face sensation."
     ],
     [
      "Abducens nerve",
      "Lateral rectus."
     ]
    ],
    "src": [
     [
      "anat3-ear-2",
      "Anatomy of the ear, part 2: the inner ear",
      2
     ],
     [
      "physio-vestibular",
      "The vestibular system",
      2
     ]
    ],
    "answer": "Vestibulocochlear nerve"
   },
   {
    "id": "o",
    "label": "Another patient",
    "list": "dx",
    "q": "A man with three days of constant spinning after a cold, hearing normal. Diagnosis?",
    "ev": "He cannot stand.",
    "hints": [
     "Constant, not brief.",
     "Days.",
     "After a viral illness.",
     "Hearing normal.",
     "Nystagmus away from the bad side."
    ],
    "key": 2,
    "why": "Constant vertigo for days after a virus with normal hearing: vestibular neuritis.",
    "contenders": [
     [
      "Vestibular neuritis",
      "Constant, days."
     ],
     [
      "Benign paroxysmal positional vertigo",
      "Brief, positional."
     ],
     [
      "Ménière's disease",
      "Hearing loss and tinnitus."
     ],
     [
      "Stroke",
      "A cerebellar stroke can mimic it: look for limb ataxia."
     ]
    ],
    "src": [
     [
      "physio-vestibular",
      "The vestibular system",
      2
     ]
    ],
    "answer": "Vestibular neuritis",
    "enrich": "Vestibular neuritis is beyond the lecture."
   }
  ],
  "n": 76
 },
 {
  "title": "A nosebleed that would not stop",
  "who": "Boy, 14",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "102"
   ],
   [
    "BP",
    "118/72"
   ],
   [
    "RR",
    "18"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Bleeding from the left nostril for 20 minutes after picking his nose. He has been tilting his head back and swallowing blood.",
  "dx": "Anterior epistaxis from Kiesselbach's plexus",
  "outcome": "Firm pressure on the soft nose, leaning forward, for 15 minutes. Then cautery of a small vessel. Home the same day.",
  "takeaways": [
   "Most nosebleeds come from the front of the septum.",
   "Lean forward and pinch the soft part of the nose. Do not tilt the head back.",
   "Swallowed blood can come back up as dark vomit."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Where is it bleeding from?",
    "ev": "Blood runs from the front of the nose.",
    "hints": [
     "From the front of the nose.",
     "After nose picking.",
     "Young.",
     "One nostril.",
     "Visible vessel on the septum."
    ],
    "key": 4,
    "why": "An anterior epistaxis, the common type, from the front of the nasal septum.",
    "contenders": [
     [
      "Anterior epistaxis",
      "Front of the septum."
     ],
     [
      "Posterior epistaxis",
      "Older, from the back, harder to stop."
     ],
     [
      "Bleeding peptic ulcer",
      "Vomited blood, melaena."
     ],
     [
      "Immune thrombocytopenia",
      "Bruising and low platelets."
     ]
    ],
    "src": [
     [
      "anat3-nasal-cavity",
      "Anatomy of the nasal cavity",
      2
     ]
    ],
    "answer": "Anterior epistaxis"
   },
   {
    "id": "a",
    "label": "Where",
    "list": "hart",
    "q": "Which area bleeds?",
    "ev": "On the front of the septum.",
    "hints": [
     "Front, lower septum.",
     "Many arteries meet here.",
     "Branches of both carotid systems.",
     "Superficial vessels.",
     "Little's area."
    ],
    "key": 4,
    "why": "Kiesselbach's plexus (Little's area) on the anterior septum, where branches of the internal and external carotid arteries meet, is the usual source.",
    "contenders": [
     [
      "Kiesselbach's plexus",
      "Anterior septum."
     ],
     [
      "Maxillary artery",
      "Posterior bleeds via its branches."
     ],
     [
      "Ophthalmic artery",
      "Ethmoidal branches, upper nose."
     ],
     [
      "Facial artery",
      "Contributes, but not the named area."
     ]
    ],
    "src": [
     [
      "anat3-nasal-cavity",
      "Anatomy of the nasal cavity",
      2
     ]
    ],
    "answer": "Kiesselbach's plexus"
   },
   {
    "id": "f",
    "label": "First aid",
    "list": "act",
    "q": "What do you do first?",
    "ev": "He keeps tipping his head back.",
    "hints": [
     "Sit up and lean forward.",
     "Pinch the soft part of the nose.",
     "For 10 to 15 minutes without letting go.",
     "Breathe through the mouth.",
     "Spit out blood instead of swallowing it."
    ],
    "key": 1,
    "why": "Most anterior nosebleeds stop with firm pressure on the soft nose for 10 to 15 minutes, leaning forward so blood is not swallowed.",
    "contenders": [
     [
      "Lean forward and pinch the nose",
      "Pressure, head forward."
     ],
     [
      "Tilt the head back",
      "He swallows the blood."
     ],
     [
      "Lie him flat",
      "Blood runs down his throat."
     ],
     [
      "Two large IV lines and fluids",
      "Not for a simple nosebleed."
     ]
    ],
    "src": [
     [
      "anat3-nasal-cavity",
      "Anatomy of the nasal cavity",
      2
     ],
     [
      "fa-bleeding",
      "Bleeding",
      2
     ]
    ],
    "answer": "Lean forward and pinch the nose"
   },
   {
    "id": "b",
    "label": "Vomit",
    "list": "bleed",
    "q": "He then vomits dark blood. What kind of bleeding is it?",
    "ev": "His mother is scared.",
    "hints": [
     "He swallowed blood for 20 minutes.",
     "The stomach turned it dark.",
     "No abdominal pain.",
     "No previous ulcer symptoms.",
     "The source is the nose."
    ],
    "key": 0,
    "why": "Vomiting dark blood after a nosebleed with the head tilted back: swallowed epistaxis, not an upper GI bleed.",
    "contenders": [
     [
      "Swallowed epistaxis",
      "Blood from the nose."
     ],
     [
      "Upper GI bleeding",
      "No GI source here."
     ],
     [
      "Haemoptysis",
      "Coughed up, frothy."
     ],
     [
      "Gum bleeding",
      "Small amounts."
     ]
    ],
    "src": [
     [
      "semio-gi-bleeding",
      "Gastrointestinal bleeding",
      2
     ],
     [
      "anat3-nasal-cavity",
      "Anatomy of the nasal cavity",
      2
     ]
    ],
    "answer": "Swallowed epistaxis"
   },
   {
    "id": "c",
    "label": "If it recurs",
    "list": "test",
    "q": "It keeps recurring with bruising on his legs. Which test first?",
    "ev": "He has small red spots on his shins.",
    "hints": [
     "Platelets.",
     "Red cells.",
     "White cells.",
     "Cheap and fast.",
     "First line in any bleeding tendency."
    ],
    "key": 4,
    "why": "Recurrent nosebleeds with petechiae: check the blood count and platelets first.",
    "contenders": [
     [
      "Blood count",
      "Platelets first."
     ],
     [
      "Brain CT",
      "No."
     ],
     [
      "Upper GI endoscopy",
      "No."
     ],
     [
      "Chest CT",
      "No."
     ]
    ],
    "src": [
     [
      "hemato1-platelets",
      "Thrombocytopenia and thrombocytosis",
      1
     ],
     [
      "hemato1-bleeding",
      "Approach to the bleeding patient",
      1
     ]
    ],
    "answer": "Blood count"
   }
  ],
  "n": 77
 },
 {
  "title": "Swollen and frothy",
  "who": "Boy, 6",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "96"
   ],
   [
    "BP",
    "102/64"
   ],
   [
    "RR",
    "20"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Puffy eyes in the morning for a week, now his legs and scrotum are swollen. His urine is frothy. No blood in it.",
  "dx": "Nephrotic syndrome (minimal change disease)",
  "outcome": "Oral steroids. The proteinuria cleared within four weeks.",
  "takeaways": [
   "Oedema, heavy proteinuria and low albumin: nephrotic syndrome.",
   "On electrophoresis: albumin very low, alpha-2 high.",
   "Low oncotic pressure lets water leave the vessels."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is the diagnosis?",
    "ev": "Albumin 15 g/L, cholesterol high.",
    "hints": [
     "Swelling around the eyes, then legs.",
     "Frothy urine.",
     "Low albumin.",
     "High cholesterol.",
     "No blood in the urine."
    ],
    "key": 2,
    "why": "Oedema, frothy urine (proteinuria), low albumin and high cholesterol: nephrotic syndrome.",
    "contenders": [
     [
      "Nephrotic syndrome",
      "Protein loss, oedema."
     ],
     [
      "Acute left heart failure",
      "Breathless, crackles."
     ],
     [
      "Cirrhosis",
      "Ascites, liver signs."
     ],
     [
      "Acute kidney injury",
      "Creatinine up, little urine."
     ]
    ],
    "src": [
     [
      "biochem-renal",
      "Renal biochemical exploration",
      2
     ],
     [
      "biochem-spe",
      "Serum protein electrophoresis",
      2
     ]
    ],
    "answer": "Nephrotic syndrome"
   },
   {
    "id": "t",
    "label": "Measure",
    "list": "test",
    "q": "How do you measure the protein loss?",
    "ev": "Frothy urine.",
    "hints": [
     "A single urine sample.",
     "Compares protein with creatinine.",
     "No 24-hour collection needed.",
     "Easy in a child.",
     "Here very high."
    ],
    "key": 2,
    "why": "A spot urine protein/creatinine ratio measures proteinuria in a child. A 24-hour collection is the adult reference but impractical at his age.",
    "contenders": [
     [
      "Urine protein/creatinine ratio",
      "Spot sample."
     ],
     [
      "24-hour urine protein",
      "Impractical in a 6-year-old."
     ],
     [
      "Urine dipstick for ketones",
      "Ketones."
     ],
     [
      "Blood cultures",
      "No."
     ]
    ],
    "src": [
     [
      "biochem-renal",
      "Renal biochemical exploration",
      2
     ],
     [
      "physio-renal-gfr",
      "Renal physiology 3: glomerular filtration",
      2
     ]
    ],
    "answer": "Urine protein/creatinine ratio",
    "enrich": "The spot ratio is beyond the lecture, which uses the 24-hour collection."
   },
   {
    "id": "e",
    "label": "Electrophoresis",
    "list": "spe",
    "q": "Serum protein electrophoresis: what pattern?",
    "ev": "Albumin low, alpha-2 high, gamma low.",
    "hints": [
     "Albumin very low.",
     "Alpha-2 rises: big proteins too large to leak.",
     "Gamma low: IgG lost in urine.",
     "Not a single narrow peak.",
     "Typical of protein loss through the glomerulus."
    ],
    "key": 1,
    "why": "Very low albumin with a raised alpha-2 (macroglobulin is too large to filter) and low gamma: the nephrotic pattern.",
    "contenders": [
     [
      "Nephrotic pattern",
      "Low albumin, high alpha-2."
     ],
     [
      "Monoclonal peak",
      "A narrow gamma band, myeloma."
     ],
     [
      "Inflammatory pattern",
      "Alpha-1 and alpha-2 up, albumin less low."
     ],
     [
      "Cirrhosis pattern",
      "Beta-gamma bridging."
     ]
    ],
    "src": [
     [
      "biochem-spe",
      "Serum protein electrophoresis",
      2
     ]
    ],
    "answer": "Nephrotic pattern"
   },
   {
    "id": "m",
    "label": "Treatment",
    "list": "edrug",
    "q": "In a child, what is the first treatment?",
    "ev": "His blood pressure and kidney function are normal.",
    "hints": [
     "By mouth.",
     "Most children respond within weeks.",
     "Minimal change disease is the usual cause at this age.",
     "A steroid.",
     "A biopsy only if he does not respond."
    ],
    "key": 3,
    "why": "Nephrotic syndrome in a young child is usually minimal change disease, which responds to oral corticosteroids.",
    "contenders": [
     [
      "Oral prednisolone",
      "Steroid-responsive."
     ],
     [
      "IV immunoglobulin",
      "No role."
     ],
     [
      "Pyridostigmine",
      "Myasthenia."
     ],
     [
      "IV hydrocortisone",
      "IV, for adrenal crisis, not this."
     ]
    ],
    "src": [
     [
      "biochem-renal",
      "Renal biochemical exploration",
      2
     ]
    ],
    "answer": "Oral prednisolone",
    "enrich": "Steroid treatment of minimal change disease is beyond the course."
   },
   {
    "id": "l",
    "label": "Complication",
    "list": "dx",
    "q": "Two weeks later his left calf is swollen and tender. What happened?",
    "ev": "D-dimers are high.",
    "hints": [
     "One leg, not both.",
     "Calf tender and warm.",
     "Clotting proteins lost and made in excess.",
     "Antithrombin leaks into the urine.",
     "Blood is more likely to clot."
    ],
    "key": 3,
    "why": "Nephrotic syndrome is a hypercoagulable state (antithrombin lost in urine, more clotting factors made): deep vein thrombosis.",
    "contenders": [
     [
      "Deep vein thrombosis",
      "Hypercoagulable."
     ],
     [
      "Right heart failure",
      "Both legs."
     ],
     [
      "Peripheral artery disease",
      "Cold, pale, pulses lost."
     ],
     [
      "Septic arthritis",
      "A hot joint."
     ]
    ],
    "src": [
     [
      "biochem-spe",
      "Serum protein electrophoresis",
      2
     ],
     [
      "hemato1-coagulation",
      "Coagulation (secondary haemostasis)",
      1
     ]
    ],
    "answer": "Deep vein thrombosis",
    "enrich": "The clotting risk of nephrotic syndrome is beyond the course."
   }
  ],
  "n": 78
 },
 {
  "title": "Back pain and broken kidneys",
  "who": "Man, 66",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "92"
   ],
   [
    "BP",
    "132/80"
   ],
   [
    "RR",
    "18"
   ],
   [
    "SpO₂",
    "97%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "Months of back pain, tiredness and two chest infections. Now thirsty, constipated and confused. Creatinine has doubled since spring.",
  "dx": "Multiple myeloma with hypercalcaemia and kidney injury",
  "outcome": "Hydration, treatment of the calcium, then chemotherapy. Kidney function partly recovered.",
  "takeaways": [
   "Bone pain, anaemia, high calcium, kidney failure and infections in an older adult: think myeloma.",
   "Serum protein electrophoresis shows a monoclonal peak.",
   "Plasma cells in the marrow confirm it."
  ],
  "stages": [
   {
    "id": "c",
    "label": "Calcium",
    "list": "test",
    "q": "He is confused, thirsty and constipated. Which blood test explains it?",
    "ev": "His bones hurt.",
    "hints": [
     "Thirst and polyuria.",
     "Constipation.",
     "Confusion.",
     "Bone destruction releases a mineral.",
     "Adjust to albumin."
    ],
    "key": 3,
    "why": "Thirst, constipation and confusion with bone pain: check calcium. In myeloma, calcium is high and PTH suppressed.",
    "contenders": [
     [
      "Calcium and PTH",
      "Hypercalcaemia."
     ],
     [
      "TSH and FT4",
      "Thyroid."
     ],
     [
      "HbA1c",
      "Diabetes."
     ],
     [
      "Troponin",
      "Heart."
     ]
    ],
    "src": [
     [
      "biochem-calcium",
      "Calcium-phosphate balance",
      2
     ],
     [
      "semio-endo-parathyroid",
      "Parathyroid semiology",
      2
     ]
    ],
    "answer": "Calcium and PTH"
   },
   {
    "id": "e",
    "label": "Electrophoresis",
    "list": "spe",
    "q": "Serum protein electrophoresis shows a narrow, tall band in gamma. Pattern?",
    "ev": "Other gamma globulins are low.",
    "hints": [
     "A single narrow peak.",
     "In the gamma zone.",
     "One clone of plasma cells.",
     "Other immunoglobulins suppressed.",
     "Typed by immunofixation."
    ],
    "key": 0,
    "why": "A narrow tall band in gamma with low normal immunoglobulins: a monoclonal peak.",
    "contenders": [
     [
      "Monoclonal peak",
      "One clone."
     ],
     [
      "Polyclonal hypergammaglobulinaemia",
      "Broad rise, many clones."
     ],
     [
      "Nephrotic pattern",
      "Low albumin, high alpha-2."
     ],
     [
      "Hypogammaglobulinaemia",
      "Low gamma, no peak."
     ]
    ],
    "src": [
     [
      "biochem-spe",
      "Serum protein electrophoresis",
      2
     ]
    ],
    "answer": "Monoclonal peak"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "Marrow: 40% plasma cells. Diagnosis?",
    "ev": "X-rays show punched-out holes in the skull.",
    "hints": [
     "Monoclonal peak.",
     "Bone lesions.",
     "High calcium.",
     "Kidney injury.",
     "Plasma cells in the marrow."
    ],
    "key": 4,
    "why": "A monoclonal peak, lytic bone lesions, hypercalcaemia, renal failure and marrow plasmacytosis: multiple myeloma.",
    "contenders": [
     [
      "Multiple myeloma",
      "Plasma cell clone."
     ],
     [
      "Primary hyperparathyroidism",
      "High calcium with high PTH, no peak."
     ],
     [
      "Chronic lymphocytic leukaemia",
      "Lymphocytes in blood."
     ],
     [
      "Liver metastases",
      "Not this pattern."
     ]
    ],
    "src": [
     [
      "biochem-spe",
      "Serum protein electrophoresis",
      2
     ]
    ],
    "answer": "Multiple myeloma"
   },
   {
    "id": "k",
    "label": "Kidney",
    "list": "dx",
    "q": "Why have his kidneys failed?",
    "ev": "Light chains are found in the urine.",
    "hints": [
     "Light chains filtered and casts formed.",
     "Calcium damages tubules.",
     "Dehydration.",
     "Creatinine rising over weeks.",
     "Partly reversible."
    ],
    "key": 0,
    "why": "Free light chains form casts in the tubules. Hypercalcaemia and dehydration add to an acute kidney injury.",
    "contenders": [
     [
      "Light-chain cast nephropathy",
      "Casts block tubules."
     ],
     [
      "Nephrotic syndrome",
      "Protein, oedema."
     ],
     [
      "Renal colic",
      "Stones."
     ],
     [
      "Pyelonephritis",
      "Infection."
     ]
    ],
    "src": [
     [
      "biochem-spe",
      "Serum protein electrophoresis",
      2
     ],
     [
      "biochem-renal",
      "Renal biochemical exploration",
      2
     ]
    ],
    "answer": "Light-chain cast nephropathy",
    "enrich": "Cast nephropathy by name is beyond the lecture."
   },
   {
    "id": "i",
    "label": "Infections",
    "list": "spe",
    "q": "Why does he keep catching chest infections?",
    "ev": "His normal antibodies are low.",
    "hints": [
     "The clone crowds out normal plasma cells.",
     "Normal immunoglobulins are suppressed.",
     "Encapsulated bacteria.",
     "Despite a high total protein.",
     "Functional antibody deficiency."
    ],
    "key": 1,
    "why": "The clone suppresses normal plasma cells, so functional immunoglobulins are low: immunoparesis, a functional hypogammaglobulinaemia.",
    "contenders": [
     [
      "Hypogammaglobulinaemia",
      "Normal antibodies low."
     ],
     [
      "Polyclonal hypergammaglobulinaemia",
      "The opposite."
     ],
     [
      "Inflammatory pattern",
      "A response, not the cause."
     ],
     [
      "Cirrhosis pattern",
      "Liver."
     ]
    ],
    "src": [
     [
      "biochem-spe",
      "Serum protein electrophoresis",
      2
     ],
     [
      "immuno1-immunoglobulins",
      "Immunoglobulins and antibody functions",
      1
     ]
    ],
    "answer": "Hypogammaglobulinaemia"
   }
  ],
  "n": 79
 },
 {
  "title": "Bloated after the trek",
  "who": "Woman, 24",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "82"
   ],
   [
    "BP",
    "112/70"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Back from two weeks hiking in the Atlas, drinking stream water. Three weeks of bloating, foul burps and pale, greasy, floating stools. She has lost 3 kg.",
  "dx": "Giardiasis",
  "outcome": "Metronidazole cleared it within a week.",
  "takeaways": [
   "Greasy diarrhoea, bloating and weight loss after drinking untreated water: giardiasis.",
   "Giardia lives in the duodenum and jejunum and blocks fat absorption.",
   "Cysts in stool on repeated samples. Metronidazole treats it."
  ],
  "stages": [
   {
    "id": "m",
    "label": "Stools",
    "list": "dmech",
    "q": "What kind of diarrhoea?",
    "ev": "No blood, no fever.",
    "hints": [
     "Pale, greasy, floating.",
     "Bloating and foul burps.",
     "Weight loss.",
     "No blood or fever.",
     "Fat is not absorbed."
    ],
    "key": 0,
    "why": "Greasy, pale, floating stools with bloating and weight loss: malabsorption.",
    "contenders": [
     [
      "Malabsorptive diarrhoea",
      "Fatty stools."
     ],
     [
      "Invasive diarrhoea",
      "Blood, mucus, fever."
     ],
     [
      "Secretory diarrhoea",
      "Watery, huge volumes."
     ],
     [
      "Motor diarrhoea",
      "After meals, urgency."
     ]
    ],
    "src": [
     [
      "semio-gi-diarrhoea",
      "Diarrhoea",
      2
     ]
    ],
    "answer": "Malabsorptive diarrhoea"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test finds the cause?",
    "ev": "Three samples on different days.",
    "hints": [
     "A stool sample.",
     "Repeated, since shedding comes and goes.",
     "Under the microscope.",
     "Looks for cysts and trophozoites.",
     "With a concentration technique."
    ],
    "key": 1,
    "why": "Stool microscopy on repeated samples shows Giardia cysts or trophozoites.",
    "contenders": [
     [
      "Stool microscopy",
      "Cysts and trophozoites."
     ],
     [
      "Stool culture",
      "For bacteria."
     ],
     [
      "Colonoscopy",
      "Giardia lives higher, in the duodenum."
     ],
     [
      "Blood cultures",
      "No."
     ]
    ],
    "src": [
     [
      "parasito-flagellates",
      "Intestinal and urogenital flagellates",
      2
     ],
     [
      "parasito-diagnosis",
      "Diagnosis in parasitology",
      2
     ]
    ],
    "answer": "Stool microscopy"
   },
   {
    "id": "p",
    "label": "Parasite",
    "list": "para",
    "q": "Pear-shaped forms with two nuclei, like a face. Which parasite?",
    "ev": "They have four pairs of flagella.",
    "hints": [
     "A flagellate.",
     "Pear-shaped trophozoite.",
     "Two nuclei.",
     "Lives in the duodenum and jejunum.",
     "Cysts resist chlorine."
    ],
    "key": 3,
    "why": "Giardia intestinalis: a pear-shaped flagellate with two nuclei that lives in the duodenum and jejunum.",
    "contenders": [
     [
      "Giardia intestinalis",
      "Duodenal flagellate."
     ],
     [
      "Entamoeba histolytica",
      "Colon, bloody stools."
     ],
     [
      "Ascaris lumbricoides",
      "A worm, not a protozoan."
     ],
     [
      "Cryptococcus neoformans",
      "Yeast, meninges."
     ]
    ],
    "src": [
     [
      "parasito-flagellates",
      "Intestinal and urogenital flagellates",
      2
     ]
    ],
    "answer": "Giardia intestinalis"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is the diagnosis?",
    "ev": "Cysts in two of three samples.",
    "hints": [
     "Untreated water.",
     "Malabsorption.",
     "Giardia cysts.",
     "Duodenum.",
     "Common in children and travellers."
    ],
    "key": 2,
    "why": "Malabsorptive diarrhoea after untreated water with Giardia in stool: giardiasis.",
    "contenders": [
     [
      "Giardiasis",
      "Giardia, malabsorption."
     ],
     [
      "Coeliac disease",
      "Gluten, villous atrophy, chronic."
     ],
     [
      "Amoebic dysentery",
      "Blood and mucus."
     ],
     [
      "Cholera",
      "Rice water."
     ]
    ],
    "src": [
     [
      "parasito-flagellates",
      "Intestinal and urogenital flagellates",
      2
     ]
    ],
    "answer": "Giardiasis"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "abx",
    "q": "Which drug?",
    "ev": "A short course.",
    "hints": [
     "A nitroimidazole.",
     "By mouth.",
     "Avoid alcohol with it.",
     "Also used for amoebae and anaerobes.",
     "Metallic taste."
    ],
    "key": 0,
    "why": "A nitroimidazole such as metronidazole (or tinidazole, secnidazole) treats giardiasis.",
    "contenders": [
     [
      "Oral metronidazole",
      "Nitroimidazole."
     ],
     [
      "Praziquantel",
      "Flukes."
     ],
     [
      "Albendazole",
      "Worms."
     ],
     [
      "Oral doxycycline",
      "Bacteria."
     ]
    ],
    "src": [
     [
      "parasito-flagellates",
      "Intestinal and urogenital flagellates",
      2
     ]
    ],
    "answer": "Oral metronidazole"
   }
  ],
  "n": 80
 },
 {
  "title": "Itching at night",
  "who": "Girl, 5",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "96"
   ],
   [
    "BP",
    "98/60"
   ],
   [
    "RR",
    "20"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "For two weeks she scratches her bottom at night and sleeps badly. Her little brother has started doing the same. She bites her nails.",
  "dx": "Pinworm infection (enterobiasis)",
  "outcome": "Albendazole for the whole family, repeated after two weeks, with nail cutting and hand washing.",
  "takeaways": [
   "Night-time anal itching in a child: pinworm.",
   "The female lays eggs around the anus at night: the scotch-tape test in the morning.",
   "Treat the whole family and repeat the dose."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is your leading diagnosis?",
    "ev": "No fever, eats well.",
    "hints": [
     "Anal itching.",
     "Worse at night.",
     "A sibling is affected.",
     "Nail biting.",
     "Tiny white threads seen by her mother."
    ],
    "key": 4,
    "why": "Night-time anal itching in children sharing a home: pinworm infection.",
    "contenders": [
     [
      "Pinworm infection",
      "Night itch, children."
     ],
     [
      "Haemorrhoids",
      "Rare in children."
     ],
     [
      "Anal fissure",
      "Pain on passing stool, blood."
     ],
     [
      "Giardiasis",
      "Diarrhoea, not itch."
     ]
    ],
    "src": [
     [
      "parasito-nematodes",
      "Intestinal nematodes: pinworm, Ascaris, whipworm",
      2
     ]
    ],
    "answer": "Pinworm infection"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test?",
    "ev": "Done in the morning before washing.",
    "hints": [
     "Adhesive tape on the anal skin.",
     "First thing in the morning.",
     "Stuck on a slide.",
     "Looks for eggs.",
     "Graham."
    ],
    "key": 4,
    "why": "Eggs are laid on the perianal skin at night: the Graham scotch-tape test in the morning finds them.",
    "contenders": [
     [
      "Scotch tape test",
      "Eggs on the skin."
     ],
     [
      "Stool microscopy",
      "Eggs are rarely in stool."
     ],
     [
      "Colonoscopy",
      "No."
     ],
     [
      "Blood count",
      "Not diagnostic."
     ]
    ],
    "src": [
     [
      "parasito-nematodes",
      "Intestinal nematodes: pinworm, Ascaris, whipworm",
      2
     ]
    ],
    "answer": "Scotch tape test"
   },
   {
    "id": "p",
    "label": "Parasite",
    "list": "para",
    "q": "Flattened eggs on one side. Which worm?",
    "ev": "Small white worms.",
    "hints": [
     "A roundworm.",
     "Lives in the caecum and colon.",
     "Female crawls out at night.",
     "Eggs infective within hours.",
     "Self-reinfection from fingers."
    ],
    "key": 4,
    "why": "Enterobius vermicularis: eggs infective within hours, so scratching fingers reinfect.",
    "contenders": [
     [
      "Enterobius vermicularis",
      "Pinworm."
     ],
     [
      "Ascaris lumbricoides",
      "Large roundworm, eggs mature in soil."
     ],
     [
      "Strongyloides stercoralis",
      "Larvae through skin."
     ],
     [
      "Giardia intestinalis",
      "Protozoan."
     ]
    ],
    "src": [
     [
      "parasito-nematodes",
      "Intestinal nematodes: pinworm, Ascaris, whipworm",
      2
     ]
    ],
    "answer": "Enterobius vermicularis"
   },
   {
    "id": "h",
    "label": "Host",
    "list": "host",
    "q": "Which host is the only reservoir?",
    "ev": "Her mother worries about the dog.",
    "hints": [
     "No animal reservoir.",
     "Spread between people.",
     "Hands and bedding.",
     "Common in households.",
     "Us."
    ],
    "key": 4,
    "why": "Pinworm has no animal reservoir: humans only, spread through hands, bedding and dust.",
    "contenders": [
     [
      "Human",
      "Only host."
     ],
     [
      "Dog",
      "Not for pinworm."
     ],
     [
      "Sheep",
      "Hydatid cycle."
     ],
     [
      "Freshwater snail",
      "Schistosomes."
     ]
    ],
    "src": [
     [
      "parasito-nematodes",
      "Intestinal nematodes: pinworm, Ascaris, whipworm",
      2
     ]
    ],
    "answer": "Human"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "abx",
    "q": "Which drug?",
    "ev": "For the whole family.",
    "hints": [
     "A benzimidazole.",
     "One dose.",
     "Repeated after 2 to 3 weeks.",
     "Plus hygiene.",
     "Also for hydatid cysts."
    ],
    "key": 3,
    "why": "Albendazole (or flubendazole) in one dose repeated after 2 to 3 weeks, for the whole family, with hygiene measures.",
    "contenders": [
     [
      "Albendazole",
      "Repeated dose."
     ],
     [
      "Praziquantel",
      "Flukes and tapeworms."
     ],
     [
      "Oral metronidazole",
      "Protozoa."
     ],
     [
      "Fluconazole",
      "Fungi."
     ]
    ],
    "src": [
     [
      "parasito-nematodes",
      "Intestinal nematodes: pinworm, Ascaris, whipworm",
      2
     ]
    ],
    "answer": "Albendazole"
   }
  ],
  "n": 81
 },
 {
  "title": "It hurts to swallow",
  "who": "Man, 35",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "92"
   ],
   [
    "BP",
    "112/70"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "37.4"
   ]
  ],
  "line": "HIV positive, off treatment. For two weeks, every swallow burns behind his breastbone. White patches inside his cheeks that scrape off.",
  "dx": "Oesophageal candidiasis in AIDS (CD4 72)",
  "outcome": "Oral fluconazole, then antiretrovirals restarted.",
  "takeaways": [
   "Painful swallowing with oral thrush in HIV: oesophageal candidiasis.",
   "An AIDS-defining infection, usually with CD4 under 200.",
   "Fluconazole by mouth."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Symptom",
    "list": "dys",
    "q": "What is his swallowing symptom?",
    "ev": "Food goes down, but it hurts.",
    "hints": [
     "Pain on swallowing.",
     "Behind the breastbone.",
     "Food does not stick.",
     "Inflamed lining.",
     "Not difficulty, pain."
    ],
    "key": 0,
    "why": "Pain on swallowing, without food sticking: odynophagia.",
    "contenders": [
     [
      "Odynophagia",
      "Painful swallowing."
     ],
     [
      "Organic oesophageal dysphagia",
      "Food sticks."
     ],
     [
      "Globus",
      "Lump feeling."
     ],
     [
      "Motor oesophageal dysphagia",
      "Liquids stick."
     ]
    ],
    "src": [
     [
      "semio-gi-dysphagia",
      "Dysphagia",
      2
     ]
    ],
    "answer": "Odynophagia"
   },
   {
    "id": "c",
    "label": "CD4",
    "list": "test",
    "q": "Which test tells you how immunosuppressed he is?",
    "ev": "His last result was two years ago.",
    "hints": [
     "A lymphocyte subset.",
     "Normal over 500.",
     "Under 200: AIDS.",
     "Guides prophylaxis.",
     "Here 72/mm³."
    ],
    "key": 4,
    "why": "The CD4 count measures immunosuppression. Oesophageal candidiasis occurs with low CD4 counts.",
    "contenders": [
     [
      "CD4 count",
      "Immune status."
     ],
     [
      "HIV test",
      "Already known positive."
     ],
     [
      "Blood cultures",
      "Bacteria."
     ],
     [
      "Chest X-ray",
      "No."
     ]
    ],
    "src": [
     [
      "infect-hiv",
      "HIV/AIDS infection",
      2
     ]
    ],
    "answer": "CD4 count"
   },
   {
    "id": "e",
    "label": "Look",
    "list": "test",
    "q": "Which test shows the oesophagus?",
    "ev": "You want to see and sample.",
    "hints": [
     "A camera.",
     "White plaques on the oesophagus.",
     "Biopsies or brushings.",
     "Excludes CMV or herpes ulcers.",
     "Through the mouth."
    ],
    "key": 1,
    "why": "Upper endoscopy shows white plaques and allows brushings to confirm Candida and exclude CMV or herpes ulcers.",
    "contenders": [
     [
      "Upper GI endoscopy",
      "Sees plaques."
     ],
     [
      "Barium swallow",
      "Less specific."
     ],
     [
      "Oesophageal manometry",
      "Motor disorders."
     ],
     [
      "24-hour pH-metry",
      "Reflux."
     ]
    ],
    "src": [
     [
      "semio-gi-dysphagia",
      "Dysphagia",
      2
     ],
     [
      "parasito-candidiasis",
      "Candidiasis",
      2
     ]
    ],
    "answer": "Upper GI endoscopy"
   },
   {
    "id": "p",
    "label": "Germ",
    "list": "para",
    "q": "Budding yeasts and pseudohyphae. Which organism?",
    "ev": "From the brushings.",
    "hints": [
     "A yeast.",
     "Part of normal mouth and gut flora.",
     "Pseudohyphae.",
     "White plaques.",
     "Opportunistic."
    ],
    "key": 4,
    "why": "Candida albicans, normal flora that becomes invasive when immunity falls: white plaques with yeasts and pseudohyphae.",
    "contenders": [
     [
      "Candida albicans",
      "Yeast, white plaques."
     ],
     [
      "Cryptococcus neoformans",
      "Capsule, meninges."
     ],
     [
      "Aspergillus fumigatus",
      "Mould, lungs."
     ],
     [
      "Pneumocystis jirovecii",
      "Lungs."
     ]
    ],
    "src": [
     [
      "parasito-candidiasis",
      "Candidiasis",
      2
     ]
    ],
    "answer": "Candida albicans"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "abx",
    "q": "Which treatment?",
    "ev": "By mouth.",
    "hints": [
     "An azole.",
     "Oral.",
     "One to two weeks.",
     "Also consolidation for cryptococcosis.",
     "Then restart antiretrovirals."
    ],
    "key": 0,
    "why": "Oral fluconazole treats oesophageal candidiasis.",
    "contenders": [
     [
      "Fluconazole",
      "Azole, oral."
     ],
     [
      "Amphotericin B + flucytosine",
      "Cryptococcal meningitis induction."
     ],
     [
      "Cotrimoxazole",
      "Pneumocystis, toxo."
     ],
     [
      "Oral metronidazole",
      "Not antifungal."
     ]
    ],
    "src": [
     [
      "parasito-candidiasis",
      "Candidiasis",
      2
     ]
    ],
    "answer": "Fluconazole"
   }
  ],
  "n": 82
 },
 {
  "title": "Blood from the old scar",
  "who": "Man, 58",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "84"
   ],
   [
    "BP",
    "128/78"
   ],
   [
    "RR",
    "16"
   ],
   [
    "SpO₂",
    "97%"
   ],
   [
    "T",
    "36.9"
   ]
  ],
  "line": "Treated for tuberculosis 10 years ago. For a month he has coughed up small amounts of bright blood. No fever, no weight loss. The X-ray shows a round mass inside an old cavity, with a crescent of air above it.",
  "dx": "Aspergilloma in an old tuberculous cavity",
  "outcome": "Surgery removed the cavity after a larger bleed.",
  "takeaways": [
   "An old cavity can be colonised by Aspergillus, forming a fungus ball.",
   "Air crescent around a mobile mass in a cavity.",
   "Haemoptysis is the main risk."
  ],
  "stages": [
   {
    "id": "b",
    "label": "Bleeding",
    "list": "bleed",
    "q": "What kind of bleeding?",
    "ev": "Frothy, bright red, after coughing.",
    "hints": [
     "Coughed up.",
     "Frothy.",
     "Bright red.",
     "From the lungs.",
     "Not vomited."
    ],
    "key": 0,
    "why": "Blood coughed up, frothy and bright: haemoptysis.",
    "contenders": [
     [
      "Haemoptysis",
      "From the airways."
     ],
     [
      "Upper GI bleeding",
      "Vomited."
     ],
     [
      "Swallowed epistaxis",
      "From the nose."
     ],
     [
      "Gum bleeding",
      "Mouth."
     ]
    ],
    "src": [
     [
      "semio-resp-symptoms",
      "Respiratory clinical symptoms",
      2
     ]
    ],
    "answer": "Haemoptysis"
   },
   {
    "id": "s",
    "label": "Syndrome",
    "list": "syn",
    "q": "Over the old scar, what syndrome do you expect?",
    "ev": "He had TB twenty years ago.",
    "hints": [
     "Air inside it.",
     "Hollow breath sound.",
     "From old TB.",
     "Amphoric.",
     "A hole in the lung."
    ],
    "key": 4,
    "why": "An air-filled hole in the lung: the cavity syndrome.",
    "contenders": [
     [
      "Cavity",
      "Old tuberculous cavern."
     ],
     [
      "Pneumothorax",
      "Air in the pleura."
     ],
     [
      "Consolidation",
      "Solid lung."
     ],
     [
      "Pleural effusion",
      "Fluid."
     ]
    ],
    "src": [
     [
      "semio-resp-syndromes",
      "Thoracic syndromes",
      2
     ]
    ],
    "answer": "Cavity"
   },
   {
    "id": "t",
    "label": "Imaging",
    "list": "test",
    "q": "Which test shows the ball best?",
    "ev": "It moves when he turns.",
    "hints": [
     "Cross-sectional.",
     "Shows the mass inside the cavity.",
     "Air crescent.",
     "Moves with position.",
     "Plans surgery."
    ],
    "key": 2,
    "why": "CT shows a round mass inside a cavity with an air crescent, moving with position.",
    "contenders": [
     [
      "Chest CT",
      "Fungus ball."
     ],
     [
      "Bronchoalveolar lavage",
      "Samples, does not show the ball."
     ],
     [
      "Echocardiography",
      "Heart."
     ],
     [
      "Thyroid ultrasound",
      "No."
     ]
    ],
    "src": [
     [
      "parasito-aspergillosis",
      "Aspergillosis",
      2
     ]
    ],
    "answer": "Chest CT",
    "enrich": "Chest CT is beyond the lecture."
   },
   {
    "id": "p",
    "label": "Germ",
    "list": "para",
    "q": "Which organism forms the ball?",
    "ev": "Serology for it is positive.",
    "hints": [
     "A mould.",
     "Branching hyphae.",
     "Spores in the air.",
     "Colonises old cavities.",
     "Fumigatus."
    ],
    "key": 4,
    "why": "Aspergillus fumigatus colonises old cavities and forms an aspergilloma.",
    "contenders": [
     [
      "Aspergillus fumigatus",
      "Mould, fungus ball."
     ],
     [
      "Candida albicans",
      "Yeast, mucosae."
     ],
     [
      "Cryptococcus neoformans",
      "Capsulated yeast."
     ],
     [
      "Echinococcus granulosus",
      "Hydatid cyst, a worm."
     ]
    ],
    "src": [
     [
      "parasito-aspergillosis",
      "Aspergillosis",
      2
     ]
    ],
    "answer": "Aspergillus fumigatus"
   },
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is the diagnosis?",
    "ev": "A colonised cavity.",
    "hints": [
     "Old TB cavity.",
     "Mobile mass.",
     "Air crescent.",
     "Aspergillus serology positive.",
     "Haemoptysis."
    ],
    "key": 1,
    "why": "A fungus ball of Aspergillus in an old cavity: aspergilloma.",
    "contenders": [
     [
      "Aspergilloma",
      "Fungus ball."
     ],
     [
      "Pulmonary tuberculosis",
      "Relapse would give fever and positive smears."
     ],
     [
      "Lung cancer",
      "Solid, not inside a cavity."
     ],
     [
      "Hydatid cyst of the lung",
      "Water lily sign, not air crescent."
     ]
    ],
    "src": [
     [
      "parasito-aspergillosis",
      "Aspergillosis",
      2
     ]
    ],
    "answer": "Aspergilloma"
   }
  ],
  "n": 83
 },
 {
  "title": "Pale after the crash",
  "who": "Man, 29",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "132"
   ],
   [
    "BP",
    "84/52"
   ],
   [
    "RR",
    "28"
   ],
   [
    "SpO₂",
    "97%"
   ],
   [
    "T",
    "36.2"
   ]
  ],
  "line": "Motorbike crash. Hit his left side on the handlebar. Pale, sweating, cold hands, anxious. Tender left upper abdomen. Pain in his left shoulder.",
  "dx": "Haemorrhagic shock from a ruptured spleen",
  "outcome": "Two large lines, blood transfusion, emergency splenectomy. Vaccinated afterwards against encapsulated bacteria.",
  "takeaways": [
   "Fast pulse, low pressure, cold and pale after trauma: haemorrhagic shock until proven otherwise.",
   "Left upper quadrant trauma with left shoulder pain: think spleen.",
   "Without a spleen, vaccinate against pneumococcus, meningococcus and Haemophilus."
  ],
  "stages": [
   {
    "id": "s",
    "label": "Shock",
    "list": "shock",
    "q": "Which shock?",
    "ev": "His neck veins are flat.",
    "hints": [
     "Trauma.",
     "Pale, cold, sweaty.",
     "Fast weak pulse.",
     "Flat neck veins.",
     "Blood lost inside."
    ],
    "key": 4,
    "why": "Hypotension, tachycardia, cold pale skin and flat neck veins after trauma: haemorrhagic shock.",
    "contenders": [
     [
      "Haemorrhagic shock",
      "Blood loss."
     ],
     [
      "Obstructive shock",
      "Distended veins."
     ],
     [
      "Distributive shock",
      "Warm and vasodilated."
     ],
     [
      "Septic shock",
      "Infection."
     ]
    ],
    "src": [
     [
      "fa-cardiovascular",
      "Cardiovascular function: shock",
      2
     ],
     [
      "fa-bleeding",
      "Bleeding",
      2
     ]
    ],
    "answer": "Haemorrhagic shock"
   },
   {
    "id": "a",
    "label": "First",
    "list": "act",
    "q": "What do you do first?",
    "ev": "He is talking but pale.",
    "hints": [
     "Two wide cannulas.",
     "Blood for crossmatch.",
     "Warm fluids or blood.",
     "Call the surgeon.",
     "Then imaging."
    ],
    "key": 0,
    "why": "Resuscitate first: two large-bore IV lines, bloods for crossmatch, then blood products.",
    "contenders": [
     [
      "Two large IV lines and fluids",
      "Resuscitate first."
     ],
     [
      "Abdominal CT first",
      "Not while he is unstable."
     ],
     [
      "Wait for the haemoglobin result",
      "Hb falls late."
     ],
     [
      "Urgent endoscopy before resuscitation",
      "No."
     ]
    ],
    "src": [
     [
      "fa-bleeding",
      "Bleeding",
      2
     ],
     [
      "fa-cardiovascular",
      "Cardiovascular function: shock",
      2
     ]
    ],
    "answer": "Two large IV lines and fluids"
   },
   {
    "id": "t",
    "label": "Bedside",
    "list": "test",
    "q": "Which bedside test looks for blood in the abdomen?",
    "ev": "He is too unstable for the scanner.",
    "hints": [
     "At the bedside.",
     "No radiation.",
     "Looks for free fluid.",
     "Around the spleen and liver.",
     "Minutes."
    ],
    "key": 1,
    "why": "A focused bedside ultrasound shows free fluid around the spleen and in the pelvis.",
    "contenders": [
     [
      "Abdominal ultrasound",
      "Bedside free fluid."
     ],
     [
      "Abdominal CT",
      "Only if stable."
     ],
     [
      "Colonoscopy",
      "No."
     ],
     [
      "Diagnostic paracentesis",
      "Rarely used now."
     ]
    ],
    "src": [
     [
      "fa-bleeding",
      "Bleeding",
      2
     ]
    ],
    "answer": "Abdominal ultrasound"
   },
   {
    "id": "l",
    "label": "Organ",
    "list": "dx",
    "q": "After transfusion he is stable enough for CT: a torn organ under the left ribs, fractured 10th rib. Which injury?",
    "ev": "The left shoulder pain came from the diaphragm.",
    "hints": [
     "Left upper quadrant.",
     "Lower left rib fracture.",
     "Left shoulder pain: blood irritating the diaphragm, phrenic nerve.",
     "Big blood supply.",
     "Commonest organ injured in blunt abdominal trauma."
    ],
    "key": 2,
    "why": "Left lower rib fracture, left upper quadrant blood and left shoulder pain (Kehr sign, via the phrenic nerve): a ruptured spleen.",
    "contenders": [
     [
      "Splenic rupture",
      "Kehr sign, left ribs."
     ],
     [
      "Rib fracture",
      "Present, but not the cause of shock."
     ],
     [
      "Pneumothorax",
      "Would show on the chest, hyperresonant."
     ],
     [
      "Acute pancreatitis",
      "Can follow a handlebar blow, but central pain and high lipase, not Kehr sign with left rib fractures."
     ]
    ],
    "src": [
     [
      "anat2-spleen",
      "The spleen",
      1
     ]
    ],
    "answer": "Splenic rupture",
    "enrich": "Splenic rupture is beyond the anatomy lecture."
   },
   {
    "id": "v",
    "label": "After",
    "list": "germ",
    "q": "After splenectomy, which germ is he most at risk from?",
    "ev": "He gets vaccines.",
    "hints": [
     "Encapsulated.",
     "Gram-positive diplococcus.",
     "Pneumonia and meningitis.",
     "Overwhelming sepsis.",
     "Vaccines exist."
    ],
    "key": 1,
    "why": "Without a spleen, encapsulated bacteria (pneumococcus first, also meningococcus and Hib) can cause overwhelming sepsis.",
    "contenders": [
     [
      "Streptococcus pneumoniae",
      "Encapsulated, commonest."
     ],
     [
      "Mycobacterium tuberculosis",
      "Not a splenectomy risk."
     ],
     [
      "Escherichia coli",
      "Not the classic risk."
     ],
     [
      "Rickettsia conorii",
      "Tick."
     ]
    ],
    "src": [
     [
      "bacterio1-pneumoniae",
      "Streptococcus pneumoniae",
      1
     ],
     [
      "anat2-spleen",
      "The spleen",
      1
     ]
    ],
    "answer": "Streptococcus pneumoniae"
   }
  ],
  "n": 84
 },
 {
  "title": "Weak and slow on new tablets",
  "who": "Man, 76",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "44"
   ],
   [
    "BP",
    "108/64"
   ],
   [
    "RR",
    "18"
   ],
   [
    "SpO₂",
    "97%"
   ],
   [
    "T",
    "36.6"
   ]
  ],
  "line": "Heart failure. Spironolactone was added to his ramipril two weeks ago, then he had a week of diarrhoea. Now weak, nauseated, pulse slow.",
  "dx": "Severe hyperkalaemia from spironolactone and an ACE inhibitor, with acute kidney injury",
  "outcome": "IV calcium, insulin with glucose, both drugs stopped, fluids. Potassium normal in two days.",
  "takeaways": [
   "Two potassium-sparing drugs plus dehydration: hyperkalaemia.",
   "Protect the heart first with IV calcium, then shift potassium into cells with insulin and glucose.",
   "Find and stop the cause."
  ],
  "stages": [
   {
    "id": "k",
    "label": "Lab",
    "list": "dx",
    "q": "Potassium 7.4 mmol/L. Diagnosis?",
    "ev": "The ECG shows tall peaked T waves.",
    "hints": [
     "Potassium very high.",
     "Peaked T waves.",
     "Slow pulse.",
     "Weakness.",
     "Two drugs that keep potassium."
    ],
    "key": 1,
    "why": "Potassium 7.4 with ECG changes: severe hyperkalaemia, an emergency.",
    "contenders": [
     [
      "Hyperkalaemia",
      "High K, peaked T."
     ],
     [
      "Hypokalaemia",
      "The opposite, U waves."
     ],
     [
      "Acute coronary syndrome",
      "ST changes, chest pain."
     ],
     [
      "Hypoglycaemia",
      "Sweating, confusion."
     ]
    ],
    "src": [
     [
      "biochem-water",
      "Hydro-electrolytic balance",
      2
     ],
     [
      "fa-renal",
      "Renal function: acute kidney injury",
      2
     ]
    ],
    "answer": "Hyperkalaemia"
   },
   {
    "id": "c",
    "label": "First drug",
    "list": "edrug",
    "q": "What do you give first?",
    "ev": "The T waves are tall and the QRS is widening.",
    "hints": [
     "Stabilises the heart membrane.",
     "Does not lower potassium.",
     "Works in minutes.",
     "IV, slowly.",
     "Repeat if ECG stays abnormal."
    ],
    "key": 0,
    "why": "IV calcium stabilises the cardiac membrane within minutes. It does not lower potassium.",
    "contenders": [
     [
      "IV calcium gluconate",
      "Protects the heart."
     ],
     [
      "IV insulin",
      "Next, with glucose, to shift K."
     ],
     [
      "Saline bolus",
      "Helps the kidneys, not the heart now."
     ],
     [
      "Atropine",
      "Does not fix the cause."
     ]
    ],
    "src": [
     [
      "fa-renal",
      "Renal function: acute kidney injury",
      2
     ],
     [
      "biochem-water",
      "Hydro-electrolytic balance",
      2
     ]
    ],
    "answer": "IV calcium gluconate",
    "enrich": "IV calcium for hyperkalaemia is beyond the slides."
   },
   {
    "id": "i",
    "label": "Shift",
    "list": "edrug",
    "q": "Which drug moves potassium into cells?",
    "ev": "Given with glucose.",
    "hints": [
     "A hormone.",
     "Stimulates the Na/K pump.",
     "With glucose to avoid hypoglycaemia.",
     "Works in 15 to 30 minutes.",
     "IV."
    ],
    "key": 1,
    "why": "Insulin drives potassium into cells by stimulating the Na⁺/K⁺-ATPase. Glucose is given with it.",
    "contenders": [
     [
      "IV insulin",
      "Shifts K into cells."
     ],
     [
      "IV glucose",
      "Given with insulin, not alone."
     ],
     [
      "Fludrocortisone",
      "Long term in Addison."
     ],
     [
      "Desmopressin",
      "ADH."
     ]
    ],
    "src": [
     [
      "biochem-insulin",
      "Insulin",
      2
     ],
     [
      "biochem-water",
      "Hydro-electrolytic balance",
      2
     ]
    ],
    "answer": "IV insulin"
   },
   {
    "id": "a",
    "label": "Kidneys",
    "list": "dx",
    "q": "Creatinine has doubled since last month. What else is wrong?",
    "ev": "A week of diarrhoea, low urine.",
    "hints": [
     "Creatinine doubled in a month.",
     "Low urine output.",
     "Dehydrated.",
     "On an ACE inhibitor.",
     "Kidneys cannot excrete potassium."
    ],
    "key": 4,
    "why": "A rapid creatinine rise with oliguria after dehydration on an ACE inhibitor: acute kidney injury, which also stops potassium excretion.",
    "contenders": [
     [
      "Acute kidney injury",
      "Prerenal, dehydration."
     ],
     [
      "Chronic kidney disease",
      "Slow, months."
     ],
     [
      "Nephrotic syndrome",
      "Protein loss."
     ],
     [
      "Renal colic",
      "Pain."
     ]
    ],
    "src": [
     [
      "fa-renal",
      "Renal function: acute kidney injury",
      2
     ],
     [
      "physio-renal-gfr-reg",
      "Renal physiology 4: regulation of GFR",
      2
     ]
    ],
    "answer": "Acute kidney injury"
   },
   {
    "id": "d",
    "label": "Cause",
    "list": "ctx",
    "q": "Which of his drugs keeps potassium by blocking aldosterone?",
    "ev": "His doctor added it recently.",
    "hints": [
     "A diuretic.",
     "Blocks the mineralocorticoid receptor.",
     "In the collecting duct.",
     "Keeps potassium.",
     "Gynaecomastia."
    ],
    "key": 1,
    "why": "Spironolactone blocks aldosterone in the collecting duct, so potassium is kept. With an ACE inhibitor the risk of hyperkalaemia rises.",
    "contenders": [
     [
      "Spironolactone",
      "Aldosterone blocker."
     ],
     [
      "IV furosemide",
      "Loses potassium."
     ],
     [
      "Digoxin",
      "Not the cause."
     ],
     [
      "Statin",
      "No effect on potassium."
     ]
    ],
    "src": [
     [
      "physio-renal-reabs",
      "Renal physiology 5: tubular reabsorption",
      2
     ],
     [
      "semio-endo-adrenal",
      "Adrenal semiology",
      2
     ]
    ],
    "answer": "Spironolactone"
   }
  ],
  "n": 85
 },
 {
  "title": "The autopsy",
  "who": "Man, 61",
  "tag": "Ward",
  "vit": [
   [
    "HR",
    "0"
   ],
   [
    "BP",
    "0/0"
   ],
   [
    "RR",
    "0"
   ],
   [
    "SpO₂",
    "-"
   ],
   [
    "T",
    "-"
   ]
  ],
  "line": "Died on day 3 after a large anterior heart attack. The family agreed to an autopsy to understand what happened.",
  "dx": "Anterior myocardial infarction on day 3, with coagulative necrosis",
  "outcome": "The report found a 3-day infarct with a rupture of the wall.",
  "takeaways": [
   "Infarcts of the heart, kidney and spleen give coagulative necrosis. The brain liquefies.",
   "Neutrophils fill a 1 to 3 day infarct.",
   "Caseous necrosis typically means tuberculosis. Fat necrosis is typical of pancreatitis."
  ],
  "stages": [
   {
    "id": "n",
    "label": "Heart",
    "list": "necro",
    "q": "The infarcted muscle keeps its outline, but cells have no nuclei. Which necrosis?",
    "ev": "Under the microscope, ghost cells.",
    "hints": [
     "Architecture preserved.",
     "Ghost cells without nuclei.",
     "Proteins denatured, enzymes blocked.",
     "Typical of infarcts.",
     "In solid organs."
    ],
    "key": 1,
    "why": "Preserved outlines with ghost cells: coagulative necrosis, typical of infarcts in solid organs except the brain.",
    "contenders": [
     [
      "Coagulative necrosis",
      "Infarcts, ghost cells."
     ],
     [
      "Liquefactive necrosis",
      "Brain, abscess."
     ],
     [
      "Caseous necrosis",
      "Tuberculosis."
     ],
     [
      "Apoptosis",
      "Single cells, no inflammation."
     ]
    ],
    "src": [
     [
      "pathanat-cell-death",
      "Cell death: necrosis and apoptosis",
      2
     ]
    ],
    "answer": "Coagulative necrosis"
   },
   {
    "id": "i",
    "label": "The wall",
    "list": "adapt",
    "q": "Away from the infarct, his left ventricle wall is 17 mm thick from years of hypertension. The muscle cells are larger, not more numerous. What change?",
    "ev": "Cardiac muscle cells barely divide.",
    "hints": [
     "Bigger cells.",
     "Not more cells.",
     "Heart muscle cannot divide much.",
     "Increased workload.",
     "Adaptive at first."
    ],
    "key": 0,
    "why": "Larger cells, not more of them, in response to pressure overload: hypertrophy. Cardiac muscle cells cannot divide much, so the heart grows by hypertrophy.",
    "contenders": [
     [
      "Hypertrophy",
      "Bigger cells."
     ],
     [
      "Hyperplasia",
      "More cells."
     ],
     [
      "Metaplasia",
      "Cell type change."
     ],
     [
      "Atrophy",
      "Smaller cells."
     ]
    ],
    "src": [
     [
      "pathanat-adaptation",
      "Cellular adaptation",
      2
     ],
     [
      "semio-cv-lhf",
      "Left heart failure",
      2
     ]
    ],
    "answer": "Hypertrophy"
   },
   {
    "id": "b",
    "label": "Brain",
    "list": "necro",
    "q": "He also had an old stroke. What does a brain infarct become?",
    "ev": "A cyst is seen in the left hemisphere.",
    "hints": [
     "The brain has little connective tissue.",
     "Lots of lipids.",
     "Enzymes digest the tissue.",
     "Leaves a cyst.",
     "Like an abscess."
    ],
    "key": 0,
    "why": "Brain infarcts liquefy: the brain has little supporting stroma and many enzymes, leaving a cyst.",
    "contenders": [
     [
      "Liquefactive necrosis",
      "Brain infarcts."
     ],
     [
      "Coagulative necrosis",
      "Other solid organs."
     ],
     [
      "Fat necrosis",
      "Pancreas, breast."
     ],
     [
      "Gangrenous necrosis",
      "Limbs."
     ]
    ],
    "src": [
     [
      "pathanat-cell-death",
      "Cell death: necrosis and apoptosis",
      2
     ]
    ],
    "answer": "Liquefactive necrosis"
   },
   {
    "id": "l",
    "label": "Lungs",
    "list": "necro",
    "q": "An old upper lobe lesion has a cheesy white centre with granulomas. Which necrosis?",
    "ev": "He had tuberculosis as a child.",
    "hints": [
     "White and cheesy.",
     "Surrounded by granulomas.",
     "Giant cells.",
     "Classic of tuberculosis.",
     "Mix of coagulative and liquefactive."
    ],
    "key": 3,
    "why": "Cheesy necrosis surrounded by granulomas: caseous necrosis, typical of tuberculosis.",
    "contenders": [
     [
      "Caseous necrosis",
      "Tuberculosis."
     ],
     [
      "Coagulative necrosis",
      "Infarct."
     ],
     [
      "Fibrinoid necrosis",
      "Vessel walls."
     ],
     [
      "Fat necrosis",
      "Pancreas."
     ]
    ],
    "src": [
     [
      "pathanat-cell-death",
      "Cell death: necrosis and apoptosis",
      2
     ]
    ],
    "answer": "Caseous necrosis"
   },
   {
    "id": "r",
    "label": "Death",
    "list": "dx",
    "q": "Blood fills the pericardium from a tear in the dead wall. What killed him?",
    "ev": "Day 3 to 7 is the riskiest window.",
    "hints": [
     "Blood around the heart.",
     "From a wall rupture.",
     "Days 3 to 7, when the wall is softest.",
     "Compresses filling.",
     "Beck triad in life."
    ],
    "key": 2,
    "why": "Free wall rupture in the softening infarct (days 3 to 7) fills the pericardium: cardiac tamponade.",
    "contenders": [
     [
      "Cardiac tamponade",
      "Blood in the pericardium."
     ],
     [
      "Acute pericarditis",
      "Inflammation, not a bleed."
     ],
     [
      "Pulmonary embolism",
      "Lungs."
     ],
     [
      "Aortic dissection",
      "Different tear."
     ]
    ],
    "src": [
     [
      "pathanat-cell-death",
      "Cell death: necrosis and apoptosis",
      2
     ],
     [
      "semio-cv-angina",
      "Angina pectoris",
      2
     ]
    ],
    "answer": "Cardiac tamponade",
    "enrich": "Free wall rupture is beyond the slides."
   }
  ],
  "n": 86
 },
 {
  "title": "An abnormal smear",
  "who": "Woman, 34",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "76"
   ],
   [
    "BP",
    "118/72"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "Routine screening. Never vaccinated. Several partners in the past. Her smear shows abnormal cells.",
  "dx": "High-grade cervical dysplasia from HPV 16, treated before it became cancer",
  "outcome": "A small cone of the cervix was removed with clear margins. Follow-up smears normal.",
  "takeaways": [
   "Persistent high-risk HPV (16, 18) causes cervical dysplasia, then cancer.",
   "Dysplasia is reversible. Carcinoma in situ has not crossed the basement membrane.",
   "Screening and vaccination prevent most cervical cancers."
  ],
  "stages": [
   {
    "id": "t",
    "label": "Screening",
    "list": "test",
    "q": "Which test found the problem?",
    "ev": "Cells brushed from the cervix.",
    "hints": [
     "A brush on the cervix.",
     "Cells on a slide.",
     "Looks for abnormal nuclei.",
     "Every few years.",
     "Papanicolaou."
    ],
    "key": 4,
    "why": "The Pap smear screens for abnormal cervical cells.",
    "contenders": [
     [
      "Pap smear",
      "Cervical cytology."
     ],
     [
      "Colonoscopy",
      "Colon."
     ],
     [
      "Blood count",
      "No."
     ],
     [
      "Abdominal ultrasound",
      "No."
     ]
    ],
    "src": [
     [
      "pathanat-carcinogenesis",
      "Carcinogenesis and the hallmarks of cancer",
      2
     ],
     [
      "pathanat-techniques",
      "Techniques in pathology",
      2
     ]
    ],
    "answer": "Pap smear"
   },
   {
    "id": "v",
    "label": "Virus",
    "list": "virus",
    "q": "Which virus causes it?",
    "ev": "High-risk type 16.",
    "hints": [
     "A small DNA virus.",
     "No envelope.",
     "Sexually transmitted.",
     "High-risk types 16 and 18.",
     "Vaccine available."
    ],
    "key": 3,
    "why": "High-risk human papillomavirus types, especially 16 and 18, cause cervical dysplasia and cancer.",
    "contenders": [
     [
      "Human papillomavirus",
      "HPV 16, 18."
     ],
     [
      "Herpes simplex virus",
      "Ulcers, not cancer."
     ],
     [
      "HIV",
      "Raises the risk but is not the cause."
     ],
     [
      "Epstein-Barr virus",
      "Lymphomas, nasopharynx."
     ]
    ],
    "src": [
     [
      "viro1-hpv",
      "Human papillomavirus (HPV)",
      1
     ]
    ],
    "answer": "Human papillomavirus"
   },
   {
    "id": "m",
    "label": "Biopsy",
    "list": "adapt",
    "q": "The biopsy shows atypical cells with large nuclei in the lower two thirds of the epithelium. The basement membrane is intact. What change?",
    "ev": "Not yet invasive.",
    "hints": [
     "Disordered growth.",
     "Atypical nuclei.",
     "Not the full thickness yet.",
     "Basement membrane intact.",
     "Can still regress."
    ],
    "key": 1,
    "why": "Atypical, disordered cells in part of the epithelium with an intact basement membrane: dysplasia, a precancerous change that can regress.",
    "contenders": [
     [
      "Dysplasia",
      "Atypical, intact basement membrane."
     ],
     [
      "Metaplasia",
      "One normal cell type replaced by another."
     ],
     [
      "Hyperplasia",
      "More normal cells."
     ],
     [
      "Invasive carcinoma",
      "Through the basement membrane."
     ]
    ],
    "src": [
     [
      "pathanat-adaptation",
      "Cellular adaptation",
      2
     ],
     [
      "pathanat-carcinogenesis",
      "Carcinogenesis and the hallmarks of cancer",
      2
     ]
    ],
    "answer": "Dysplasia"
   },
   {
    "id": "d",
    "label": "Danger",
    "list": "dx",
    "q": "If untreated, what can high-grade dysplasia become?",
    "ev": "The basement membrane is still intact.",
    "hints": [
     "Atypical cells through the whole epithelium.",
     "Basement membrane intact: in situ.",
     "Then invasion.",
     "Then spread to nodes.",
     "Squamous."
    ],
    "key": 2,
    "why": "High-grade dysplasia (carcinoma in situ) can progress to invasive squamous cell carcinoma once the basement membrane is breached.",
    "contenders": [
     [
      "Cervical cancer",
      "Invasion after dysplasia."
     ],
     [
      "Pelvic inflammatory disease",
      "Infection."
     ],
     [
      "Ectopic pregnancy",
      "No."
     ],
     [
      "Ovarian torsion",
      "No."
     ]
    ],
    "src": [
     [
      "pathanat-carcinogenesis",
      "Carcinogenesis and the hallmarks of cancer",
      2
     ],
     [
      "pathanat-adaptation",
      "Cellular adaptation",
      2
     ]
    ],
    "answer": "Cervical cancer"
   },
   {
    "id": "i",
    "label": "Antibody",
    "list": "ig",
    "q": "Her daughter will get the HPV vaccine. Which antibody in the cervical mucus protects best?",
    "ev": "The vaccine raises serum antibodies that reach the cervix.",
    "hints": [
     "Made after vaccination.",
     "Most abundant in serum.",
     "Transudes into cervical mucus.",
     "Crosses the placenta.",
     "Long-lived."
    ],
    "key": 4,
    "why": "HPV vaccines raise high serum IgG, which transudes into the cervical mucus and neutralises the virus.",
    "contenders": [
     [
      "IgG",
      "Serum, transudes."
     ],
     [
      "IgE",
      "Allergy."
     ],
     [
      "IgD",
      "B-cell receptor."
     ],
     [
      "IgM",
      "Early, short-lived."
     ]
    ],
    "src": [
     [
      "viro1-hpv",
      "Human papillomavirus (HPV)",
      1
     ],
     [
      "immuno1-immunoglobulins",
      "Immunoglobulins and antibody functions",
      1
     ]
    ],
    "answer": "IgG",
    "enrich": "How vaccine antibodies reach the cervix is beyond the course."
   }
  ],
  "n": 87
 },
 {
  "title": "Black stools on a new tablet",
  "who": "Woman, 72",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "104"
   ],
   [
    "BP",
    "108/66"
   ],
   [
    "RR",
    "18"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.8"
   ]
  ],
  "line": "On warfarin for atrial fibrillation, stable for years. Five days ago she started fluconazole for a vaginal yeast infection. Since yesterday, black stools and large bruises.",
  "dx": "Warfarin overdose from a fluconazole interaction (CYP2C9 inhibition), with upper GI bleeding",
  "outcome": "Warfarin stopped, vitamin K and prothrombin complex given, endoscopy found a small bleeding erosion. Restarted at the usual dose with INR checks once the fluconazole course ended.",
  "takeaways": [
   "A new drug added to warfarin: check the INR.",
   "Fluconazole inhibits CYP2C9, which clears S-warfarin, so its effect rises.",
   "Vitamin K reverses warfarin over hours."
  ],
  "stages": [
   {
    "id": "b",
    "label": "Bleeding",
    "list": "bleed",
    "q": "Black, tarry stools. What kind of bleeding?",
    "ev": "No blood vomited.",
    "hints": [
     "Black, sticky stools.",
     "Digested blood.",
     "From above the ligament of Treitz.",
     "On an anticoagulant.",
     "Melaena."
    ],
    "key": 4,
    "why": "Melaena is digested blood from the upper GI tract.",
    "contenders": [
     [
      "Upper GI bleeding",
      "Melaena."
     ],
     [
      "Lower GI bleeding",
      "Red blood."
     ],
     [
      "Haemoptysis",
      "Coughed up."
     ],
     [
      "Swallowed epistaxis",
      "From the nose."
     ]
    ],
    "src": [
     [
      "semio-gi-bleeding",
      "Gastrointestinal bleeding",
      2
     ]
    ],
    "answer": "Upper GI bleeding"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test checks the warfarin effect?",
    "ev": "Her usual result is 2.5.",
    "hints": [
     "A clotting time.",
     "Standardised between labs.",
     "Target 2 to 3 in atrial fibrillation.",
     "Measures factors II, VII and X.",
     "Here 9.2."
    ],
    "key": 2,
    "why": "The INR monitors warfarin. A target of 2 to 3 in atrial fibrillation. Hers is 9.2.",
    "contenders": [
     [
      "INR",
      "Warfarin effect."
     ],
     [
      "Blood count",
      "Shows the anaemia, not the cause."
     ],
     [
      "Troponin",
      "Heart."
     ],
     [
      "Liver tests",
      "Not the warfarin effect."
     ]
    ],
    "src": [
     [
      "hemato1-coagulation",
      "Coagulation (secondary haemostasis)",
      1
     ],
     [
      "pharma-biotransformation",
      "Biotransformation (drug metabolism)",
      2
     ]
    ],
    "answer": "INR"
   },
   {
    "id": "m",
    "label": "Mechanism",
    "list": "target",
    "q": "Why did fluconazole raise her INR?",
    "ev": "The pharmacist explains.",
    "hints": [
     "Liver enzyme family.",
     "The 2C9 isoform clears S-warfarin.",
     "Fluconazole inhibits it.",
     "Less warfarin is cleared.",
     "Warfarin builds up."
    ],
    "key": 1,
    "why": "Fluconazole inhibits CYP2C9, the P450 enzyme that clears S-warfarin, so warfarin accumulates and the INR rises.",
    "contenders": [
     [
      "Cytochrome P450",
      "CYP2C9 inhibited."
     ],
     [
      "Acetylcholinesterase",
      "Organophosphates."
     ],
     [
      "Voltage-gated sodium channel",
      "Local anaesthetics."
     ],
     [
      "Muscarinic receptor",
      "Atropine."
     ]
    ],
    "src": [
     [
      "pharma-biotransformation",
      "Biotransformation (drug metabolism)",
      2
     ],
     [
      "pharma-interactions",
      "Drug interactions",
      2
     ]
    ],
    "answer": "Cytochrome P450"
   },
   {
    "id": "v",
    "label": "Reverse",
    "list": "edrug",
    "q": "Which drug reverses warfarin?",
    "ev": "Given IV for a significant bleed.",
    "hints": [
     "A vitamin.",
     "Needed to make factors II, VII, IX and X.",
     "Works over hours.",
     "Faster with prothrombin complex.",
     "K1."
    ],
    "key": 1,
    "why": "Warfarin blocks vitamin K recycling. Vitamin K restores the synthesis of factors II, VII, IX and X. Prothrombin complex works faster in a major bleed.",
    "contenders": [
     [
      "Vitamin K",
      "Reverses warfarin."
     ],
     [
      "N-acetylcysteine",
      "Paracetamol."
     ],
     [
      "Naloxone",
      "Opioids."
     ],
     [
      "Methylene blue",
      "Methaemoglobinaemia."
     ]
    ],
    "src": [
     [
      "toxico-systemic",
      "Systemic toxicology",
      2
     ],
     [
      "hemato1-coagulation",
      "Coagulation (secondary haemostasis)",
      1
     ]
    ],
    "answer": "Vitamin K"
   },
   {
    "id": "d",
    "label": "Which drug",
    "list": "ctx",
    "q": "Which of her regular drugs caused the bleeding?",
    "ev": "She also takes a statin and ramipril.",
    "hints": [
     "Prevents clots in AF.",
     "Narrow therapeutic window.",
     "Many interactions.",
     "Monitored by INR.",
     "Warfarin."
    ],
    "key": 3,
    "why": "Her oral anticoagulant, warfarin, has a narrow therapeutic window and many interactions.",
    "contenders": [
     [
      "Oral anticoagulant",
      "Warfarin."
     ],
     [
      "Statin",
      "Not anticoagulant."
     ],
     [
      "ACE inhibitor",
      "Not anticoagulant."
     ],
     [
      "Digoxin",
      "Not anticoagulant."
     ]
    ],
    "src": [
     [
      "pharma-interactions",
      "Drug interactions",
      2
     ]
    ],
    "answer": "Oral anticoagulant"
   }
  ],
  "n": 88
 },
 {
  "title": "A tight belt and tired",
  "who": "Man, 49",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "80"
   ],
   [
    "BP",
    "148/94"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "Office worker, waist 112 cm. Tired, thirsty lately. His triglycerides are high and HDL low. Ultrasound for a health check showed a bright liver.",
  "dx": "Metabolic syndrome with type 2 diabetes and fatty liver",
  "outcome": "Diet, activity and metformin. A statin for his risk. He lost 8 kg in a year and his HbA1c came down.",
  "takeaways": [
   "Central obesity, high blood pressure, high triglycerides, low HDL and high glucose cluster as the metabolic syndrome.",
   "HbA1c of 6.5% or more diagnoses diabetes.",
   "Fatty liver is the liver part of the same problem."
  ],
  "stages": [
   {
    "id": "s",
    "label": "Cluster",
    "list": "dx",
    "q": "Large waist, BP 148/94, high triglycerides, low HDL. What cluster is this?",
    "ev": "His fasting glucose is 1.18 g/L.",
    "hints": [
     "Central obesity.",
     "High blood pressure.",
     "High triglycerides.",
     "Low HDL.",
     "Raised glucose."
    ],
    "key": 4,
    "why": "Central obesity with high blood pressure, high triglycerides, low HDL and raised glucose: the metabolic syndrome, driven by insulin resistance.",
    "contenders": [
     [
      "Metabolic syndrome",
      "The cluster."
     ],
     [
      "Cushing's syndrome",
      "Striae, thin skin, cortisol excess."
     ],
     [
      "Conn's syndrome",
      "Low potassium, high BP only."
     ],
     [
      "Acromegaly",
      "Large hands and jaw."
     ]
    ],
    "src": [
     [
      "semio-endo-diabetes",
      "Diabetes semiology",
      2
     ],
     [
      "semio-cv-revision",
      "Cardiovascular revision",
      2
     ]
    ],
    "answer": "Metabolic syndrome"
   },
   {
    "id": "a",
    "label": "Test",
    "list": "test",
    "q": "Which test diagnoses diabetes without fasting?",
    "ev": "He is thirsty.",
    "hints": [
     "Reflects the last 2 to 3 months.",
     "No fasting needed.",
     "Glycated haemoglobin.",
     "6.5% or more: diabetes.",
     "Here 7.4%."
    ],
    "key": 3,
    "why": "An HbA1c of 6.5% or more diagnoses diabetes. It reflects the average glucose over 2 to 3 months.",
    "contenders": [
     [
      "HbA1c",
      "Diagnoses diabetes."
     ],
     [
      "Urine dipstick for ketones",
      "Ketosis."
     ],
     [
      "Cortisol and ACTH",
      "Cushing."
     ],
     [
      "TSH and FT4",
      "Thyroid."
     ]
    ],
    "src": [
     [
      "semio-endo-diabetes",
      "Diabetes semiology",
      2
     ]
    ],
    "answer": "HbA1c"
   },
   {
    "id": "d",
    "label": "Diabetes",
    "list": "dx",
    "q": "HbA1c 7.4%. Which diabetes?",
    "ev": "He is 49, obese, no ketones.",
    "hints": [
     "Adult.",
     "Obese.",
     "Insulin resistance.",
     "No ketosis.",
     "Slow onset."
    ],
    "key": 2,
    "why": "Adult-onset diabetes with obesity and insulin resistance, without ketosis: type 2 diabetes.",
    "contenders": [
     [
      "Type 2 diabetes",
      "Insulin resistance."
     ],
     [
      "Type 1 diabetes",
      "Young, thin, ketosis."
     ],
     [
      "Secondary diabetes",
      "From a hormone excess or steroids."
     ],
     [
      "Diabetes insipidus",
      "Water, not sugar."
     ]
    ],
    "src": [
     [
      "semio-endo-diabetes",
      "Diabetes semiology",
      2
     ]
    ],
    "answer": "Type 2 diabetes"
   },
   {
    "id": "l",
    "label": "Liver",
    "list": "dx",
    "q": "ALT mildly raised, bright liver on ultrasound, no alcohol. What is it?",
    "ev": "Viral serology is negative.",
    "hints": [
     "Bright liver on ultrasound.",
     "Mild ALT rise.",
     "No alcohol.",
     "Insulin resistance.",
     "Fat in the hepatocytes."
    ],
    "key": 3,
    "why": "A bright liver with a mild ALT rise in a non-drinker with insulin resistance: metabolic fatty liver (steatosis).",
    "contenders": [
     [
      "Hepatic steatosis",
      "Fatty liver."
     ],
     [
      "Cirrhosis",
      "Scarred, nodular, late."
     ],
     [
      "Viral hepatitis",
      "Serology negative."
     ],
     [
      "Alcoholic hepatitis",
      "No alcohol."
     ]
    ],
    "src": [
     [
      "semio-gi-hepatomegaly",
      "Hepatomegaly",
      2
     ],
     [
      "biochem-hepatic",
      "Hepatic biochemical exploration",
      2
     ]
    ],
    "answer": "Hepatic steatosis"
   },
   {
    "id": "r",
    "label": "Risk",
    "list": "ctx",
    "q": "Which drug lowers his cardiovascular risk from cholesterol?",
    "ev": "His LDL is 1.7 g/L.",
    "hints": [
     "Lowers LDL.",
     "Inhibits a liver enzyme.",
     "HMG-CoA reductase.",
     "Lowers cardiovascular events.",
     "Atorvastatin."
    ],
    "key": 2,
    "why": "A statin inhibits HMG-CoA reductase and lowers LDL and cardiovascular risk.",
    "contenders": [
     [
      "Statin",
      "Lowers LDL."
     ],
     [
      "Digoxin",
      "Heart rate."
     ],
     [
      "Oral anticoagulant",
      "Clots."
     ],
     [
      "Amiodarone",
      "Rhythm."
     ]
    ],
    "src": [
     [
      "semio-endo-lipids",
      "Dyslipidaemia and hyperuricaemia semiology",
      2
     ],
     [
      "biochem-lipids",
      "Exploration of a lipid anomaly",
      2
     ]
    ],
    "answer": "Statin"
   }
  ],
  "n": 89
 },
 {
  "title": "The fever came back",
  "who": "Man, 31",
  "tag": "Emergency",
  "vit": [
   [
    "HR",
    "104"
   ],
   [
    "BP",
    "118/72"
   ],
   [
    "RR",
    "18"
   ],
   [
    "SpO₂",
    "98%"
   ],
   [
    "T",
    "39.6"
   ]
  ],
  "line": "Engineer back from a year in India eight months ago. Had malaria there, treated with tablets for three days. Now fevers every other day again, with shaking chills.",
  "dx": "Relapse of Plasmodium vivax malaria from liver hypnozoites",
  "outcome": "Chloroquine, then primaquine after a normal G6PD test. No further relapses.",
  "takeaways": [
   "Malaria months after return: think P. vivax or ovale relapsing from the liver.",
   "Hypnozoites survive blood-stage treatment.",
   "Primaquine kills them, but check G6PD first."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Suspect",
    "list": "dx",
    "q": "What do you suspect?",
    "ev": "Fever every 48 hours.",
    "hints": [
     "Returned from an endemic area.",
     "Had malaria before.",
     "Fever cycles every other day.",
     "Shaking chills.",
     "Months after the first attack."
    ],
    "key": 2,
    "why": "Cyclical fever with chills in a traveller who had malaria: malaria again until proven otherwise.",
    "contenders": [
     [
      "Malaria",
      "Fever, travel."
     ],
     [
      "Typhoid fever",
      "Steady fever, gut."
     ],
     [
      "Visceral leishmaniasis",
      "Huge spleen, weeks."
     ],
     [
      "Influenza",
      "No cycles."
     ]
    ],
    "src": [
     [
      "parasito-malaria",
      "Malaria",
      2
     ]
    ],
    "answer": "Malaria"
   },
   {
    "id": "t",
    "label": "Test",
    "list": "test",
    "q": "Which test confirms it?",
    "ev": "Done at once, any time of day.",
    "hints": [
     "A drop of blood.",
     "Stained.",
     "Concentrates the parasites.",
     "Repeated if negative.",
     "Thick."
    ],
    "key": 4,
    "why": "A thick blood film concentrates parasites. A thin film identifies the species.",
    "contenders": [
     [
      "Thick blood film",
      "Detects parasites."
     ],
     [
      "Blood cultures",
      "Bacteria."
     ],
     [
      "Bone marrow aspirate",
      "Leishmania."
     ],
     [
      "Stool microscopy",
      "Gut parasites."
     ]
    ],
    "src": [
     [
      "parasito-malaria",
      "Malaria",
      2
     ]
    ],
    "answer": "Thick blood film"
   },
   {
    "id": "s",
    "label": "Species",
    "list": "plasmo",
    "q": "Enlarged red cells with Schüffner's dots. Which species?",
    "ev": "He relapsed after 8 months.",
    "hints": [
     "Fever every 48 hours.",
     "Enlarged infected red cells.",
     "Schüffner's dots.",
     "Dormant liver forms.",
     "Common in India."
    ],
    "key": 3,
    "why": "Enlarged red cells with Schüffner's dots and late relapses from hypnozoites: Plasmodium vivax.",
    "contenders": [
     [
      "Plasmodium vivax",
      "Hypnozoites, Schüffner's dots."
     ],
     [
      "Plasmodium falciparum",
      "Severe, Maurer's clefts, no relapses."
     ],
     [
      "Plasmodium malariae",
      "Every 72 hours, recrudescence."
     ],
     [
      "Plasmodium knowlesi",
      "Southeast Asia, daily."
     ]
    ],
    "src": [
     [
      "parasito-malaria",
      "Malaria",
      2
     ]
    ],
    "answer": "Plasmodium vivax"
   },
   {
    "id": "g",
    "label": "Before the cure",
    "list": "test",
    "q": "Which test before the drug that kills liver forms?",
    "ev": "The drug can destroy red cells in some people.",
    "hints": [
     "An enzyme of the red cell.",
     "Protects against oxidants.",
     "X-linked deficiency.",
     "Common around the Mediterranean.",
     "Haemolysis risk."
    ],
    "key": 4,
    "why": "Primaquine causes haemolysis in G6PD deficiency, so G6PD activity is checked first.",
    "contenders": [
     [
      "G6PD activity",
      "Before primaquine."
     ],
     [
      "HbA1c",
      "Diabetes."
     ],
     [
      "TSH and FT4",
      "Thyroid."
     ],
     [
      "CD4 count",
      "HIV."
     ]
    ],
    "src": [
     [
      "parasito-malaria",
      "Malaria",
      2
     ],
     [
      "hemato1-rbc",
      "Red blood cells and erythropoiesis",
      1
     ]
    ],
    "answer": "G6PD activity",
    "enrich": "G6PD testing before primaquine is beyond the malaria lecture."
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "abx",
    "q": "Which regimen?",
    "ev": "G6PD is normal.",
    "hints": [
     "Two drugs.",
     "One kills blood forms.",
     "One kills liver hypnozoites.",
     "Oral.",
     "Prevents further relapses."
    ],
    "key": 2,
    "why": "P. vivax: chloroquine for the blood stage plus primaquine to eradicate hypnozoites.",
    "contenders": [
     [
      "Chloroquine + primaquine",
      "Blood and liver forms."
     ],
     [
      "IV artesunate",
      "Severe malaria."
     ],
     [
      "Chloroquine",
      "Misses the hypnozoites, as last time."
     ],
     [
      "Albendazole",
      "Worms."
     ]
    ],
    "src": [
     [
      "parasito-malaria",
      "Malaria",
      2
     ]
    ],
    "answer": "Chloroquine + primaquine"
   }
  ],
  "n": 90
 },
 {
  "title": "Pale patches after the beach",
  "who": "Man, 22",
  "tag": "Clinic",
  "vit": [
   [
    "HR",
    "72"
   ],
   [
    "BP",
    "118/70"
   ],
   [
    "RR",
    "14"
   ],
   [
    "SpO₂",
    "99%"
   ],
   [
    "T",
    "36.7"
   ]
  ],
  "line": "After a sweaty summer, pale patches on his chest and back that do not tan. They flake when scratched. No itching.",
  "dx": "Pityriasis versicolor (Malassezia)",
  "outcome": "Topical azole cleared the yeast. The pale patches took months to repigment.",
  "takeaways": [
   "Pale or brown flaky patches on the trunk after heat and sweat: pityriasis versicolor.",
   "Yellow-green fluorescence under Wood's lamp. Scotch-tape test shows yeasts and short hyphae.",
   "Topical azoles. Relapses are common and the pallor outlasts the cure."
  ],
  "stages": [
   {
    "id": "d",
    "label": "Diagnosis",
    "list": "dx",
    "q": "What is your diagnosis?",
    "ev": "Fine scales appear when you scratch a patch.",
    "hints": [
     "Trunk.",
     "Pale patches.",
     "Fine scales on scratching.",
     "Heat and sweat.",
     "Young adult."
    ],
    "key": 2,
    "why": "Pale, finely scaling patches on the trunk after heat and sweating: pityriasis versicolor.",
    "contenders": [
     [
      "Pityriasis versicolor",
      "Yeast on the skin."
     ],
     [
      "Systemic lupus erythematosus",
      "Malar rash, systemic."
     ],
     [
      "Mediterranean spotted fever",
      "Fever, eschar, spots."
     ],
     [
      "Addison's disease",
      "Darkening, not pale patches."
     ]
    ],
    "src": [
     [
      "parasito-malassezioses",
      "Malassezioses (pityriasis versicolor)",
      2
     ]
    ],
    "answer": "Pityriasis versicolor"
   },
   {
    "id": "w",
    "label": "Lamp",
    "list": "test",
    "q": "Which bedside light helps?",
    "ev": "In a dark room.",
    "hints": [
     "Ultraviolet.",
     "Dark room.",
     "Yellow-green fluorescence.",
     "Shows how far it spreads.",
     "Wood."
    ],
    "key": 4,
    "why": "Under Wood's lamp the patches fluoresce yellow-green.",
    "contenders": [
     [
      "Wood's lamp",
      "Yellow-green."
     ],
     [
      "Fundoscopy",
      "Eye."
     ],
     [
      "Dix-Hallpike test",
      "Vertigo."
     ],
     [
      "Pulse oximetry",
      "Oxygen."
     ]
    ],
    "src": [
     [
      "parasito-malassezioses",
      "Malassezioses (pityriasis versicolor)",
      2
     ]
    ],
    "answer": "Wood's lamp"
   },
   {
    "id": "s",
    "label": "Sample",
    "list": "test",
    "q": "Which simple test shows the yeast?",
    "ev": "A strip of tape is pressed on a patch.",
    "hints": [
     "Adhesive tape on the skin.",
     "Stuck on a slide.",
     "Under the microscope.",
     "Clusters of yeasts.",
     "Short hyphae."
    ],
    "key": 0,
    "why": "A scotch-tape test (or scale scraping) shows clusters of yeasts and short hyphae.",
    "contenders": [
     [
      "Scotch tape test",
      "Yeasts and hyphae."
     ],
     [
      "Blood cultures",
      "No."
     ],
     [
      "Stool microscopy",
      "No."
     ],
     [
      "Bone marrow aspirate",
      "No."
     ]
    ],
    "src": [
     [
      "parasito-malassezioses",
      "Malassezioses (pityriasis versicolor)",
      2
     ]
    ],
    "answer": "Scotch tape test"
   },
   {
    "id": "p",
    "label": "Germ",
    "list": "para",
    "q": "Which organism?",
    "ev": "A lipophilic yeast.",
    "hints": [
     "A yeast.",
     "Needs lipids.",
     "Normal skin flora.",
     "Overgrows with heat and sweat.",
     "Malassezia."
    ],
    "key": 4,
    "why": "Malassezia, a lipophilic yeast of normal skin flora, overgrows with heat and sweat.",
    "contenders": [
     [
      "Malassezia furfur",
      "Skin yeast."
     ],
     [
      "Candida albicans",
      "Moist folds, mucosae."
     ],
     [
      "Aspergillus fumigatus",
      "Mould, lungs."
     ],
     [
      "Cryptococcus neoformans",
      "Meninges."
     ]
    ],
    "src": [
     [
      "parasito-malassezioses",
      "Malassezioses (pityriasis versicolor)",
      2
     ]
    ],
    "answer": "Malassezia furfur"
   },
   {
    "id": "r",
    "label": "Treatment",
    "list": "abx",
    "q": "Which treatment?",
    "ev": "Localised patches.",
    "hints": [
     "Applied to the skin.",
     "An imidazole.",
     "Cream or shampoo.",
     "Relapses are common.",
     "Ketoconazole."
    ],
    "key": 4,
    "why": "Localised forms: a topical azole such as ketoconazole. Pale patches persist for months after cure.",
    "contenders": [
     [
      "Topical ketoconazole",
      "Topical azole."
     ],
     [
      "Amphotericin B + flucytosine",
      "Cryptococcal meningitis."
     ],
     [
      "Albendazole",
      "Worms."
     ],
     [
      "Oral metronidazole",
      "Not antifungal."
     ]
    ],
    "src": [
     [
      "parasito-malassezioses",
      "Malassezioses (pityriasis versicolor)",
      2
     ]
    ],
    "answer": "Topical ketoconazole"
   }
  ],
  "n": 91
 }
]);
