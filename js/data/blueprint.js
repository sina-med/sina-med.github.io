/* How each final exam paper is split, from the faculty's question repartition (Dec 2026).
   n: questions on the paper. Each block takes w percent of them, from its lecture groups (g) or its own lecture list (l).
   Lectures in SINA.offExam are always left out. Mock exams on #/mocks follow these weights. */
window.SINA = window.SINA || { subjects: [], lectures: {} };
SINA.blueprint = {
  anat3: { n: 50, blocks: [
    { name: "Neuroanatomy", w: 50, g: ["Neuroanatomy"] },
    { name: "ENT", w: 20, g: ["ENT"] },
    { name: "Maxillofacial", w: 16, l: ["anat3-sinuses", "anat3-oral-cavity"] },
    { name: "Eye", w: 14, l: ["anat3-ocular-muscles", "anat3-eye-innervation", "anat3-ocular-clinical"] }
  ] },
  biochem: { n: 50, blocks: [
    { name: "Clinical Biochemistry", w: 100, g: ["Basics and hormones", "Organ exploration", "Balances", "Tutorials"] }
  ] },
  physio: { n: 50, blocks: [
    { name: "Renal physiology", w: 26, g: ["Renal physiology"] },
    { name: "Bioenergetics", w: 24, g: ["Bioenergetics"] },
    { name: "Neurophysiology", w: 26, g: ["Neurophysiology", "Special senses"] },
    { name: "Neuromuscular", w: 24, g: ["Muscle"] }
  ] },
  semio: { n: 50, blocks: [
    { name: "Respiratory", w: 26, g: ["Respiratory"] },
    { name: "Cardiology", w: 24, g: ["Cardiovascular"] },
    { name: "Gastroenterology", w: 26, g: ["Digestive"] },
    { name: "Endocrinology", w: 24, g: ["Endocrine"] }
  ] },
  firstaid: { n: 50, blocks: [
    { name: "Vital functions", w: 60, g: ["Vital functions", "Case studies"] },
    { name: "First Aid", w: 40, g: ["Emergency care"] }
  ] },
  history: { n: 50, blocks: [
    { name: "History of medicine", w: 64, g: ["History of medicine", "Booklet 2026-2027"] },
    { name: "Medical art", w: 36, g: ["Medical art"] }
  ] }
};
