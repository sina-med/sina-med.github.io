/* Builds the "questions that keep coming back" quizzes in js/data/repeats.js.
   Usage: node scripts/build-repeats.js            writes js/data/repeats.js for every set
          node scripts/build-repeats.js --show <set> prints the groups of one set and writes nothing
          node scripts/build-repeats.js --list       prints every set with its question count and writes nothing
   One set per subject (semiology is split by block). A set takes the past-paper questions of its subject (and of
   the subjects in POOL, whose papers mix topics), groups questions that ask the same thing, and keeps those that came
   up in at least 2 different exams. A question belongs to the set when its lecture (js/data/paperlec.js) is in the
   subject, or, with no lecture, when its paper is. Papers Sina wrote (mocks with "-sina-" in the id) are not past
   papers and are left out. Two papers that share most of their questions are one exam under two names (a bank that
   copies an exam, the same mock posted twice) and count once. A person reads --show before publishing. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const ROOT = path.join(__dirname, ".."), DATA = path.join(ROOT, "js", "data");
const ctx = vm.createContext({ console, localStorage: {} }); ctx.window = ctx;
/* the merged lectures-*.js files are what the app loads: read them last, so an old per-lecture file never overrides them */
for (const f of fs.readdirSync(DATA).filter(x => x.endsWith(".js") && x !== "repeats.js").sort((a, b) => a.startsWith("lectures-") - b.startsWith("lectures-"))) { try { vm.runInContext(fs.readFileSync(path.join(DATA, f), "utf8"), ctx); } catch (e) {} }
const S = ctx.SINA;
const NOTES = JSON.parse(fs.readFileSync(path.join(__dirname, "repeat-notes.json"), "utf8"));
/* a lecture bank that already holds a past-paper question (an item with origin, same stem) needs no repeated copy in
   its practice; the keys listed are other wordings of a bank item that the stem match cannot see */
const SAME_AS_BANK = new Set(["1e1h6cu", "p2wmid", "1s5f70w"]);
const stemOf = s => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
function inBank(lec, q) {
  if (SAME_AS_BANK.has(qKey(q))) return true;
  const st = stemOf(q.q);
  return ((S.lectures[lec] || {}).mcqs || []).some(m => m.origin && stemOf(m.q) === st);
}
(S.papers || []).forEach(p => { const q = S.paperQs && S.paperQs[p.id]; if (q && !(p.questions && p.questions.length)) p.questions = q; });

/* semiology is one subject with two midterm blocks: one quiz per block */
const SPLIT = {
  semio: [
    { id: "semio-cardioresp", name: "cardiovascular and respiratory semiology", lectures: id => /^semio-(resp|cv)-/.test(id) },
    { id: "semio-giendo", name: "gastrointestinal and endocrine semiology", lectures: id => /^semio-(gi|endo)-/.test(id) },
    /* no neuro or renal lectures on the site yet: their questions have no lecture link, so they are sorted by the words they use */
    { id: "semio-neuro", name: "neurological semiology", lectures: id => /^semio-neuro-/.test(id),
      text: /seizure|hemianop|cerebr|cerebell|neuropath|DN4|an(a)?esthesia|apraxia|aphasia|myasthenia|myopath|reflex|paralys|cranial nerve|facial nerve|tremor|parkinson|stroke|hemipleg|parapleg|neurolog|pyramidal|ataxia|dysarthria|meningeal|sensory loss/i },
    { id: "semio-renal", name: "renal and urological semiology", lectures: id => /^semio-(renal|uro)-/.test(id),
      text: /urin|renal|kidney|ha?ematuria|prostat|urolith|calcul|bladder|incontinence|\bloin|nephr|glomerul|[a-z]+uria\b/i }
  ]
};
/* subjects whose papers mix topics: the papers of the whole pool are searched, and each question goes to its own subject */
const POOL = [["histo1", "embryo1"], ["immuno1", "hemato1"]];
const SKIP = new Set(["y1-other"]); /* unrelated first-year courses filed together */
const MIN = 3; /* fewer repeated questions than this: no quiz */
/* one question bank split into several papers by topic: counts as one source */
const SERIES = [/^anat3-mcq-/];
/* short names for the "In:" line where the title is too long */
const SHORT = {
  "semio-midterm-2022": "2022 midterm", "semio-cr-jan-2023": "January 2023 exam", "semio-resp-retake": "2023 retake",
  "semio-final-2025": "2025 final", "semio-mock-2026": "2026 mock", "semio-mock-correction": "Mock test and correction",
  "semio-mock-resp-correction": "Mock with correction", "semio-cardio-endo-mock": "Cardio-endo mock", "semio-cardio-tuan": "Pr. Tuan's MCQs",
  "semio-gi-endo-retake-2023": "2023 GI-endo retake", "semio-gi-endo-past": "GI-endo past paper", "semio-endo-hristov": "Pr. Hristov's MCQs",
  "semio-gi-midterm-2023": "2023 GI midterm", "anat3-mcq-p1-s1": "Midterm MCQ bank", "y1-histo-embryo-sets": "Practice MCQs, sets 1 to 5"
};
const shortName = p => {
  if (SHORT[p.id]) return SHORT[p.id];
  let t = p.title.replace(/,? (with )?(correction|answers)$/i, "").replace(/ \(scanned\)$/, "");
  if (t.indexOf(": ") > 0 && t.length > 40) t = t.slice(0, t.indexOf(": "));
  if (t.length > 40) t = t.replace(/ \([^)]*\)$/, "");
  const y = /20\d\d(-20\d\d)?/.exec(p.year || "");
  if (y && t.indexOf(y[0].slice(0, 4)) < 0) t += " " + y[0];
  else if (/^(June|January|S1|Partial|First session)/.test(p.year || "") && !/partial/i.test(t)) t += " (" + p.year + ")";
  return t;
};

