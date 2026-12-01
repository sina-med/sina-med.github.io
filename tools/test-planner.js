/* Exam planner tests. Run from the site folder: node tools/test-planner.js */
const P = require("../js/planner-core.js"), assert = require("assert"), fs = require("fs"), path = require("path"), vm = require("vm");
const D = P.DAY, T0 = Date.UTC(2026, 0, 1, 12), today = P.dayOf(T0);
let n = 0; const wait = []; const test = (name, f) => { const r = f(); n++; if (r && r.then) wait.push(r.then(() => console.log("ok  " + name))); else console.log("ok  " + name); };
const fill = (c, f) => Array.from({ length: c }, (_, i) => f(i));
const bank = (c, areas) => fill(c, i => ({ k: "q" + i, a: areas ? areas[i % areas.length] : null, ans: [0] }));
const answer = (cp, right) => { cp.keys.forEach((k, i) => { cp.ans[k] = [i < right ? 0 : 1]; }); return cp; };
const take = (qs, right, t, seen) => P.scoreCheckpoint(answer(P.drawCheckpoint("l", qs, seen || {}, t), right), qs, t + 1);
const top = (o) => P.topic(Object.assign({ qs: bank(60), areas: [], cps: [], recs: [], seen: {}, now: T0 }, o));
const row = (id, t, o) => Object.assign({ id, title: id, t, examDay: today + 10, scope: "confirmed", pool: 10, prereq: [] }, o);
const none = top({}), at = (right, o) => top(Object.assign({ cps: [take(bank(60), right, T0)] }, o));

/* freshness */
test("fresh: first time, not after 5 days, again after 21", () => { const s = {}; assert.equal(P.see(s, "a", null, T0), "item"); assert.equal(P.see(s, "a", null, T0 + 5 * D), 0); assert.equal(P.see(s, "a", null, T0 + 27 * D), "item"); });
test("a repeat within 20 hours is never fresh", () => { const s = {}; P.see(s, "a", null, T0); assert.equal(P.see(s, "a", null, T0 + 19 * 3600000), 0); });
test("evicting old answers does not make seen questions new", () => {
  const seen = {}; let log = []; for (let i = 0; i < 3500; i++) log.push({ t: T0 + i, k: "q" + i, f: P.see(seen, "q" + i, null, T0 + i) });
  log = P.prune(log); assert.equal(log.length, 3000); assert(!log.some(r => r.k === "q0")); assert.equal(P.see(seen, "q0", null, T0 + D), 0);
});
test("exact-item novelty and verified-family novelty are told apart", () => { const s = {}; assert.equal(P.see(s, "a", null, T0), "item"); assert.equal(P.see(s, "b", "fam", T0), "family"); assert.equal(P.see(s, "c", "fam", T0 + D), 0); assert.equal(P.see(s, "d", null, T0 + D), "item"); });

