/* Clinical case bank: after a student answers a vignette, show how the promo answered it.
   Each student's FIRST answer to a vignette adds 1 to vstats/<vignette id>/<option>, where <option> is the option's
   index in the stored data (the order on screen is shuffled). Counts only, no names or ids are stored.
   Needs the vstats rule in community/database.rules.json. Without Firebase, nothing shows. */
(function () {
  "use strict";
  var S = window.SINA || {}, MIN = 5;
  function get(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function find(id) { return (S.vbank || []).filter(function (c) { return c.id === id; })[0]; }
  function safe(id) { return /^[a-z0-9-]{3,80}$/.test(id); }

  function paint(q, counts) {
    var stored = find(q.case.id); if (!stored || !counts) return;
    var orig = stored.qs[0].options, tot = 0;
    Object.keys(counts).forEach(function (k) { tot += +counts[k] || 0; });
    var fb = document.getElementById("fb"), st = document.querySelector(".case-stem");
    if (!fb || !st || st.textContent !== q.case.stem) return;   /* the student already moved on */
    var old = document.querySelector(".vb-peer"); if (old) old.remove();
    var box = document.createElement("div"); box.className = "vb-peer";
    if (tot < MIN) { box.textContent = "How the promo answered appears once " + MIN + " students have answered this case."; fb.insertBefore(box, fb.firstChild); return; }
    document.querySelectorAll(".opt").forEach(function (b) {
      var shown = q.options[+b.getAttribute("data-n")], j = orig.indexOf(shown); if (j < 0) return;
      var pc = Math.round((+counts[j] || 0) / tot * 100), t = b.querySelector(".opt-peer");
      if (!t) { t = document.createElement("span"); t.className = "opt-peer"; b.appendChild(t); }
      t.textContent = pc + "%";
      b.style.setProperty("--peer", pc + "%");
    });
    box.textContent = "Percentages show how " + tot + " students in the promo answered this case the first time.";
    fb.insertBefore(box, fb.firstChild);
  }

  document.addEventListener("sina:answer", function (e) {
    var d = e.detail || {}, q = d.q; if (!q || !q.case || !q.case.v || !safe(q.case.id) || !window.SinaFB || !SinaFB.on()) return;
    var id = q.case.id, done = get("sina:vbpeer", {}), stored = find(id); if (!stored) return;
    var first = !done[id] && !d.skipped && d.chosen && d.chosen.length;
    SinaFB.ready().then(function (x) {
      var ref = x.db.ref("vstats/" + id), job = Promise.resolve();
      if (first) {
        done[id] = 1; put("sina:vbpeer", done);
        var orig = stored.qs[0].options;
        job = Promise.all(d.chosen.map(function (n) {
          var j = orig.indexOf(q.options[n]); if (j < 0) return null;
          return ref.child(String(j)).transaction(function (v) { return (v || 0) + 1; });
        }));
      }
      return job.then(function () { return ref.once("value"); }).then(function (snap) { paint(q, snap.val() || {}); });
    }).catch(function () {});
  });
})();