/* same key as the app (src/app/10-pictures-maps-plates.js) */
function qKey(q) { let t = (q.q || "") + "|" + (q.options || []).join("|"), h = 5381; for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; const k = h.toString(36); return (S.qAlias && S.qAlias[k]) || k; }
const FILL = new Set("a an the of in on to and or is are be by with for as at from that this which what who indicate correct proposition propositions regarding about following statement statements true false choose select can could may patient patients found sign signs clinical there their it its all".split(" "));
const toks = t => String(t).toLowerCase().replace(/oe/g, "e").replace(/ae/g, "e").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(w => w && !FILL.has(w)).map(w => w.replace(/s$/, ""));
const sim = (a, b) => { const A = new Set(a), B = new Set(b); let n = 0; A.forEach(x => B.has(x) && n++); return n / (A.size + B.size - n || 1); };
/* words that flip the meaning: two stems that differ on one of these are different questions (right vs left heart failure) */
const FLIP = new Set("right left acute chronic normal abnormal young elderly child children adult upper lower primary secondary systolic diastolic stenosi insufficiency incompetent obstructive restrictive inspiratory expiratory increase decrease high low hyper hypo not except false true only anterior posterior superior inferior medial lateral internal external deep superficial male female first second third fourth fifth".split(" "));
const flipOK = (a, b) => a.filter(w => FLIP.has(w)).join(" ") === b.filter(w => FLIP.has(w)).join(" ");
/* same question: same stem; a short stem ("The liver:") says little, so its options must match too */
/* a reworded stem ("Determinants of cardiac output:" / "Identify the determinants of cardiac output:") counts when the options match */
/* one specific term swapped for another (submandibular / lacrimal gland, rubrospinal / tectospinal tract) is a
   different question: a long word only in one stem and a long word only in the other, not the same word reworded */
const swapped = (a, b) => {
  const A = new Set(a), B = new Set(b), p = w => w.slice(0, 6);
  const onlyA = [...A].filter(w => !B.has(w)), onlyB = [...B].filter(w => !A.has(w));
  const longA = onlyA.filter(w => w.length >= 7 && !onlyB.some(v => p(v) === p(w)));
  const longB = onlyB.filter(w => w.length >= 7 && !onlyA.some(v => p(v) === p(w)));
  return longA.length > 0 && longB.length > 0;
};
const same = (a, b) => {
  if (!flipOK(a.t, b.t) || swapped(a.t, b.t)) return false;
  const s = sim(a.t, b.t);
  if (s >= 0.8) return new Set(a.t).size >= 5 && new Set(b.t).size >= 5 || sim(a.o, b.o) >= 0.5;
  return s >= 0.5 && a.o.length >= 4 && sim(a.o, b.o) >= 0.6;
};
const yearOf = p => { const m = /(20\d\d)/.exec((p.year || "") + " " + p.title); return m ? +m[1] : 0; };
/* a question without a lecture is on a topic when its stem says so, or at least 2 of its options do
   ("Hyperuricemia:" with "Urolithiasis" among its options stays out of renal) */
const onTopic = (re, q) => re.test(q.q) || (q.options || []).filter(o => re.test(o)).length >= 2;
const lecSubject = id => ((S.lectures || {})[id] || {}).subject;