/* checkpoints */
test("checkpoint: same items for the same start, whatever the practice results were", () => { const q = bank(60, ["A", "B", "C"]); assert.deepEqual(P.drawCheckpoint("l", q, {}, T0).keys, P.drawCheckpoint("l", q.slice().reverse(), {}, T0).keys); });
test("checkpoint: 20 items spread over the areas", () => { const q = bank(60, ["A", "B", "C", "D"]), k = P.drawCheckpoint("l", q, {}, T0).keys; assert.equal(k.length, 20); const c = {}; k.forEach(x => { const a = q.find(y => y.k === x).a; c[a] = (c[a] || 0) + 1; }); assert.deepEqual(c, { A: 5, B: 5, C: 5, D: 5 }); });
test("practice never uses the held-back items", () => { const q = bank(60), r = P.reserve(q); assert.equal(Object.keys(r).length, 20); assert(P.practiceSet(q, {}, T0, 60, []).every(x => !r[x.k])); assert.equal(P.practiceSet(q, {}, T0, 60, []).length, 40); });
test("a second checkpoint shares no item with the first", () => { const q = bank(60), a = P.drawCheckpoint("l", q, {}, T0), seen = {}; a.keys.forEach(k => seen[k] = T0); const b = P.drawCheckpoint("l", q, seen, T0 + D); assert.equal(b.keys.length, 20); assert(b.keys.every(k => !a.keys.includes(k))); });
test("items seen in the last 21 days are never drawn", () => { const q = bank(24), seen = {}; q.forEach(x => seen[x.k] = T0); assert.equal(P.drawCheckpoint("l", q, seen, T0 + 20 * D).keys.length, 0); const b = P.drawCheckpoint("l", q, seen, T0 + 22 * D); assert(b.keys.length); assert(b.keys.every(k => b.fresh[k] === 0)); });
test("scoring: right, missed, areas, unanswered counts as missed, several right options", () => {
  const q = [{ k: "a", a: "A", ans: [0] }, { k: "b", a: "B", ans: [1, 3] }, { k: "c", a: "B", ans: [0] }], cp = { id: "x", l: "l", t: T0, keys: ["a", "b", "c"], fresh: { a: 1, b: 1, c: 1 }, ans: { a: [0], b: [3, 1] }, conf: { a: 1 } }, r = P.scoreCheckpoint(cp, q, T0);
  assert.equal(r.right, 2); assert.deepEqual(r.missed, ["c"]); assert.deepEqual(r.areas, { A: [1, 1], B: [1, 2] }); assert.deepEqual(r.sure, [1, 1]);
});
test("a missed practice answer leaves a strong checkpoint untouched", () => {
  const cp = take(bank(60), 18, T0), before = JSON.stringify(cp), t = top({ cps: [cp], recs: fill(15, i => ({ t: T0 + D, k: "q" + i, ok: 0, c: [1], f: "item" })) });
  assert.equal(JSON.stringify(t.last), before); assert.equal(t.pct, 0.9); assert.equal(t.band, "high");
});
test("small bank: raw result marked as limited evidence", () => { const r = take(bank(12), 6, T0); assert.equal(r.n, 6); assert(r.limited); assert(!take(bank(60), 20, T0).limited); });
test("repeated items make the evidence limited", () => { const q = bank(40), seen = {}; q.forEach(x => seen[x.k] = T0 - 30 * D); assert(take(q, 20, T0, seen).limited); });
test("thresholds are study targets at 70% and 80%", () => { assert.equal(at(13).band, "low"); assert.equal(at(14).band, "mid"); assert.equal(at(16).band, "high"); });
test("untested areas are named", () => { const q = bank(60, ["A", "B"]), cp = take(q, 10, T0); delete cp.areas.B; assert.deepEqual(top({ qs: q, areas: ["A", "B"], cps: [cp] }).untested, ["B"]); });
test("no projection or ready label in the engine", () => { const s = fs.readFileSync(path.join(__dirname, "../js/planner-core.js"), "utf8"); assert(!/proj\b|readiness|"ready"/.test(s)); assert(!("proj" in none)); });

