/* Generated from src/boot.ts by build/build.mjs. Edit the TypeScript, not this file. */
"use strict";
(() => {
  // <define:__APP__>
  var define_APP_default = ["js/min/fsrs.js?v=334178b6", "js/min/wardle.js?v=3498d01a", "js/min/stats.js?v=c1e45de4", "js/min/smart-beta.js?v=417b1e37", "js/min/reason.js?v=8f0235be", "js/min/tour.js?v=21ea8d80", "js/min/community.js?v=5dcce0e5", "js/min/vbank.js?v=599295d8", "js/min/friends.js?v=da581dc9", "js/min/labs.js?v=9128e241", "js/min/app.js?v=a7125c23", "js/min/define.js?v=c11a51ce", "js/vendor/gsap.min.js?v=3d1bea37", "js/vendor/lenis.min.js?v=cf441c9c", "js/min/motion.js?v=7924f024"];

  // src/boot.ts
  var S = window.SINA = window.SINA || {};
  S.lectures = S.lectures || {};
  S.hl = S.hl || {};
  S.loadedSubjects = S.loadedSubjects || {};
  var box = document.getElementById("boot");
  var bar = document.getElementById("boot-ecg");
  var pct = document.getElementById("boot-pct");
  var total = 1;
  var got = 0;
  var shown = false;
  var showT = setTimeout(() => {
    shown = true;
    if (box) box.hidden = false;
  }, 180);
  var showBox = () => {
    if (box) {
      box.hidden = false;
      box.classList.remove("out");
    }
  };
  var ael = window.addEventListener;
  window.addEventListener = function(type, fn) {
    if (type === "load" && document.readyState === "complete") {
      setTimeout(() => typeof fn === "function" ? fn.call(window, new Event("load")) : fn.handleEvent(new Event("load")), 0);
      return;
    }
    return ael.apply(window, arguments);
  };
  function progress(n) {
    got += n;
    const p = Math.min(1, got / total);
    if (bar) bar.style.strokeDashoffset = String(1 - p);
    if (pct) pct.textContent = Math.round(p * 100) + "%";
  }
  function getJSON(url, opts) {
    return fetch(url, opts).then((r) => {
      if (!r.ok) throw new Error(url + " " + r.status);
      if (!r.body || !window.TextDecoder) return r.text().then((t) => {
        progress(t.length);
        return JSON.parse(t);
      });
      const rd = r.body.getReader(), dec = new TextDecoder(), parts = [];
      const pump = () => rd.read().then((x) => {
        if (x.done) {
          parts.push(dec.decode());
          return JSON.parse(parts.join(""));
        }
        progress(x.value.length);
        parts.push(dec.decode(x.value, { stream: true }));
        return pump();
      });
      return pump();
    });
  }
  function readProgram() {
    try {
      const v = localStorage.getItem("sina:program");
      return v ? JSON.parse(v) : null;
    } catch (e) {
      return null;
    }
  }
  function merge(o) {
    const T = S;
    Object.keys(o).forEach((k) => {
      const v = o[k];
      if (k === "lectures" || k === "hl") {
        const dst = T[k];
        for (const i in v) dst[i] = v[i];
      } else if (Array.isArray(T[k]) && Array.isArray(v)) T[k] = T[k].concat(v);
      else if (T[k] && typeof T[k] === "object" && v && typeof v === "object" && !Array.isArray(v)) {
        const dst = T[k];
        for (const j in v) dst[j] = v[j];
      } else T[k] = v;
    });
  }
  function linkPaperQs() {
    S.paperQs = S.paperQs || {};
    (S.papers || []).forEach((p) => {
      if (p._qs && p.questions && !S.paperQs[p.id]) S.paperQs[p.id] = p.questions;
    });
  }
  function runScripts(list) {
    return list.reduce((p, src) => p.then(() => new Promise((ok) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.onload = () => ok();
      s.onerror = () => {
        console.error("Sina could not load " + src);
        ok();
      };
      document.body.appendChild(s);
    })), Promise.resolve());
  }
  var HEAVY = /^#\/(midterm|prep|mocks|progress|mistakes|saved|weak|review|find|practice\/?$|practice$|smart|planner|labs|resume|reminders|papers|paper|pastmix|casebank)(\/|$)/;
  var heavy = (h) => HEAVY.test(h) && !/^#\/practice\/[^/]+/.test(h);
  function needFor(M, h) {
    let m;
    if ((m = /^#\/lecture\/([^/?]+)/.exec(h)) && M.lec[m[1]]) return M.lec[m[1]][0];
    if ((m = /^#\/find\/[qc]\/([^/?]+)/.exec(h)) && M.lec[m[1]]) return M.lec[m[1]][0];
    if ((m = /^#\/(?:subject|practice)\/([^/?]+)/.exec(h)) && M.packs[m[1]]) return m[1];
    if ((m = /^#\/paper\/([^/?]+)/.exec(h)) && M.paper && M.paper[m[1]] && M.packs[M.paper[m[1]]]) return M.paper[m[1]];
    return null;
  }
  function extra() {
    try {
      return JSON.parse(sessionStorage.getItem("sina:extraSubs") || "[]");
    } catch (e) {
      return [];
    }
  }
  function wanted(M) {
    let prog = readProgram(), m;
    const subs = {}, h = location.hash;
    if (!prog || !M.programs[prog]) {
      if ((m = /^#\/year\/([^/]+)/.exec(h)) && M.programs[m[1]]) prog = m[1];
    }
    S.program = prog;
    if (heavy(h)) (M.programs[prog || ""] || []).forEach((s) => {
      subs[s] = 1;
    });
    const need = needFor(M, h);
    if (need) subs[need] = 1;
    extra().forEach((s) => {
      subs[s] = 1;
    });
    if (M.packs.misc) subs.misc = 1;
    S.loadedSubjects = subs;
    return Object.keys(subs).filter((s) => M.packs[s]);
  }
  function yearMissing() {
    const M = S.manifest;
    if (!M) return [];
    return (M.programs[S.program || ""] || []).filter((s) => M.packs[s] && !S.loadedSubjects[s]);
  }
  var yearP = null;
  function loadYear() {
    if (yearP) return yearP;
    const M = S.manifest, miss = yearMissing();
    if (!miss.length) {
      S.yearReady = true;
      return yearP = Promise.resolve();
    }
    yearP = Promise.all(miss.map((s) => getJSON(M.packs[s].f).then((d) => [s, d]))).then((all) => {
      all.forEach(([s, d]) => {
        S.loadedSubjects[s] = 1;
        merge(d);
      });
      linkPaperQs();
      S.yearReady = true;
      try {
        if (window.SinaBeta && window.SinaBeta.reindex) window.SinaBeta.reindex();
        if (S._reasonReset) S._reasonReset();
      } catch (e) {
      }
      document.dispatchEvent(new CustomEvent("sina:data"));
    });
    return yearP;
  }
  S.whenYear = loadYear;
  S.loadSubjects = function(ids) {
    const M = S.manifest;
    if (!M) return Promise.resolve();
    const miss = ids.filter((s) => M.packs[s] && !S.loadedSubjects[s]);
    if (!miss.length) return Promise.resolve();
    return Promise.all(miss.map((s) => getJSON(M.packs[s].f).then((d) => [s, d]))).then((all) => {
      all.forEach(([s, d]) => {
        S.loadedSubjects[s] = 1;
        merge(d);
      });
      linkPaperQs();
      try {
        if (window.SinaBeta && window.SinaBeta.reindex) window.SinaBeta.reindex();
      } catch (e) {
      }
      document.dispatchEvent(new CustomEvent("sina:data"));
    });
  };
  function stubs(M) {
    Object.keys(M.lec).forEach((id) => {
      if (!S.lectures[id]) S.lectures[id] = { title: M.lec[id][1], subject: M.lec[id][0], mcqs: [], cards: [], summary: [], _stub: true };
    });
  }
  var waiting = false;
  window.addEventListener("hashchange", (e) => {
    if (waiting) {
      e.stopImmediatePropagation();
      return;
    }
    if (S.manifest && heavy(location.hash) && !S.yearReady) {
      e.stopImmediatePropagation();
      waiting = true;
      const t = setTimeout(showBox, 150);
      const done = () => {
        clearTimeout(t);
        waiting = false;
        if (box) box.hidden = true;
      };
      loadYear().then(() => {
        done();
        window.dispatchEvent(new HashChangeEvent("hashchange"));
      }, done);
      return;
    }
    const M = S.manifest, need = M && needFor(M, location.hash);
    if (!need || S.loadedSubjects[need]) return;
    e.stopImmediatePropagation();
    const x = extra();
    if (x.indexOf(need) < 0) x.push(need);
    try {
      sessionStorage.setItem("sina:extraSubs", JSON.stringify(x));
    } catch (er) {
    }
    showBox();
    location.reload();
  });
  function fail(e) {
    clearTimeout(showT);
    if (box) {
      box.hidden = false;
      box.innerHTML = '<p class="boot-err">Sina could not load. Check your connection, then <a href="">try again</a>.</p>';
    }
    console.error(e);
  }
  var unhide = () => document.documentElement.classList.remove("sina-partial");
  function finishYear() {
    const home = !location.hash.replace(/^#\/?$/, "");
    const busy = document.querySelector(".is-open, .rdlg, #welcome:not([hidden])") || document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if (home && busy) {
      window.addEventListener("hashchange", () => {
        setTimeout(unhide, 0);
      }, { once: true });
      return;
    }
    if (home) {
      const y = window.scrollY;
      window.dispatchEvent(new HashChangeEvent("hashchange"));
      window.scrollTo(0, y);
    }
    unhide();
  }
  getJSON("data/manifest.json", { cache: "no-cache" }).then((M) => {
    S.manifest = M;
    const files = [M.core].concat(wanted(M).map((s) => M.packs[s]));
    total = files.reduce((a, f) => a + f.b, 0) || 1;
    got = 0;
    return Promise.all(files.map((f) => getJSON(f.f))).then((all) => {
      all.forEach(merge);
      stubs(M);
      linkPaperQs();
      if (window.caches) caches.open("sina-data").then((c) => {
        const keep = {};
        files.concat(Object.keys(M.packs).map((s) => M.packs[s])).forEach((f) => {
          keep[f.f] = 1;
        });
        return c.keys().then((ks) => ks.forEach((r) => {
          const p = new URL(r.url).pathname.replace(/^.*?\/data\//, "data/");
          if (/^data\/(core|p\/)/.test(p) && !keep[p]) c.delete(r);
        }));
      }).catch(() => {
      });
    });
  }).then(() => runScripts(define_APP_default)).then(() => {
    clearTimeout(showT);
    if (box) {
      if (shown) {
        box.classList.add("out");
        setTimeout(() => {
          box.hidden = true;
        }, 350);
      } else box.hidden = true;
    }
    S.yearReady = !yearMissing().length;
    if (!S.yearReady) document.documentElement.classList.add("sina-partial");
    const later = window.requestIdleCallback || ((f) => setTimeout(f, 300));
    later(() => {
      loadYear().then(finishYear).catch((e) => console.error(e));
    });
    const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function(k, v) {
      set.call(this, k, v);
      if (this !== window.localStorage || k !== "sina:program") return;
      let id = null;
      try {
        id = JSON.parse(v);
      } catch (e) {
      }
      const M = S.manifest;
      if (M && id && M.programs[id] && id !== S.program) {
        S.program = id;
        S.yearReady = false;
        yearP = null;
        document.documentElement.classList.add("sina-partial");
        loadYear().then(finishYear);
      }
    };
  }).catch(fail);
})();