/* practice files that are not exams (partly chatbot-written): their rewordings are not repeats */
const NOT_EXAMS = new Set(["y1-anat1-practice-all"]);
const isSource = p => p.questions && p.questions.length && !p.repeats && !/-sina-/.test(p.id) && !NOT_EXAMS.has(p.id);
const itemsOf = subjects => {
  const out = [];
  S.papers.filter(p => subjects.includes(p.subject) && isSource(p)).forEach(p => p.questions.forEach(q => {
    out.push({ p, q, lec: (S.paperLec || {})[qKey(q)], t: toks(q.q), o: toks((q.options || []).join(" ")) });
  }));
  return out;
};
/* papers that share most of their questions are the same exam: union them, the earliest-listed real exam names the pair */
function examsOf(items) {
  const byP = new Map(); items.forEach(it => { if (!byP.has(it.p.id)) byP.set(it.p.id, []); byP.get(it.p.id).push(it); });
  const ids = [...byP.keys()], root = {}; ids.forEach(i => root[i] = i);
  const find = i => root[i] === i ? i : (root[i] = find(root[i]));
  SERIES.forEach(re => { const s = ids.filter(i => re.test(i)); s.forEach(i => root[i] = s[0]); });
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
    const A = byP.get(ids[i]), B = byP.get(ids[j]), [small, big] = A.length <= B.length ? [A, B] : [B, A];
    const hit = small.filter(x => big.some(y => same(x, y))).length;
    /* a copy: nearly all of the smaller paper is in the bigger (the same exam posted twice, a mock inside a longer
       mock), or most of it is and the bigger is a practice bank. A retake that reuses 21 of 25 questions is a second
       exam, and the reuse is what this quiz counts. PAIRS=1 prints the overlaps. */
    const bank = p => /^Practice$/.test(p.year || "");
    if (process.env.PAIRS && hit >= 3) console.error("pair " + ids[i] + " " + A.length + " / " + ids[j] + " " + B.length + " shared " + hit);
    if (hit >= 5 && (hit / small.length >= 0.9 || hit / small.length >= 0.6 && bank(big[0].p))) {
      const a = find(ids[i]), b = find(ids[j]), pa = S.papers.find(p => p.id === a), pb = S.papers.find(p => p.id === b);
      if (bank(pa) && !bank(pb)) root[a] = b; else root[b] = a;
    }
  }
  const exam = {}; ids.forEach(i => exam[i] = find(i));
  return exam;
}

function build(set, show) {
  const items = itemsOf(set.pool), exam = examsOf(items);
  items.forEach(it => it.exam = exam[it.p.id]);
  const groups = [];
  items.forEach(it => {
    const g = groups.find(g => g.members.every(m => same(m, it)));
    if (g) g.members.push(it); else groups.push({ members: [it] });
  });
  const mine = g => {
    const lecs = g.members.map(m => m.lec).filter(Boolean);
    if (lecs.length) return lecs.some(l => set.lectures(l));
    if (set.text) return g.members.some(m => m.p.subject === set.subject && onTopic(set.text, m.q));
    return !set.lectureOnly && g.members.some(m => m.p.subject === set.subject);
  };
  const rep = groups.filter(mine).map(g => {
    const exams = [...new Set(g.members.map(m => m.exam))];
    /* the wording asked most often, then a paper with its own key, then the most recent */
    const n = {}; g.members.forEach(m => { const w = m.t.join(" "); n[w] = (n[w] || 0) + 1; });
    const top = Math.max(...Object.values(n)), pool = g.members.filter(m => n[m.t.join(" ")] === top);
    const own = pool.filter(m => !(S.paperKeyBy || {})[m.p.id]);
    const best = (own.length ? own : pool).slice().sort((a, b) => yearOf(b.p) - yearOf(a.p))[0];
    return { exams, best, g };
  }).filter(r => r.exams.length >= 2).sort((a, b) => b.exams.length - a.exams.length);
  /* the exams with at least one question on this set's lectures (or, unlinked, from this subject's papers) */
  const allExams = new Set(items.filter(it => it.lec ? set.lectures(it.lec) : it.p.subject === set.subject && (set.text ? onTopic(set.text, it.q) : !set.lectureOnly)).map(i => i.exam));
  if (show) {
    const merged = Object.entries(exam).filter(([a, b]) => a !== b);
    if (merged.length) console.log("counted as one exam: " + merged.map(([a, b]) => a + " = " + b).join(", "));
    rep.forEach(r => { console.log(r.exams.length + "x | " + r.best.q.q.slice(0, 110)); r.g.members.forEach(m => console.log("     " + m.p.id + " | " + m.q.q.slice(0, 90) + " || " + (m.q.options || []).join(" / ").slice(0, 80))); });
    console.log(rep.length + " repeated questions from " + items.length + " questions in " + allExams.size + " exams");
    return null;
  }
  /* every key of every wording, so the "came up" line shows wherever the question is asked, and the papers to open */
  const seen = {}, byLec = {};
  const qs = rep.map(r => {
    const papers = [];
    r.exams.forEach(e => r.g.members.filter(m => m.exam === e).forEach(m => { if (papers.indexOf(m.p.id) < 0) papers.push(m.p.id); }));
    const info = { n: r.exams.length, p: papers };
    r.g.members.forEach(m => seen[qKey(m.q)] = info);
    const q = JSON.parse(JSON.stringify(r.best.q));
    /* a note under every option (scripts/repeat-notes.json, keyed by stem and options), for questions without their own */
    const nt = NOTES[q.q + "|" + (q.options || []).join("|")];
    if (nt && !(q.notes && q.notes.filter(Boolean).length === q.options.length)) q.notes = nt;
    seen[qKey(q)] = info;
    /* the lecture most members are linked to, for that lecture's MCQs */
    const c = {}; r.g.members.forEach(m => { if (m.lec && set.lectures(m.lec)) c[m.lec] = (c[m.lec] || 0) + 1; });
    const lec = Object.keys(c).sort((a, b) => c[b] - c[a])[0];
    if (lec && !inBank(lec, q)) (byLec[lec] = byLec[lec] || []).push(q);
    return q;
  });
  return { paper: { id: set.id, subject: set.subject, title: "Repeated questions: " + set.name, year: "All years", repeats: true,
    note: qs.length + " questions that came up in at least 2 of the " + allExams.size + " past exams, mocks and question banks " + (set.text ? "on this topic" : set.split ? "on these lectures" : "in this subject") + ", most frequent first. Each says how many times it came up; tap the arrow to see the papers. The version shown is the wording asked most often. Papers that copy another paper count once." }, qs, seen, byLec };
}