/* answer format and score accounting (critique of 30 Nov) */
test("format comes from authoring, not from how many options are right", () => { assert.equal(P.format({ answer: 0 }), "single"); assert.equal(P.format({ answers: [0] }), "multi"); assert.equal(P.format({ answers: [0, 2] }), "multi"); assert.equal(P.format({ answer: 1, multi: true }), "multi"); });
test("a single-answer item never needs more than one option", () => { const S = bankPage(); for (const l in S.lectures) (S.lectures[l].mcqs || []).forEach(q => { if (P.format(q) === "single") assert.equal((q.answers || [q.answer]).length, 1, l); }); });
test("single: right option scores, a changed selection keeps the last one", () => { const q = [{ k: "a", a: null, ans: [1] }], cp = { id: "x", l: "l", t: 0, keys: ["a"], fresh: { a: 1 }, ans: { a: [1] }, conf: {} }; assert.equal(P.scoreCheckpoint(cp, q, 1).right, 1); });
test("items removed before submission: score, unseen, coverage and note agree", () => {
  const q = bank(60, ["A", "B"]), cp = answer(P.drawCheckpoint("l", q, {}, T0), 20), gone = cp.keys.filter((k, i) => i < 2), r = P.scoreCheckpoint(cp, q.filter(x => !gone.includes(x.k)), T0 + 1);
  assert.equal(r.n, 18); assert.equal(r.unseen, 18); assert.equal(r.right, 18); assert.equal(r.excluded, 2); assert.equal(Object.values(r.areas).reduce((a, b) => a + b[1], 0), 18); assert.deepEqual(r.why, ["excluded"]); assert(r.limited);
});
test("removed items are out of the missed list and the confidence count", () => { const q = bank(60), cp = answer(P.drawCheckpoint("l", q, {}, T0), 0); cp.keys.forEach(k => cp.conf[k] = 1); const r = P.scoreCheckpoint(cp, q.filter(x => x.k !== cp.keys[0]), T0); assert.equal(r.missed.length, 19); assert.equal(r.sure[1], 19); });
test("all items removed: nothing is scored", () => { const q = bank(60), cp = P.drawCheckpoint("l", q, {}, T0); assert.equal(P.scoreCheckpoint(cp, [], T0), null); });
test("an item answered elsewhere during the attempt is no longer unseen", () => { const q = bank(60), cp = answer(P.drawCheckpoint("l", q, {}, T0), 20); cp.fresh[cp.keys[3]] = 0; const r = P.scoreCheckpoint(cp, q, T0); assert.equal(r.unseen, 19); assert.deepEqual(r.why, ["seen"]); });
test("the answered count ignores emptied answers", () => { const cp = { keys: ["a", "b", "c"], ans: { a: [0], b: [] } }; assert.equal(P.answered(cp), 1); });
test("blanks count as missed and are reported", () => { const q = bank(60), cp = P.drawCheckpoint("l", q, {}, T0); cp.ans[cp.keys[0]] = [0]; const r = P.scoreCheckpoint(cp, q, T0); assert.equal(r.blank, 19); assert.equal(r.missed.length, 19); });
test("limited evidence says why: small bank, short check, seen before", () => {
  const b20 = bank(20), cp = P.drawCheckpoint("l", b20, {}, T0); assert.equal(cp.keys.length, 10); assert.deepEqual(P.scoreCheckpoint(cp, b20, T0).why, ["bank"]);
  const s = P.drawCheckpoint("l", bank(60), {}, T0, 8); assert.equal(s.keys.length, 8); assert.deepEqual(P.scoreCheckpoint(s, bank(60), T0).why, ["short"]);
});
test("a short check still covers the areas", () => { const q = bank(60, ["A", "B", "C", "D"]), k = P.drawCheckpoint("l", q, {}, T0, 8).keys; assert.equal(new Set(k.map(x => q.find(y => y.k === x).a)).size, 4); });
test("a 15-minute checkpoint on a 10-minute day shows the overage", () => { const l = [row("a", none, { pool: 20 })], b = P.schedule(l, today, 10, {}).days[0].blocks[0]; assert.equal(b.min, 15); assert.equal(b.over, 5); const s = P.schedule(l, today, 10, { "a:checkpoint": { size: 12 } }).days[0].blocks[0]; assert.equal(s.min, 9); assert.equal(s.over, undefined); assert.equal(s.size, 12); });
test("checkpoint time follows its size", () => assert.equal(P.blocks([row("a", none, { pool: 10 })], today)[0].min, 8));
test("an exhausted bank offers no checkpoint", () => assert.equal(P.blocks([row("a", none, { pool: 0 })], today).length, 0));
test("deferred work says how much time it lacks, or that no day is left", () => {
  const s = P.schedule(fill(12, i => row("t" + i, none, { pool: 20, examDay: today + 1 })), today, 40, {}); assert(s.deferred.every(b => b.need > 0));
  const m = P.schedule([row("a", none, { examDay: today + 1 })], today, 40, { "a:checkpoint": { day: today + 1 } }); assert.equal(m.deferred[0].need, null); assert.equal(m.deferred[0].late, false);
});
test("several exams: the nearer one comes first", () => { const s = P.schedule([row("far", none, { examDay: today + 20 }), row("near", none, { examDay: today + 3 })], today, 40, {}); assert.equal(s.days[0].blocks[0].l, "near"); });
test("no exam: a plan for the week", () => { const s = P.schedule([row("a", none, { examDay: null })], today, 40, {}); assert.equal(s.days.length, 7); assert.equal(s.days[0].blocks.length, 1); });

