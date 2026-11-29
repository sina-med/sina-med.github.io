/* Checks the question bank for mistakes that break questions or give answers away.
   Run from the site folder: node tools/check-questions.js   (add --all to list every problem) */
const fs = require("fs"), path = require("path");
global.window = global;
const dir = path.join(__dirname, "..", "js", "data");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const loaded = [...html.matchAll(/<script src="js\/data\/([^"]+)"/g)].map(m => m[1]);
for (const f of loaded) { try { require(path.join(dir, f)); } catch (e) { console.log("LOAD", f, e.message); } }
const S = window.SINA, problems = {}, add = (kind, where) => (problems[kind] = problems[kind] || []).push(where);
const listed = new Set(); S.subjects.forEach(s => s.groups.forEach(g => g.items.forEach(it => listed.add(it.id))));
for (const id of listed) if (!S.lectures[id]) add("Lecture listed in the menu but has no data", id);
for (const [lid, L] of Object.entries(S.lectures)) {
  const seen = new Map();
  (L.mcqs || []).forEach((q, i) => {
    const at = lid + " #" + i + "  " + String(q.q || "").slice(0, 70);
    const n = (q.options || []).length;
    if (!q.q) add("No question text", at);
    if (!q.target && !q.flow && n < 2) add("Fewer than 2 options", at);
    if (typeof q.answer === "number" && (q.answer < 0 || q.answer >= n)) add("Answer points to an option that does not exist", at);
    if (Array.isArray(q.answers) && q.answers.some(a => a < 0 || a >= n)) add("Answer points to an option that does not exist", at);
    if (n && q.answer === undefined && !q.answers && !q.target && !q.flow) add("No answer key", at);
    if (n && Array.isArray(q.notes) && q.notes.length !== n) add("Notes do not match the number of options", at);
    if (n && !q.notes && !q.why) add("No explanation at all", at);
    /* brackets that are part of a name or formula (poly(A), t(8;14), (+)ssRNA, equations) are allowed */
    if ((q.options || []).some(o => /\s\([^()]*\)/.test(String(o)) && !/\S\(|^\(|\)\S|[×÷=]|\s[+−-]\s/.test(String(o)))) add("Option contains parentheses", at);
    (q.slides || []).forEach(s => { if (s.src && !/^https?:/.test(s.src) && !fs.existsSync(path.join(__dirname, "..", s.src))) add("Slide image missing", at + "  → " + s.src); });
    if (q.img && !/^https?:|^data:/.test(q.img) && !fs.existsSync(path.join(__dirname, "..", q.img))) add("Question image missing", at + "  → " + q.img);
    const key = String(q.q || "").trim().toLowerCase();
    if (key && key !== "which element is at the arrow?" && seen.has(key) && JSON.stringify(q.options) === JSON.stringify(L.mcqs[seen.get(key)].options)) add("Same question twice in a lecture", at);
    seen.set(key, i);
  });
}
const all = process.argv.includes("--all"); let total = 0;
for (const [k, v] of Object.entries(problems)) { total += v.length; console.log("\n" + k + ": " + v.length); v.slice(0, all ? v.length : 5).forEach(x => console.log("  " + x)); if (!all && v.length > 5) console.log("  …"); }
console.log(total ? "\n" + total + " problems." : "No problems found.");
process.exitCode = total ? 1 : 0;