/* every set: the split ones, then one per subject with past papers */
const SETS = [];
const subjName = id => { const s = (S.subjects || []).find(s => s.id === id); return s ? s.name : id; };
const withPapers = [...new Set(S.papers.filter(isSource).map(p => p.subject))].filter(s => !SKIP.has(s));
withPapers.forEach(subject => {
  const pool = POOL.find(g => g.includes(subject)) || [subject];
  if (SPLIT[subject]) SPLIT[subject].forEach(x => SETS.push({ id: x.id, subject, name: x.name, pool, lectures: x.lectures, text: x.text, lectureOnly: true, split: true }));
  else SETS.push({ id: subject + "-repeats", subject, name: subjName(subject), pool, lectures: l => lecSubject(l) === subject });
});

const args = process.argv.slice(2);
if (args[0] === "--show") { build(SETS.find(s => s.id === args[1]), true); process.exit(0); }
const out = SETS.map(s => build(s, false));
if (args[0] === "--list") { out.forEach(o => console.log(o.paper.id + ": " + o.qs.length)); process.exit(0); }
const kept = out.filter(o => o.qs.length >= MIN);
/* names of the papers for the dash list */
const names = {}, seenAll = {}, byLecAll = {};
out.forEach(o => { Object.assign(seenAll, o.seen); Object.keys(o.byLec).forEach(l => {
  byLecAll[l] = byLecAll[l] || []; o.byLec[l].forEach(q => { if (!byLecAll[l].some(x => qKey(x) === qKey(q))) byLecAll[l].push(q); }); }); });
Object.values(seenAll).forEach(i => i.p.forEach(id => { const p = S.papers.find(p => p.id === id); if (p) names[id] = shortName(p); }));
const NL = "\n";
const js = "/* Generated by scripts/build-repeats.js: do not edit by hand. Past-paper questions that came up in 2 or more exams:" + NL +
  "   one quiz per set (paperQs), question key -> {n: exams, p: paper ids} (repeatSeen), the repeated questions of each lecture (repeatByLec). */" + NL +
  "SINA.paperQs = SINA.paperQs || {};" + NL + "SINA.papers = SINA.papers || [];" + NL +
  kept.map(o => "SINA.paperQs[" + JSON.stringify(o.paper.id) + "] = " + JSON.stringify(o.qs) + ";" + NL +
    "SINA.papers.unshift(" + JSON.stringify(o.paper) + ");" + NL).join("") +
  "SINA.repeatNames = " + JSON.stringify(names) + ";" + NL +
  "SINA.repeatSeen = " + JSON.stringify(seenAll) + ";" + NL +
  "SINA.repeatByLec = " + JSON.stringify(byLecAll) + ";" + NL;
fs.writeFileSync(path.join(DATA, "repeats.js"), js);
console.log(kept.map(o => o.paper.id + ": " + o.qs.length + " questions").join(NL));
console.log(Object.keys(seenAll).length + " question keys marked, " + Object.values(byLecAll).reduce((a, l) => a + l.length, 0) + " questions in " + Object.keys(byLecAll).length + " lectures");