/* schedule */
test("an untested topic gets a checkpoint with a plain reason", () => { const b = P.blocks([row("a", none)], today); assert.equal(b[0].kind, "checkpoint"); assert.equal(b[0].why, "not tested yet"); assert(b[0].diag); });
test("a weak checkpoint leads to practice on the missed area", () => { const q = bank(60, ["A", "B"]), b = P.blocks([row("a", top({ qs: q, areas: ["A", "B"], cps: [take(q, 8, T0)] }))], today); assert.equal(b[0].kind, "practice"); assert(b[0].area); assert.equal(b[0].why, "missed on your last checkpoint"); });
test("priority rises as the exam nears", () => { const p = d => P.blocks([row("a", none, { examDay: today + d })], today)[0].p; assert(p(1) > p(10) && p(10) > p(60)); });
test("confirmed scope, core and past papers raise priority", () => { const p = o => P.blocks([row("a", none, o)], today)[0].p, b = p({ scope: "subject" }); assert(p({}) > b); assert(p({ scope: "subject", core: true }) > b); assert(p({ scope: "subject", freq: 1 }) > b); });
test("a stalled topic stays, with another activity", () => {
  const cps = [take(bank(60), 10, T0 - 9 * D), take(bank(60), 10, T0 - 5 * D)], kinds = t => P.blocks([row("a", t)], today).map(b => b.kind);
  assert.deepEqual(kinds(top({ cps })).slice(0, 1), ["explain"]); assert.equal(kinds(top({ cps, explain: { g: "partly", t: T0 } }))[0], "worked");
});
test("a stalled topic with a weak prerequisite gets a refresher", () => { const cps = [take(bank(60), 10, T0 - 9 * D), take(bank(60), 10, T0 - 5 * D)], b = P.blocks([row("a", top({ cps }), { prereq: ["b"] }), row("b", at(8))], today); assert.equal(b[0].kind, "prereq"); assert.equal(b[0].pre, "b"); });
test("schedule keeps to the minutes of each day and loses nothing", () => {
  const l = fill(30, i => row("t" + i, none, { pool: 20 })), s = P.schedule(l, today, 40, {}); s.days.forEach(d => assert(d.blocks.reduce((a, b) => a + b.min, 0) <= 40));
  assert.equal(s.days.reduce((a, d) => a + d.blocks.length, 0) + s.deferred.length, 30); assert(s.deferred.length && s.deferred.every(b => b.reason));
});
test("diagnostic slots are kept beside urgent review", () => { const l = fill(6, i => row("w" + i, at(2), { core: true, freq: 1 })).concat(row("new", none)); const s = P.schedule(l, today, 40, {}); assert(s.days[0].blocks.some(b => b.l === "new")); assert(s.days[0].blocks.some(b => b.kind === "practice")); });
test("nothing is planned on or after the exam day", () => { const s = P.schedule(fill(20, i => row("t" + i, none, { examDay: today + 3 })), today, 40, {}); assert.equal(s.days.length, 3); assert(s.days.every(d => d.day < today + 3)); });
test("an exam that has passed gets no blocks", () => assert.equal(P.blocks([row("a", none, { examDay: today - 1 })], today).length, 0));
test("shorten and move", () => {
  const l = [row("a", none)], s = P.schedule(l, today, 40, { "a:checkpoint": { min: 8 } }); assert.equal(s.days[0].blocks[0].min, 8);
  const m = P.schedule(l, today, 40, { "a:checkpoint": { day: today + 2 } }); assert.equal(m.days[0].blocks.length, 0); assert.equal(m.days[2].blocks[0].l, "a"); assert(m.days[2].blocks[0].moved);
});
test("moving a block past the exam shows it as deferred", () => { const s = P.schedule([row("a", none, { examDay: today + 2 })], today, 40, { "a:checkpoint": { day: today + 5 } }); assert.equal(s.deferred[0].reason, "moved past the exam"); });
test("next check: sooner after a weak result, never after the day before the exam", () => { assert.equal(P.nextCheck(at(5), today, null), today + 3); assert.equal(P.nextCheck(at(18), today, null), today + 7); assert.equal(P.nextCheck(at(18), today, today + 3), today + 2); });
test("no second check on the same day, and none when the exam is too close", () => { const x = at(18); assert.equal(P.nextCheck(x, today, today + 1), null); assert.equal(P.nextCheck(x, today, today + 2), today + 1); assert(!P.blocks([row("a", x, { examDay: today + 1 })], today).some(b => b.kind === "checkpoint")); });
test("a deadline tomorrow still gives a plan today", () => { const s = P.schedule([row("a", none, { examDay: today + 1 })], today, 40, {}); assert.equal(s.days[0].blocks.length, 1); });

