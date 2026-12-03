/* Builds the "questions that keep coming back" quizzes in js/data/repeats.js.
   Usage: node scripts/build-repeats.js            writes js/data/repeats.js for every set in SETS
          node scripts/build-repeats.js --show <set> prints the groups of one set and writes nothing
   For each set it takes the subject's past-paper questions whose lecture (js/data/paperlec.js) is in the set,
   groups questions whose stems say the same thing, and keeps those that came up in at least 2 different exams.
   Papers listed in SAME are the same exam under two names and count once. The question shown is the version
   from a paper with its own key when there is one, else the most recent. A person reads --show before publishing. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const ROOT = path.join(__dirname, ".."), DATA = path.join(ROOT, "js", "data");
const SETS = {
  "semio-cardioresp": {
    subject: "semio",
    title: "Repeated questions: cardiovascular and respiratory semiology",
    lectures: id => /^semio-(resp-|cv-)/.test(id) || id === "semio-resp-symptoms" || id === "semio-cv-intro"
  }
};
/* same exam, two entries: the second counts as the first */
const SAME = { "semio-mock-2805": "semio-mock-2026" };
/* short names for the "came up in" line */
const SHORT = {
  "semio-midterm-2022": "2022 midterm", "semio-cr-jan-2023": "January 2023 exam", "semio-resp-retake": "2023 retake",
  "semio-final-2025": "2025 final", "semio-mock-2026": "2026 mock", "semio-mock-correction": "Mock test and correction",
  "semio-mock-resp-correction": "Mock with correction", "semio-cardio-endo-mock": "Cardio-endo mock", "semio-cardio-tuan": "Pr. Tuan's MCQs",
  "semio-gi-endo-retake-2023": "2023 GI-endo retake", "semio-gi-endo-past": "GI-endo past paper", "semio-endo-hristov": "Pr. Hristov's MCQs",
  "semio-gi-midterm-2023": "2023 GI midterm"
};
const ctx = vm.createContext({ console, localStorage: {} }); ctx.window = ctx;
for (const f of fs.readdirSync(DATA).filter(x => x.endsWith(".js") && x !== "repeats.js")) { try { vm.runInContext(fs.readFileSync(path.join(DATA, f), "utf8"), ctx); } catch (e) {} }
const S = ctx.SINA;
(S.papers || []).forEach(p => { const q = S.paperQs && S.paperQs[p.id]; if (q && !(p.questions && p.questions.length)) p.questions = q; });
/* same key as the app (src/app/10-pictures-maps-plates.js) */
function qKey(q) { let t = (q.q || "") + "|" + (q.options || []).join("|"), h = 5381; for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; const k = h.toString(36); return (S.qAlias && S.qAlias[k]) || k; }
const FILL = new Set("a an the of in on to and or is are be by with for as at from that this which what who indicate correct proposition propositions regarding about following statement statements true false choose select can could may patient patients found sign signs clinical there their it its following: all".split(" "));
const toks = t => String(t).toLowerCase().replace(/oe/g, "e").replace(/ae/g, "e").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(w => w && !FILL.has(w)).map(w => w.replace(/s$/, ""));
const sim = (a, b) => { const A = new Set(a), B = new Set(b); let n = 0; A.forEach(x => B.has(x) && n++); return n / (A.size + B.size - n || 1); };
/* words that flip the meaning: two stems that differ on one of these are different questions (right vs left heart failure) */
const FLIP = new Set("right left acute chronic normal abnormal young elderly child children adult upper lower primary secondary systolic diastolic stenosi insufficiency incompetent obstructive restrictive inspiratory expiratory increase decrease high low hyper hypo not except false true only".split(" "));
const flipOK = (a, b) => a.filter(w => FLIP.has(w)).join(" ") === b.filter(w => FLIP.has(w)).join(" ");
const same = (a, b) => flipOK(a, b) && sim(a, b) >= 0.8;
const yearOf = p => { const m = /(20\d\d)/.exec((p.year || "") + " " + p.title); return m ? +m[1] : 0; };

function build(id, set, show) {
  const items = [];
  S.papers.filter(p => p.subject === set.subject && p.questions && p.questions.length && !p.repeats).forEach(p => p.questions.forEach(q => {
    const lec = (S.paperLec || {})[qKey(q)];
    if (lec && set.lectures(lec)) items.push({ p, q, lec, t: toks(q.q), exam: SAME[p.id] || p.id });
  }));
  const groups = [];
  items.forEach(it => {
    const g = groups.find(g => g.members.every(m => same(m.t, it.t)));
    if (g) g.members.push(it); else groups.push({ lec: it.lec, members: [it] });
  });
  const rep = groups.map(g => {
    const exams = [...new Set(g.members.map(m => m.exam))];
    /* the wording asked most often, then a paper with its own key, then the most recent */
    const n = {}; g.members.forEach(m => { const w = m.t.join(" "); n[w] = (n[w] || 0) + 1; });
    const top = Math.max(...Object.values(n)), pool = g.members.filter(m => n[m.t.join(" ")] === top);
    const own = pool.filter(m => !(S.paperKeyBy || {})[m.p.id]);
    const best = (own.length ? own : pool).slice().sort((a, b) => yearOf(b.p) - yearOf(a.p))[0];
    return { exams, best, g };
  }).filter(r => r.exams.length >= 2).sort((a, b) => b.exams.length - a.exams.length);
  if (show) {
    rep.forEach(r => { console.log(r.exams.length + "x | " + r.best.q.q.slice(0, 110)); r.g.members.forEach(m => console.log("     " + m.p.id + " | " + m.q.q.slice(0, 90))); });
    console.log(rep.length + " repeated questions from " + items.length + " questions");
    return null;
  }
  const qs = rep.map(r => {
    const q = JSON.parse(JSON.stringify(r.best.q));
    q.src = "Came up " + r.exams.length + " times";
    q.seen = "In: " + r.exams.map(e => SHORT[e] || (S.papers.find(p => p.id === e) || {}).title || e).join(", ");
    return q;
  });
  const exams = new Set(items.map(i => i.exam));
  return { paper: { id, subject: set.subject, title: set.title, year: "All years", repeats: true,
    note: qs.length + " questions that came up in at least 2 of the " + exams.size + " past exams and mocks on these lectures, most frequent first. Each says how many times it came up and where. The version shown is the wording asked most often." }, qs };
}

const args = process.argv.slice(2);
if (args[0] === "--show") { build(args[1], SETS[args[1]], true); process.exit(0); }
const out = Object.entries(SETS).map(([id, set]) => build(id, set, false));
const js = "/* Generated by scripts/build-repeats.js: do not edit by hand. Past-paper questions that came up in 2 or more exams, one quiz per set. */\n" +
  "SINA.paperQs = SINA.paperQs || {};\n" +
  out.map(o => "SINA.paperQs[" + JSON.stringify(o.paper.id) + "] = " + JSON.stringify(o.qs) + ";\n" +
    "SINA.papers = SINA.papers || []; SINA.papers.unshift(" + JSON.stringify(o.paper) + ");\n").join("");
fs.writeFileSync(path.join(DATA, "repeats.js"), js);
console.log(out.map(o => o.paper.id + ": " + o.qs.length + " questions").join("\n"));
