/* Sina anonymous answer statistics.
   - Counts quiz answers per question so bad questions can be found and fixed: answered, answered correctly, which option.
   - Sends no name, account, email or time of day. Each answer carries only: seconds spent on the question, where it was
     answered (lecture quiz, mixed quiz, smart quiz, mock exam, past paper), a rough accuracy band (low, middle, high)
     worked out on this device from the student's earlier first attempts in the same lecture, and a random device code.
   - The device code is 8 random letters and digits made on this device, new every semester (Sept-Jan, Feb-Aug). It only
     groups answers from the same device, so each question's real difficulty can be measured. It is never shown, and it is
     kept under "sinastats:" so it never syncs to an account: one student on two devices counts as two.
   - Shown to the student once as a notice at the top of their first quiz; can be turned off in Settings at any time.
   - Nothing is sent before the notice has been shown, and nothing is ever sent after "Turn off".
   - Keys used on this device start with "sinastats:"; the account sync only reads keys starting with "sina:", so they never sync.
   - Remove the <script src="js/stats.js"> line from index.html to switch the whole feature off. */
(function () {
  "use strict";
  var COLLECT = "https://script.google.com/macros/s/AKfycbzFMN4nrsiMRy8oT8Y_Gdn-8FrNp1p9gQJQTlniiKsN40XrCSigz9JUtQpHTkVixj6U/exec";
  var PREF = "sinastats:pref", SEEN = "sinastats:seen", OUT = "sinastats:out", MAX_OUT = 500;

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  /* pref: null = notice not shown yet (nothing collected), "shown" = notice shown but not answered (collecting),
     "on" = OK tapped, "off" = turned off (never collect) */
  function pref() { return get(PREF); }
  /* only the real site sends answers; staging and local copies send nothing unless "sinastats:test" is "1" on that device */
  function liveSite() { try { return location.hostname === "sina-med.github.io" || get("sinastats:test") === "1"; } catch (e) { return false; } }
  function collecting() { var p = pref(); return !!COLLECT && liveSite() && (p === "shown" || p === "on"); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- answers -> anonymous counts ---------- */
  var index = {};
  function lectureIndex(lid) {
    if (index[lid]) return index[lid];
    var L = window.SINA && SINA.lectures && SINA.lectures[lid], H = window.SinaBeta, m = {};
    if (!L || !H || !H.qKey) return null;
    (L.mcqs || []).forEach(function (q) { m[H.qKey(q)] = q; });
    return (index[lid] = m);
  }
  function lecOf(id) {
    id = String(id || "");
    var m = /^mix:([^:+]+):/.exec(id);
    if (m) return m[1];
    return /^(mix:|mistakes|saved|weak|paper)/.test(id) ? null : id || null;
  }
  function readOut() { try { return JSON.parse(get(OUT) || "[]") || []; } catch (e) { return []; } }
  function writeOut(list) { if (list.length) set(OUT, JSON.stringify(list.slice(-MAX_OUT))); else { try { localStorage.removeItem(OUT); } catch (e) {} } }
  function seenSet() { try { return JSON.parse(get(SEEN) || "{}") || {}; } catch (e) { return {}; } }
  /* accuracy band per lecture, from first attempts on this device only: null until 10 answers, then 0 low (under 50%), 1 middle, 2 high (80% and over) */
  var ACC = "sinastats:acc";
  function accAll() { try { return JSON.parse(get(ACC) || "{}") || {}; } catch (e) { return {}; } }
  function band(lid) { var a = accAll()[lid]; if (!a || a[0] < 10) return null; var r = a[1] / a[0]; return r < 0.5 ? 0 : r < 0.8 ? 1 : 2; }
  function accAdd(lid, ok) { var all = accAll(), a = all[lid] || [0, 0]; a[0]++; if (ok) a[1]++; all[lid] = a; set(ACC, JSON.stringify(all)); }
  /* "mix" only when the quiz draws from two or more lectures; one lecture picked on the subject page counts as "lec" */
  function modeOf(id) { id = String(id || ""); return /^mock:/.test(id) ? "mock" : /:smart$/.test(id) ? "smart" : /^mix:[^:]*\+/.test(id) ? "mix" : "lec"; }

  /* the site version (the hash on boot.js), so answers sent by an old copy of the site can be told apart */
  var SV = null;
  function siteVersion() {
    if (SV !== null) return SV;
    SV = "";
    try { var sc = document.querySelector('script[src*="boot.js?v="]'); var m = sc && /boot\.js\?v=([0-9a-f]{8})/.exec(sc.getAttribute("src")); if (m) SV = m[1]; } catch (e) {}
    return SV;
  }
  /* the random device code, new each semester */
  var DEV = "sinastats:dev";
  function semester() { var d = new Date(), y = d.getUTCFullYear(), m = d.getUTCMonth() + 1; return m >= 9 ? y + "a" : m === 1 ? (y - 1) + "a" : y + "s"; }
  function devCode() {
    var cur = null; try { cur = JSON.parse(get(DEV) || "null"); } catch (e) {}
    if (cur && cur.s === semester() && /^[0-9a-z]{8}$/.test(cur.id)) return cur.id;
    var c = "abcdefghijklmnopqrstuvwxyz0123456789", id = "", r = new Uint8Array(8);
    try { crypto.getRandomValues(r); } catch (e) { for (var j = 0; j < 8; j++) r[j] = Math.floor(Math.random() * 256); }
    for (var i = 0; i < 8; i++) id += c.charAt(r[i] % 36);
    set(DEV, JSON.stringify({ id: id, s: semester() }));
    return id;
  }

  /* past-paper questions by key, with their paper; the lecture comes from SINA.paperLec when the question is linked to one */
  var pidx = null;
  function paperIndex() {
    if (pidx) return pidx;
    var H = window.SinaBeta, P = window.SINA && SINA.papers; if (!H || !P) return {};
    pidx = {};
    P.forEach(function (x) { (x.questions || []).forEach(function (q) { var k = H.qKey(q); if (!pidx[k]) pidx[k] = { q: q, pid: x.id }; }); });
    return pidx;
  }

  document.addEventListener("sina:answer", function (e) {
    var d = e.detail || {};
    if (d.skipped) return;
    record(d.q || {}, d.chosen || [], !!d.ok, d.lec, +d.ms || 0);
  });
  /* mock exams and timed past papers: every answered question counts when the exam is submitted */
  document.addEventListener("sina:examend", function (e) {
    var d = e.detail || {};
    if (!d.sel || !d.qs) return;
    d.qs.forEach(function (q, k) { if (d.sel[k] && d.sel[k].length) record(q, d.sel[k], !!(d.oks && d.oks[k]), d.lec, 0, d.paper ? "paper" : null); });
    send(false);
  });

  function record(q, chosenShown, ok, lecId, ms, modeForce) {
    if (!collecting() || !q.options) return;
    var H = window.SinaBeta; if (!H) return;
    var k = q._k || H.qKey(q), lid = q._smartLec || q._lid || lecOf(lecId), idx = lid && lectureIndex(lid), orig = idx && idx[k], mode = modeForce || modeOf(lecId);
    if (!orig) {   /* not in the lecture bank: a past-paper question, counted under its lecture, or under its paper when it has none */
      var pp = paperIndex()[k];
      if (!pp) return;
      orig = pp.q; lid = (SINA.paperLec || {})[k] || pp.pid;
      if (mode !== "mock") mode = "paper";
    }
    if (!lid || !/^[a-z0-9-]{3,60}$/.test(lid) || !/^[0-9a-z]{1,10}$/.test(k)) return;
    var d = { chosen: chosenShown, ok: ok, ms: ms };
    var chosen = (d.chosen || []).map(function (i) { return orig.options.indexOf(q.options[i]); }).filter(function (i) { return i >= 0; });
    if (!chosen.length) return;
    /* first attempt on this device: counts that approximate "how many different students" (kept only on this device) */
    /* first attempt: not seen on this device, and not in the student's synced answer history (another device, or storage wiped by Safari) */
    var seen = seenSet(), sk = lid + "|" + k, pa = window.SinaPrevAsked || {}, before = pa[k] !== undefined && pa[k] !== null, first = seen[sk] || before ? 0 : 1;
    if (first) { seen[sk] = 1; set(SEEN, JSON.stringify(seen)); }
    var item = { l: lid, k: k, f: first, ok: d.ok ? 1 : 0, c: chosen.slice(0, 8), n: orig.options.length, d: devCode() };
    var sv = siteVersion(); if (sv) item.s = sv;
    /* extra fields are optional: anything odd here is skipped, never the answer itself */
    try {
      var secs = Math.round((+d.ms || 0) / 1000);
      if (secs > 0) item.t = Math.min(secs, 600);
      item.m = mode;
      var b = band(lid); if (b !== null) item.b = b;
      if (first) accAdd(lid, !!d.ok);   /* the band uses earlier answers only, so it is read before this one is added */
    } catch (err) {}
    var list = readOut();
    list.push(item);
    writeOut(list);
    if (list.length >= 30) send(false);
  }

  /* items leave the queue BEFORE sending, so a page-hide beacon and a normal send can never send the same answer twice */
  var sending = false;
  function send(beacon) {
    if (!collecting() || sending) return;
    var list = readOut(); if (!list.length) return;
    var batch = list.slice(0, 100), rest = list.slice(100), body = JSON.stringify({ v: 2, items: batch });
    writeOut(rest);
    if (beacon && navigator.sendBeacon) {
      var ok = false; try { ok = navigator.sendBeacon(COLLECT, new Blob([body], { type: "text/plain" })); } catch (err) {}
      if (!ok) writeOut(batch.concat(readOut()));
      return;
    }
    if (!window.fetch) { writeOut(batch.concat(readOut())); return; }
    sending = true;
    fetch(COLLECT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: body })
      .then(function () { sending = false; if (readOut().length) setTimeout(function () { send(false); }, 1500); },
            function () { sending = false; writeOut(batch.concat(readOut())); });
  }
  document.addEventListener("sina:quizend", function () { send(false); });
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") send(true); });
  setTimeout(function () { send(false); }, 5000);

  /* ---------- one-time notice at the top of the first quiz ---------- */
  function css() {
    if (document.getElementById("sst-css")) return;
    var s = document.createElement("style"); s.id = "sst-css";
    s.textContent = ".sst-line{margin:1rem 0 0;font-size:.82rem;color:var(--muted)}.sst-line .linkbtn{font-size:inherit}" + ".sst-note{box-sizing:border-box;border:1px solid var(--line-strong,rgba(127,127,127,.4));border-radius:12px;padding:.8rem 1rem;margin:0 0 1rem;background:var(--surface,transparent)}" +
      ".sst-note p{margin:.35rem 0}.sst-note .row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}" +
      ".settings-menu button.sst-item{align-items:flex-start;flex-wrap:nowrap}.sst-item .sst-main{flex:1;display:block;width:13rem}" +
      ".sst-item .sst-lbl{display:block}.sst-item .sst-desc{display:block;margin-top:.15rem;font-size:.78rem;font-weight:400;opacity:.75;line-height:1.3}" +
      ".sst-item .sst-state{font-size:.8rem;font-weight:700;white-space:nowrap;margin-left:.4rem}";
    document.head.appendChild(s);
  }
  function showNotice() {
    if (!COLLECT) return;
    var p = pref();
    if (p === "on" || p === "off") return;
    var bar = document.querySelector("#app .qbar");
    if (!bar || document.getElementById("sst-note")) return;
    var panel = bar.parentNode;
    if (!panel || !panel.parentNode) return;
    css();
    /* one quiet line under the first quiz, shown once */
    var box = document.createElement("p"); box.id = "sst-note"; box.className = "sst-line"; box.setAttribute("role", "note");
    box.innerHTML = 'Sina counts answers anonymously to fix bad questions. <button type="button" class="linkbtn" data-sst="off">Turn off</button>';
    panel.parentNode.insertBefore(box, panel.nextSibling);
    if (p === null) set(PREF, "shown");
    box.querySelector("[data-sst]").onclick = function () { setPref("off"); box.textContent = "Turned off. You can turn it back on in Customize."; };
  }
  function setPref(v) {
    set(PREF, v);
    if (v === "off") { try { localStorage.removeItem(OUT); } catch (e) {} }
    renderSetting();
  }

  /* ---------- Settings switch ---------- */
  function renderSetting() {
    /* the switch lives on the Customize page, under Privacy */
    var box = document.getElementById("cz-stats");
    if (!box) return;
    if (!COLLECT) { var sec = document.getElementById("cz-priv"); if (sec) sec.remove(); return; }
    var on = pref() !== "off";
    var tr = window.SinaT || function (k) { return { "cz.stats": "Anonymous answer statistics", "cz.stats.d": "Helps fix bad questions by counting which options people pick. No name, account or email." }[k]; };
    box.innerHTML = '<div class="cz-row"><span class="cz-l" id="lb-sst">' + esc(tr("cz.stats")) + '<small>' + esc(tr("cz.stats.d")) + '</small></span>' +
      '<button type="button" role="switch" class="cz-sw" id="sst-setting" aria-checked="' + on + '" aria-labelledby="lb-sst"><i></i></button></div>';
    box.querySelector("#sst-setting").addEventListener("click", function () { setPref(pref() !== "off" ? "off" : "on"); var n = document.getElementById("sst-note"); if (n) n.remove(); });
  }

  new MutationObserver(function () { showNotice(); }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", renderSetting); else renderSetting();

  window.SinaStats = { renderSetting: renderSetting, _debug: { devCode: devCode, semester: semester, paperIndex: paperIndex, band: band, modeOf: modeOf, pref: pref, collecting: collecting, readOut: readOut, send: send, setPref: setPref, config: function () { return COLLECT; }, setCollect: function (u) { COLLECT = u; } } };
})();