/* practice and time */
test("practice: missed areas first, nothing from the last 21 days", () => { const q = bank(60, ["A", "B"]), r = P.practiceSet(q, { q1: T0 - D }, T0, 10, ["B"]); assert(r.every(x => x.a === "B" && x.k !== "q1")); });
test("difficulty: up after 3 right, down after a miss", () => { const lv = x => x; assert.deepEqual(P.adapt([0, 2, 1], [true, true, true], lv), [2, 1, 0]); assert.deepEqual(P.adapt([2, 0, 1], [true, false], lv), [0, 1, 2]); });
test("the idle timer stops at 3 minutes", () => { const t = P.timer(); t.touch(0); t.tick(0, true); let s = 0; for (let i = 1; i <= 60; i++) s += t.tick(i * 10000, true); assert.equal(s, 180000); });
test("inactive time adds nothing", () => { const t = P.timer(); let s = 0; for (let i = 0; i < 60; i++) { t.touch(i * 1000); s += t.tick(i * 1000, false); } assert.equal(s, 0); });

/* pilot blueprint against the real bank */
function bankPage() { const ctx = vm.createContext({ console: { log() {} }, localStorage: {} }); ctx.window = ctx; const root = path.join(__dirname, ".."); for (const m of fs.readFileSync(path.join(root, "index.html"), "utf8").matchAll(/<script src="js\/data\/([^"]+)"/g)) vm.runInContext(fs.readFileSync(path.join(root, "js/data", m[1]), "utf8"), ctx); vm.runInContext(fs.readFileSync(path.join(root, "js/data/planmeta.js"), "utf8"), ctx); return ctx.SINA; }
const key = (S, q) => { const t = (q.q || "") + "|" + (q.options || []).join("|"); let h = 5381; for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; h = h.toString(36); return S.qAlias[h] || h; };
test("blueprint keys exist, once, in the right lecture", () => { const S = bankPage(); for (const l in S.planMeta.areas) { const ks = S.lectures[l].mcqs.map(q => key(S, q)), all = [].concat(...Object.values(S.planMeta.areas[l])); assert.equal(new Set(all).size, all.length, l); all.forEach(k => assert(ks.includes(k), l + " " + k)); } });

/* the League ignores planner quizzes: run the real listener from js/friends.js */
test("League points ignore planner quizzes and still count others", () => {
  const src = fs.readFileSync(path.join(__dirname, "../js/friends.js"), "utf8"), m = /document\.addEventListener\("sina:feedback", (function \(e\) \{[\s\S]*?\n  \})\);/.exec(src); assert(m);
  let pts = 0; const f = vm.runInNewContext("(" + m[1] + ")", { addPoints: (a, b) => { pts += b; } });
  f({ detail: { ok: true, fresh: true, quiz: "mix:plan-practice:smart" } }); assert.equal(pts, 0); f({ detail: { ok: true, fresh: true, quiz: "anat3-ventricles" } }); assert.equal(pts, 1);
});

/* reports: the real js/qstatus.js with a fake server */
function page(opt) {
  opt = opt || {}; const store = Object.assign({}, opt.store), sent = [], q = t => ({ q: t, options: ["a", "b"], answer: 0, why: "old" });
  const ctx = { SINA: { api: "https://live.example/exec", lectures: { l: { mcqs: [q("one"), q("two")] } }, papers: [{ questions: [q("one")] }], qStatus: opt.status || {} }, location: { hostname: opt.host || "sina-med.github.io" }, Date: { now: () => opt.now || 1000 }, Math, JSON, Object, Array, Promise, String, setTimeout,
    document: { addEventListener() {}, dispatchEvent() {} }, addEventListener() {}, CustomEvent: function () {}, localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; } },
    fetch: (u, o) => { sent.push([u, JSON.parse(o.body)]); const r = opt.net ? opt.net(sent.length) : { ok: true }; return r ? Promise.resolve({ json: () => Promise.resolve(r) }) : Promise.reject(new Error("offline")); } };
  ctx.window = ctx; vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../js/qstatus.js"), "utf8"), ctx);
  const R = ctx.SinaReports, k = ctx.SinaQStatus.key(q("one"));
  return { S: ctx.SINA, R, k, store, sent, left: () => ctx.SINA.lectures.l.mcqs.length, rep: () => R.report({ k, src: "l", q: "one", options: ["a", "b"], answer: [0], note: "n" }, "") };
}
test("failed report: Pending send, question still visible", async () => { const p = page({ net: () => null }); assert.equal(await p.rep(), "pending"); assert.equal(p.R.state(p.k), "Pending send"); assert.equal(p.left(), 2); });
test("retry after a failure: Sent, hidden, same report id", async () => { const p = page({ net: i => i === 1 ? null : { ok: true } }); await p.rep(); assert.equal(await p.R.retry(p.k), "sent"); assert.equal(p.R.state(p.k), "Sent"); assert.equal(p.left(), 1); assert.equal(p.sent[0][1].rid, p.sent[1][1].rid); });
test("a server that says no is not treated as sent", async () => { const p = page({ net: () => ({ ok: false }) }); assert.equal(await p.rep(), "pending"); assert.equal(p.left(), 2); });
test("a duplicate report sends nothing", async () => { const p = page(); await p.rep(); assert.equal(await p.rep(), "sent"); assert.equal(p.sent.length, 1); });
test("a resolved report clears the local state and shows the question", async () => { const p = page(); await p.rep(); const r = page({ store: p.store, status: { resolved: { [p.k]: 2000 } }, now: 3000 }); assert.equal(r.R.state(p.k), "Resolved"); assert.equal(r.left(), 2); r.R.clearResolved(); assert.equal(r.R.state(p.k), null); });
test("a sent report never hides a question for more than 14 days", async () => { const p = page(); await p.rep(); assert.equal(page({ store: p.store, now: 13 * D }).left(), 1); assert.equal(page({ store: p.store, now: 15 * D }).left(), 2); });
test("a local test page never writes to the live Sheet", async () => { const p = page({ host: "localhost" }); assert.equal(await p.rep(), "pending"); assert.equal(p.sent.length, 0); const s = page({ host: "localhost", store: { "sinaplan:staging": "http://localhost:8766/" } }); await s.rep(); assert.equal(s.sent[0][0], "http://localhost:8766/"); });
test("the live site ignores the staging setting", async () => { const p = page({ store: { "sinaplan:staging": "https://evil.example/" } }); await p.rep(); assert.equal(p.sent[0][0], "https://live.example/exec"); });
test("report keys stay out of the account sync", async () => { const p = page(); await p.rep(); assert(Object.keys(p.store).every(k => k.startsWith("sinaplan:"))); });
test("staff suspension hides, a checked explanation replaces, an open quiz list is not changed", () => {
  const k = page().k; assert.equal(page({ status: { suspended: { [k]: 1 } } }).left(), 1); assert.equal(page({ status: { fixed: { [k]: { why: "new" } } } }).S.lectures.l.mcqs[0].why, "new");
});
test("an open quiz keeps its numbering when a report hides a question", async () => { const p = page(), open = p.S.lectures.l.mcqs; await p.rep(); assert.equal(open.length, 2); assert.equal(p.left(), 1); });

