/* Suggests the lecture behind each past-paper question of one subject, for filling js/data/paperlec.js.
   Usage: node scripts/suggest-paperlec.js <subject> [out.json]
   Reads js/data/*.js and changes nothing. For each paper question it prints the key, the question, and the
   lectures whose text shares the most rare words with it (TF-IDF cosine), or the lecture that already has the
   same question. A person checks every suggestion before it goes into paperlec.js. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..", "js", "data");
const ctx = vm.createContext({ console, localStorage: {} }); ctx.window = ctx;
for (const f of fs.readdirSync(root).filter(x => x.endsWith(".js"))) { try { vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx); } catch (e) {} }
const S = ctx.SINA, SUB = process.argv[2] || "semio";
(S.papers || []).forEach(p => { const q = S.paperQs && S.paperQs[p.id]; if (q && !(p.questions && p.questions.length)) p.questions = q; });
/* same key as the app (src/app/10-pictures-maps-plates.js) */
function qKey(q) { let t = (q.q || "") + "|" + (q.options || []).join("|"), h = 5381; for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; const k = h.toString(36); return (S.qAlias && S.qAlias[k]) || k; }
const STOP = new Set("the a an of in on to and or is are was were be by with for as at from that this which what who whose when where how not no all none both above following true false correct incorrect except most least one two three it its into than then their there these those can may may usually often patient patients".split(" "));
const words = t => String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ae/g, "e").replace(/oe/g, "e").split(/[^a-z0-9]+/).filter(w => w.length > 2 && !STOP.has(w));
const text = x => typeof x === "string" ? x : Array.isArray(x) ? x.map(text).join(" ") : x && typeof x === "object" ? Object.values(x).map(text).join(" ") : "";
const lecIds = Object.keys(S.lectures).filter(id => S.lectures[id].subject === SUB);
const owner = {};
lecIds.forEach(id => (S.lectures[id].mcqs || []).forEach(q => { owner[qKey(q)] = id; }));
const docs = lecIds.map(id => { const L = S.lectures[id]; const tf = {}; words(L.title + " " + L.title + " " + text(L)).forEach(w => tf[w] = (tf[w] || 0) + 1); return { id, title: L.title, tf }; });
const df = {}; docs.forEach(d => Object.keys(d.tf).forEach(w => df[w] = (df[w] || 0) + 1));
const idf = w => Math.log((docs.length + 1) / ((df[w] || 0) + 1));
docs.forEach(d => { let n = 0; for (const w in d.tf) { d.tf[w] = (1 + Math.log(d.tf[w])) * idf(w); n += d.tf[w] ** 2; } d.n = Math.sqrt(n) || 1; });
function rank(q) {
  const tf = {}; words(q.q + " " + (q.options || []).join(" ") + " " + (q.why || "")).forEach(w => tf[w] = (tf[w] || 0) + 1);
  let n = 0; for (const w in tf) { tf[w] = (1 + Math.log(tf[w])) * idf(w); n += tf[w] ** 2; } n = Math.sqrt(n) || 1;
  return docs.map(d => { let s = 0; for (const w in tf) if (d.tf[w]) s += tf[w] * d.tf[w]; return { id: d.id, s: s / n / d.n }; }).sort((a, b) => b.s - a.s);
}
const out = [];
(S.papers || []).filter(p => p.subject === SUB && p.questions).forEach(p => p.questions.forEach((q, i) => {
  const k = qKey(q), r = rank(q), ans = (q.answers || [q.answer]).map(a => (q.options || [])[a]).filter(x => x != null);
  out.push({ k, paper: p.id, i, have: (S.paperLec || {})[k] || null, owner: owner[k] || null, q: q.q, ans, top: r.slice(0, 3).map(x => x.id + ":" + x.s.toFixed(2)) });
}));
if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify({ lectures: docs.map(d => ({ id: d.id, title: d.title })), questions: out }, null, 1));
console.log(out.length + " questions, " + out.filter(x => x.owner).length + " also in a lecture, " + out.filter(x => x.have).length + " already linked");
