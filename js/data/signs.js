/* Real, licensed clinical photographs of signs.
   Rules for this file: every picture is a real photograph of a real patient, published under a
   licence that allows it here, credited, with a link back to the page it came from. Nothing is
   AI-made, redrawn or traced. DermNet pictures keep their watermark and are never cropped or
   edited (CC BY-NC-ND 4.0 allows sharing unchanged copies only).
   imgs: [] means the sign is listed but has no picture yet. Nothing is shown until one is added,
   so this file is safe to ship half-filled.
   Each picture: src, credit, link, lic, and tone = Fitzpatrick type (I-VI) so a sign can be shown
   on more than one skin tone. */
window.SINA = window.SINA || { subjects: [], lectures: {} };
SINA.signs = {
  /* hands and nails */
  clubbing:      { cap: "Finger clubbing", look: "The angle at the nail fold is lost and the nail bed feels spongy.", imgs: [] },
  koilonychia:   { cap: "Koilonychia", look: "Spoon-shaped nails, seen in long-standing iron deficiency.", imgs: [] },
  leukonychia:   { cap: "Leukonychia", look: "White nails, seen when albumin is low.", imgs: [] },
  splinter:      { cap: "Splinter haemorrhages", look: "Thin dark streaks running along the nail.", imgs: [] },
  osler:         { cap: "Osler nodes", look: "Tender raised spots on the finger pulps, in endocarditis.", imgs: [] },
  janeway:       { cap: "Janeway lesions", look: "Painless flat red spots on the palms, in endocarditis.", imgs: [] },
  palmarerythema:{ cap: "Palmar erythema", look: "Red palms, sparing the centre, in chronic liver disease.", imgs: [] },
  ra_hands:      { cap: "Rheumatoid hand deformities", look: "Ulnar deviation, swan-neck and boutonnière fingers.", imgs: [] },
  /* colour changes */
  cyanosis_c:    { cap: "Central cyanosis", look: "Blue tongue and lips, so the blood itself is short of oxygen.", imgs: [] },
  cyanosis_p:    { cap: "Peripheral cyanosis", look: "Blue fingers and toes with a normal tongue.", imgs: [] },
  jaundice:      { cap: "Jaundice", look: "Yellow sclerae first, then the skin.", imgs: [] },
  pallor:        { cap: "Conjunctival pallor", look: "The inner lower lid looks pale instead of pink.", imgs: [] },
  /* liver and abdomen */
  spidernaevi:   { cap: "Spider naevi", look: "A central red dot with fine legs that blanch when pressed.", imgs: [] },
  caputmedusae:  { cap: "Caput medusae", look: "Veins radiating from the navel in portal hypertension.", imgs: [] },
  gynaecomastia: { cap: "Gynaecomastia", look: "Glandular breast tissue in a man, felt as a disc under the nipple.", imgs: [] },
  asterixis:     { cap: "Asterixis", look: "The hands flap when held out with the wrists bent back.", imgs: [], video: true },
  /* chest */
  barrelchest:   { cap: "Barrel chest", look: "The chest is as deep as it is wide, in long-standing COPD.", imgs: [] },
  pectus:        { cap: "Pectus excavatum and carinatum", look: "The sternum is sunken or pushed forward.", imgs: [] },
  kyphoscoliosis:{ cap: "Kyphoscoliosis", look: "The spine curves sideways and forward, which restricts the lungs.", imgs: [] },
  tripod:        { cap: "Tripod position", look: "Sitting forward on the hands to use the accessory muscles.", imgs: [] },
  pursedlip:     { cap: "Pursed-lip breathing", look: "Breathing out slowly through narrowed lips.", imgs: [] },
  /* cardiovascular */
  jvp:           { cap: "Raised jugular venous pressure", look: "A double pulsation in the neck that falls on sitting up.", imgs: [] },
  oedema:        { cap: "Pitting oedema", look: "A finger pressed over the shin leaves a dent.", imgs: [] },
  xanthelasma:   { cap: "Xanthelasma", look: "Yellow plaques on the eyelids, from high cholesterol.", imgs: [] },
  /* endocrine */
  goitre:        { cap: "Goitre", look: "A neck swelling that rises on swallowing.", imgs: [] },
  exophthalmos:  { cap: "Exophthalmos", look: "Protruding eyes with sclera visible above the iris, in Graves disease.", imgs: [] },
  /* mouth */
  thrush:        { cap: "Oral thrush", look: "White plaques that scrape off and leave a red base.", imgs: [] },
  strawberry:    { cap: "Strawberry tongue", look: "Red tongue with prominent papillae.", imgs: [] },
  glossitis:     { cap: "Atrophic glossitis", look: "A smooth, sore red tongue in B12, folate or iron deficiency.", imgs: [] },
  /* bleeding and vessels */
  purpura:       { cap: "Purpura", look: "Purple patches that do not blanch under pressure.", imgs: [] },
  petechiae:     { cap: "Petechiae", look: "Pinhead non-blanching red spots.", imgs: [] },
  ecchymosis:    { cap: "Ecchymoses", look: "Large bruises, easily made.", imgs: [] },
  erythemanodosum:{ cap: "Erythema nodosum", look: "Tender red lumps on the shins.", imgs: [] },
  /* infection */
  tachenoire:    { cap: "Tache noire", look: "A black scab at the tick bite, the hallmark of Mediterranean spotted fever.", imgs: [] },
  leishmaniasis: { cap: "Cutaneous leishmaniasis", look: "A painless crusted ulcer on exposed skin.", imgs: [] },
  measles:       { cap: "Measles rash and Koplik spots", look: "A rash spreading from the face; white spots inside the cheek come first.", imgs: [] },
  zoster:        { cap: "Herpes zoster", look: "Grouped blisters in one dermatome, stopping at the midline.", imgs: [] },
  versicolor:    { cap: "Pityriasis versicolor", look: "Patches lighter or darker than the skin around them, with fine scale.", imgs: [] },
  tinea:         { cap: "Tinea corporis", look: "A ring with a raised scaly edge and a clearer centre.", imgs: [] },
  /* other */
  malar:         { cap: "Malar rash", look: "Redness over the cheeks and nose, sparing the folds, in lupus.", imgs: [] },
  melanoma:      { cap: "Melanoma", look: "Asymmetry, irregular border, uneven colour, wide diameter, changing over time.", imgs: [], graphic: true },
  turgor:        { cap: "Reduced skin turgor", look: "A pinched fold of skin is slow to flatten, in dehydration.", imgs: [] }
};