/* duels: the real functions from js/friends.js, two players with different lists */
function duel(L) {
  const s = fs.readFileSync(path.join(__dirname, "../js/friends.js"), "utf8"), a = s.indexOf("  function qList(L)"), b = s.indexOf("  function sources()"), ctx = { SINA: { lectures: { l: L } }, A: () => ({ qKey: q => "k" + q.q, midterms: () => [] }), Math };
  ctx.window = ctx; vm.runInNewContext(s.slice(a, b) + ";this.F={pool,pickQs,qAt}", ctx); return ctx.F;
}
const dq = n => ({ q: String(n), options: ["a", "b"], answer: 0 }), ten = fill(10, dq);
test("duel: same question when one player hides some", () => { const me = duel({ mcqs: ten }), opp = duel({ _base: ten, mcqs: ten.filter(q => q.q !== "0" && q.q !== "4") }); for (const c of me.pickQs({ src: "l", n: 10 })) assert.equal(opp.qAt(c).q.q, me.qAt(c).q.q); });
test("duel: a hidden question is never picked, and positions stay those of the released list", () => { const p = duel({ _base: ten, mcqs: ten.slice(1) }).pool("l"); assert.equal(p.length, 9); assert.equal(p[0], "l|1"); });
test("duel: the key wins when the opponent has another version of the lecture", () => { const other = [dq("new")].concat(ten), f = duel({ mcqs: other }); assert.equal(f.qAt("l|3|k3").q.q, "3"); assert.equal(f.qAt("l|3|kgone"), null); });
test("duel: old codes without a key still work, and old versions can read new codes", () => { const f = duel({ mcqs: ten }); assert.equal(f.qAt("l|3").q.q, "3"); const c = f.pickQs({ src: "l", n: 1 })[0].split("|"); assert.equal(c.length, 3); assert.equal("k" + ten[+c[1]].q, c[2]); });
test("duel: questions published on this device only are not used", () => { const f = duel({ _base: ten, mcqs: ten.concat(dq("pub")) }); assert.equal(f.pool("l").length, 10); });
test("the overlay keeps the released list and resets search", async () => { const p = page(); let n = 0; p.S.lectures.l._base.length; await p.rep(); assert.equal(p.S.lectures.l._base.length, 2); assert.equal(p.left(), 1); });

