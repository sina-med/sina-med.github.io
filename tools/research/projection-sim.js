/* Stress simulations of the planner scoring, behind the critique report. Run: node tools/research/projection-sim.js */
const P = require("./projection-v01.js"), D = P.DAY, T = Date.UTC(2026, 0, 1);
let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647, q = (a, p) => a.sort((x, y) => x - y)[Math.floor(a.length * p)];
const base = Object.assign({}, P.C), rule = (w, cap) => Object.assign(P.C, base, { S_WRONG: w, S_MAX: cap });
const gen = (p, n, days) => Array.from({ length: n }, (_, i) => ({ t: T + i * days * D / n, k: "" + i, l: "a", ok: r() < p ? 1 : 0 }));
const judge = (a, days, gap, total) => P.topic(a, { total: total || 300, now: T + days * D, exam: T + (days + gap) * D });
const pc = x => Math.round(x * 100);
console.log("1. median [10..90] projection, 60 answers over 20 days");
for (const [name, w, cap] of [["reset", 0, 1e12], ["halve", .5, 1e12], ["halve+60", .5, 60], ["halve+90", .5, 90], ["halve+180", .5, 180], ["halve+365", .5, 365]]) {
  rule(w, cap);
  for (const p of [.6, .7, .8, .9]) console.log("  " + name, "p=" + p, [10, 30, 90].map(g => { const v = []; for (let k = 0; k < 1000; k++) v.push(judge(gen(p, 60, 20), 20, g).proj); return g + "d " + pc(q(v, .5)) + " [" + pc(q(v, .1)) + ".." + pc(q(v, .9)) + "]"; }).join("  "));
}
rule(.5, 180);
console.log("2. share labelled ready with an exam tomorrow (no forgetting simulated)");
for (const p of [.6, .7, .75, .8, .85, .9]) console.log("  true " + p, [20, 40, 100].map(n => { let c = 0; for (let k = 0; k < 4000; k++) if (judge(gen(p, n, 10), 10, 1).state === "ready") c++; return "n=" + n + " " + pc(c / 4000) + "%"; }).join("  "));
console.log("3. order: 16 of 20 right, misses first or last");
const ord = first => Array.from({ length: 20 }, (_, i) => ({ t: T + i * 60000, k: "" + i, l: "a", ok: (first ? i >= 4 : i < 16) ? 1 : 0 }));
for (const f of [true, false]) { const t = judge(ord(f), 0.1, 10); console.log("  misses " + (f ? "first" : "last"), "acc", pc(t.acc), "S", t.S.toFixed(1), "proj 10d", pc(t.proj)); }
console.log("4. massed: 20 right in one hour, or 1 a day for 20 days (exam 30 days after the last)");
const mk = step => Array.from({ length: 20 }, (_, i) => ({ t: T + i * step, k: "" + i, l: "a", ok: 1 }));
for (const [n, st] of [["1 hour", 180000], ["20 days", D]]) { const a = mk(st), l = a[19].t, t = P.topic(a, { total: 300, now: l, exam: l + 30 * D }); console.log("  " + n, "S", Math.round(t.S), "proj", pc(t.proj)); }
console.log("5. coverage: 20 right of a 200-question lecture, exam tomorrow");
{ const t = judge(mk(180000), 0.1, 1, 200); console.log("  state", t.state, "coverage", pc(t.cov)); }
console.log("6. guessing: knows k of the material, guesses 1 in 4 otherwise");
for (const k of [.5, .6, .7, .733]) console.log("  knows", k, "expected accuracy", pc(k + (1 - k) / 4));
console.log("7. answers in a row needed to reach the cap from the start:", Math.ceil(Math.log(180 / 7) / Math.log(1.5)));
console.log("8. prune: 3100 first answers, then the 1st question again the next day");
{ const a = Array.from({ length: 3100 }, (_, i) => ({ t: T + i * 1000, k: "" + i, l: "a", ok: 1 })); const p = P.prune(a).concat({ t: T + D, k: "0", l: "a", ok: 1 }); const m = P.markFresh(p); console.log("  next-day repeat treated as fresh:", m[m.length - 1].fresh); }
console.log("9. longest exam gap (days) at which 80% is possible at the cap:", [.85, .9, .95, 1].map(p => p + ": " + Math.floor(180 * Math.log(p / .8))).join("  "));
console.log("10. cap 180: sensitivity to S_START (p=.8, 20 answers, 10 days)");
for (const st of [3, 7, 14]) { rule(.5, 180); P.C.S_START = st; const v = []; for (let k = 0; k < 2000; k++) v.push(judge(gen(.8, 20, 10), 10, 10).proj); console.log("  start", st, "median", pc(q(v, .5)), "10th", pc(q(v, .1))); }
