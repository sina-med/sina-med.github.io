/* Exam planner tests. Run from the site folder: node tools/test-planner.js */
const P = require("../js/planner-core.js"), assert = require("assert"), D = P.DAY, T0 = Date.UTC(2026, 0, 1);
let n = 0; const test = (name, f) => { f(); n++; console.log("ok  " + name); };
const R = (i, day, ok, o) => Object.assign({ t: T0 + day * D, k: "q" + i, l: "a", ok: ok ? 1 : 0, c: ok ? [] : [0], ms: 20000 }, o);
const top = (recs, now, exam, o) => P.topic(recs, Object.assign({ total: 60, now: T0 + now * D, exam: exam == null ? null : T0 + exam * D }, o));
const near = (a, b) => assert(Math.abs(a - b) < 1e-9, a + " vs " + b);
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const fill = (c, f) => Array.from({ length: c }, (_, i) => f(i));

test("accuracy: 14-day half-life", () => near(top([R(1, 0, 0), R(2, 14, 1)], 14, 20).acc, 1 / 1.5));
test("decay: R = exp(-dt/S), S grows x1.5", () => { const t = top([R(1, 0, 1)], 0, 10); near(t.S, P.C.S_START * 1.5); near(t.proj, Math.exp(-10 / t.S)); });
test("a fresh wrong answer halves S", () => near(top([R(1, 0, 1), R(2, 0, 1), R(3, 0, 0)], 0, 5).S, P.C.S_START * 1.5 * 1.5 / 2));
test("S never falls below the minimum", () => near(top(fill(8, i => R(i, 0, 0)), 0, 5).S, P.C.S_MIN));
test("one miss does not collapse a strong student", () => { const g = fill(40, i => R(i, 0, i % 10 ? 1 : 0)); assert(top(g, 0, 10).proj - top(g.concat(R(99, 0, 0)), 0, 10).proj < 0.1); });
test("a repeat within 20 hours changes neither accuracy nor stability", () => {
  const a = top([R(1, 0, 0)], 1, 5), b = top([R(1, 0, 0), R(1, 0.5, 1)], 1, 5); near(a.acc, b.acc); near(a.S, b.S); near(a.proj, b.proj);
});
test("a repeat after 5 days is not fresh, after 21 days it is", () => {
  assert.equal(top([R(1, 0, 1), R(1, 5, 1)], 5, 9).n, 1); assert.equal(top([R(1, 0, 1), R(1, 21, 1)], 21, 30).n, 2);
});
test("S never rises above the cap", () => near(top(fill(40, i => R(i, 0, 1)), 0, 10).S, 180));
test("a well-practised lecture fades without review", () => {
  const g = fill(60, i => R(i, i / 3, i % 10 ? 1 : 0)), at = d => top(g, 20 + d, null).proj;
  assert(at(30) < at(0) - 0.1); assert(at(90) < at(30) - 0.1); assert(at(365) < 0.2);
  assert(top(g, 20, 110).proj < 0.7);
});
test("variant group members share freshness", () => assert.equal(top([R(1, 0, 1, { g: "x" }), R(2, 1, 1, { g: "x" })], 2, 9).n, 1));
test("a correct fresh answer raises projected accuracy", () => { const b = [R(1, 0, 1), R(2, 0, 0)]; assert(top(b.concat(R(3, 1, 1)), 1, 10).proj > top(b, 1, 10).proj); });
test("time without review lowers it", () => {
  const r = [R(1, 0, 1), R(2, 0, 1)];
  assert(top(r, 9, null).proj < top(r, 1, null).proj); assert(top(r, 9, 30).current < top(r, 1, 30).current);
  assert(top([R(1, 0, 1)], 10, 20).proj < top([R(1, 8, 1)], 10, 20).proj);
});
test("a topic counts from 20 fresh answers, or all of a smaller lecture", () => {
  const r = fill(20, i => R(i, 0, 1));
  assert(!top(r.slice(0, 19), 0, 1).counts); assert(top(r, 0, 1).counts); assert(top(r.slice(0, 12), 0, 1, { total: 12 }).counts);
});
test("explain-it counts 30%, only once done", () => { const r = [R(1, 0, 1)], a = top(r, 0, 1), b = top(r, 0, 1, { explain: { g: "missed", t: 1 } }); near(a.readiness, a.proj); near(b.readiness, 0.7 * b.proj); });
test("same wrong option twice is a misconception", () => assert.deepEqual(top([R(1, 0, 0, { c: [2] }), R(1, 3, 0, { c: [2] })], 4, 9).misc, ["q1#2"]));
test("priority multiplies gap, importance, scope, frequency", () => near(P.priority({ proj: 0.3 }, { core: 1, scope: 1, freq: 0.5 }), 0.5 * 2 * 1.5 * 1.5));
test("no priority at 80%", () => near(P.priority({ proj: 0.85 }, { core: 1 }), 0));
test("stuck topics drop in priority", () => assert(P.priority({ proj: 0.3, stuck: true }, {}) < P.priority({ proj: 0.3 }, {})));
test("stuck: many minutes and no gain", () => {
  const t = top(fill(20, i => R(i, 0, i % 2)), 1, 9, { minutes: [{ d: Math.floor(T0 / D), m: 120 }] }); assert(t.stuck);
  assert(!top(fill(20, i => R(i, 0, i % 2)), 1, 9, { minutes: [{ d: Math.floor(T0 / D), m: 20 }] }).stuck);
});
test("a weak prerequisite gets a bonus", () => { const l = P.prereqBonus([{ id: "a", t: { proj: 0.2 }, p: 1 }, { id: "b", t: { proj: 0.5 }, p: 0.3 }], { a: ["b"] }); near(l[1].p, 0.55); });
test("weekly minutes: proportional, a floor for each weak topic, total kept", () => {
  const s = P.split([{ id: "a", t: { proj: 0 }, p: 3 }, { id: "b", t: { proj: 0 }, p: 1 }, { id: "c", t: { proj: 0.9 }, p: 0 }], 100);
  near(s.a, 70); near(s.b, 30); near(s.c, 0);
  const m = P.split(fill(40, i => ({ id: "t" + i, t: { proj: 0 }, p: 1 })), 100);
  near(Object.values(m).reduce((x, y) => x + y), 100); assert(Object.values(m).every(x => x > 0));
});
test("the idle timer stops at 3 minutes", () => {
  const t = P.timer(); t.touch(0); t.tick(0, true); let s = 0; for (let i = 1; i <= 60; i++) s += t.tick(i * 10000, true); near(s, 180000);
  t.touch(600000); near(t.tick(610000, true), 10000);
});
test("inactive time (flashcards, summaries) adds no hours", () => { const t = P.timer(); let s = 0; for (let i = 0; i < 60; i++) { t.touch(i * 1000); s += t.tick(i * 1000, false); } near(s, 0); });
test("a frozen tab counts 3 minutes at most", () => { const t = P.timer(); t.touch(0); t.tick(0, true); near(t.tick(7200000, true), 180000); });
test("session: 20 + 15, no question twice, none from the last 21 days, midterm block in scope, interleaved", () => {
  const mk = (id, scope) => ({ id, scope, p: 1, t: top([], 0, 5), qs: fill(30, i => ({ k: id + i })) }), l = [mk("a", true), mk("b", true), mk("c", false)];
  const s = P.session(l, { a0: T0 - D }, T0), ks = s.mid.concat(s.gap).map(x => x.q.k);
  assert.equal(s.mid.length, 20); assert.equal(s.gap.length, 15); assert.equal(new Set(ks).size, 35); assert(!ks.includes("a0")); assert(s.mid.every(x => x.id !== "c"));
  for (let i = 1; i < 20; i++) assert(s.mid[i].id !== s.mid[i - 1].id);
});
test("a question answered 21+ days ago can come back", () => {
  const l = [{ id: "a", scope: false, p: 1, t: top([], 0, 5), qs: [{ k: "x" }] }];
  assert.equal(P.session(l, { x: T0 - 22 * D }, T0).gap.length, 1); assert.equal(P.session(l, { x: T0 - 3 * D }, T0).gap.length, 0);
});
test("difficulty: up after 3 right, down after a miss", () => {
  const lv = x => x;
  assert.deepEqual(P.adapt([0, 2, 1], [true, true, true], lv), [2, 1, 0]); assert.deepEqual(P.adapt([2, 0, 1], [true, false], lv), [0, 1, 2]); assert.deepEqual(P.adapt([0, 2], [true, true], lv), [0, 2]);
});
test("over the cap, repeats are dropped before fresh answers", () => {
  const p = P.prune(fill(3000, i => R(i, 0, 1)).concat(fill(50, i => R(i, 1, 1)))); assert.equal(p.length, 3000); assert(p.every(x => x.t === T0));
});