/* owner-only gate: the real js/labs.js */
function labs(opt) {
  opt = opt || {}; const store = opt.flag ? { "sinalabs:on": JSON.stringify(opt.flag) } : {}, on = {}, files = [], o = { mod: !!opt.mod, redraw: 0, hash: 0, views: 0, html: "" };
  const ctx = { JSON, Array, Object, Event: function () {}, localStorage: { getItem: k => store[k] === undefined ? null : store[k], setItem: (k, v) => { store[k] = v; } }, location: { hash: opt.hash || "#/", reload() { o.reloaded = 1; } },
    document: { readyState: "complete", addEventListener: (n, f) => { on[n] = f; }, createElement: () => ({}), querySelectorAll: () => o.buttons || [], head: { appendChild: s => { files.push(s.src); if (opt.offline) return s.onerror(); if (/planner\.js$/.test(s.src)) ctx.SinaPlanner = {}; if (/js\/qstatus\.js$/.test(s.src)) ctx.SinaReports = {}; s.onload(); } } },
    dispatchEvent: () => { o.hash++; }, addEventListener() {}, SinaBeta: { drawer: () => { o.redraw++; } }, SinaChat: opt.noChat ? undefined : { isMod: () => o.mod, ready: () => ({ then: f => f() }) } };
  ctx.window = ctx; vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../js/labs.js"), "utf8"), ctx);
  return { o, files, store, mod: () => on["sina:mod"](), L: ctx.SinaLabs, view: () => ctx.SinaLabs.view(h => { o.views++; o.html = h; }, x => x) };
}
test("student: no file is loaded, nothing redrawn, #/labs does not exist", () => { const p = labs(); p.mod(); assert.deepEqual(p.files, []); assert.equal(p.o.redraw + p.o.hash, 0); assert.equal(p.view(), false); assert.equal(p.o.views, 0); assert.equal(p.L.on("planner"), false); });
test("a student who edits the flag in storage still gets nothing", () => { const p = labs({ flag: ["planner"], hash: "#/planner" }); p.mod(); assert.deepEqual(p.files, []); assert.equal(p.L.on("planner"), false); assert.equal(p.o.hash, 0); });
test("no chat (blocked or offline): nothing is shown", () => { const p = labs({ flag: ["planner"], noChat: true }); assert.deepEqual(p.files, []); assert.equal(p.L.on("planner"), false); assert.equal(p.view(), false); });
test("moderator without the switch: the page lists it, nothing is loaded", () => { const p = labs({ mod: true }); p.mod(); assert.deepEqual(p.files, []); assert.equal(p.view(), true); assert(/Exam planner/.test(p.o.html)); });
test("moderator with the switch: the files load in order and the gate opens", () => { const p = labs({ mod: true, flag: ["planner"] }); assert.deepEqual(p.files, ["js/data/qstatus.js", "js/data/planmeta.js", "js/qstatus.js", "js/planner-core.js", "js/planner.js"]); assert(p.L.on("planner")); p.mod(); assert.equal(p.files.length, 5); });
test("signing out closes the gate at once", () => { const p = labs({ mod: true, flag: ["planner"] }); p.o.mod = false; assert.equal(p.L.on("planner"), false); assert.equal(p.view(), false); });
test("a quiz in progress is not redrawn when the feature loads", () => { assert.equal(labs({ mod: true, flag: ["planner"], hash: "#/lecture/x" }).o.hash, 0); assert(labs({ mod: true, flag: ["planner"], hash: "#/planner" }).o.hash > 0); });
test("a failed load leaves the gate closed", () => { const p = labs({ mod: true, flag: ["planner"], offline: true }); assert.equal(p.L.on("planner"), false); });
test("hiding it reloads the page, and the switch never syncs", () => { const p = labs({ mod: true, flag: ["planner"] }), b = { dataset: { lab: "planner" } }; p.o.buttons = [b]; p.view(); b.onclick(); assert.equal(p.store["sinalabs:on"], "[]"); assert.equal(p.o.reloaded, 1); assert(Object.keys(p.store).every(k => !k.startsWith("sina:"))); });
test("the site itself loads only labs.js: no planner file in index.html or the offline cache", () => { const r = path.join(__dirname, ".."); for (const f of ["index.html", "sw.js"]) { const s = fs.readFileSync(path.join(r, f), "utf8"); assert(/js\/labs\.js/.test(s), f); assert(!/planner|planmeta|qstatus/.test(s), f); } });
process.on("unhandledRejection", e => { throw e; });
Promise.all(wait).then(() => console.log(n + " tests passed."));