/* reported question: run the real js/qstatus.js against a tiny bank */
function statusPage(status, stored) {
  const vm = require("vm"), fs = require("fs"), path = require("path"), on = {}, store = Object.assign({}, stored);
  const q = t => ({ q: t, options: ["a", "b"], answer: 0, why: "old" });
  const ctx = { SINA: { lectures: { l: { mcqs: [q("one"), q("two")] } }, papers: [{ questions: [q("one")] }], qStatus: status || {} },
    document: { addEventListener: (n, f) => { on[n] = f; } }, localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; } } };
  ctx.window = ctx; vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../js/qstatus.js"), "utf8"), ctx);
  return { S: ctx.SINA, on, store, key: ctx.SinaQStatus.key(q("one")) };
}
test("a reported question is suspended immediately, also in papers", () => {
  const p = statusPage(); p.on["sina:report"]({ detail: { k: p.key } });
  assert.deepEqual(Array.from(p.S.lectures.l.mcqs, x => x.q), ["two"]); assert.equal(p.S.papers[0].questions.length, 0); assert(Object.keys(p.store).every(k => k.startsWith("sinaplan:")));
});
test("a cleared report comes back, a later report does not", () => {
  const k = statusPage().key, run = t => statusPage({ cleared: { [k]: 100 } }, { "sinaplan:rep": JSON.stringify({ [k]: t }) }).S.lectures.l.mcqs.length;
  assert.equal(run(50), 2); assert.equal(run(150), 1);
});
test("global suspension hides, a checked explanation replaces", () => {
  const k = statusPage().key; assert.equal(statusPage({ suspended: { [k]: 1 } }).S.lectures.l.mcqs.length, 1);
  assert.equal(statusPage({ fixed: { [k]: { why: "new" } } }).S.lectures.l.mcqs[0].why, "new");
});
test("a simulated student reaches 80% when there is time, judged on exam day", () => {
  const sim = days => { let hit = 0; for (let run = 0; run < 300; run++) { let recs = [], id = 0, p = 0.5;
    for (let d = 0; d <= days; d += 3) { for (let i = 0; i < 12; i++) recs.push(R(id++, d, rnd() < p, { t: T0 + d * D + i * 60000 })); p = Math.min(0.97, p + 0.03); }
    if (top(recs, days, days, { total: 400 }).proj >= 0.8) hit++; } return hit / 300; };
  const long = sim(60), short = sim(6); console.log("      60 days: " + Math.round(long * 100) + "%, 6 days: " + Math.round(short * 100) + "% of simulated students ready on exam day");
  assert(long >= 0.8); assert(short < long);
});
/* how far one unlucky answer moves the projection, printed for reference */
{ const good = fill(40, i => R(i, 0, i % 10 ? 1 : 0)), miss = good.concat(R(99, 0, 0));
  console.log("note 90% student, exam in 10 days: projected " + Math.round(top(good, 0, 10).proj * 100) + "%, after one more miss " + Math.round(top(miss, 0, 10).proj * 100) + "%"); }
console.log(n + " tests passed.");
