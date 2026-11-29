  /* ---------- generic labelled figure (schematic, drawn for this site) ---------- */
  function figArrow(a) {
    var sx = a.t[0] + a.d[0], sy = a.t[1] + a.d[1];
    var dx = a.t[0] - sx, dy = a.t[1] - sy, len = Math.sqrt(dx * dx + dy * dy) || 1;
    var ux = dx / len, uy = dy / len, gap = a.gap || 10;
    var ex = a.t[0] - ux * gap, ey = a.t[1] - uy * gap;
    var px = -uy, py = ux, hl = 13, hw = 6.5;
    var bx = ex - ux * hl, by = ey - uy * hl;
    return '<path class="arrow-halo" d="M ' + sx + " " + sy + " L " + bx + " " + by + '"/><path class="arrow-line" d="M ' + sx + " " + sy + " L " + bx + " " + by + '"/><polygon class="arrow-head" points="' + ex + "," + ey + " " + (bx + px * hw) + "," + (by + py * hw) + " " + (bx - px * hw) + "," + (by - py * hw) + '"/>';
  }
  /* wide box diagrams scroll sideways on phones: bring the target box into view */
  function centerTarget(root) {
    (root || document).querySelectorAll(".diagram-box").forEach(function (b) {
      var t = b.querySelector(".fpart.hl"); if (!t || b.scrollWidth <= b.clientWidth) return;
      var br = b.getBoundingClientRect(), tr = t.getBoundingClientRect();
      b.scrollLeft += (tr.left + tr.width / 2) - (br.left + br.width / 2);
    });    (root || document).querySelectorAll(".occ-scroll").forEach(function (b) {
      var t = b.querySelector(".otile.q"); if (!t || b.scrollWidth <= b.clientWidth) return;
      requestAnimationFrame(function () { var br = b.getBoundingClientRect(), tr = t.getBoundingClientRect(); b.scrollLeft += (tr.left + tr.width / 2) - (br.left + br.width / 2); });
    });
  }
  /* real anatomy pictures (js/data/photos.js): arrow on the structure for questions, numbered markers for the Visual tab */
  function photoFor(lid, target) { var ph = S.photos && S.photos[lid]; return ph && (!target || ph.pts[target]) ? ph : null; }
  function photoQ(lid, target) {
    var ph = photoFor(lid, target); if (!ph) return "";
    var p = ph.pts[target], X = p[0] * ph.w / 100, Y = p[1] * ph.h / 100, cx = ph.w / 2, cy = ph.h / 2;
    var dx = X - cx, dy = Y - cy, L = Math.sqrt(dx * dx + dy * dy) || 1, len = Math.max(ph.w, ph.h) * 0.13;
    var ux = L > 5 ? dx / L : -0.7, uy = L > 5 ? dy / L : -0.7;
    var tx = X + ux * len, ty = Y + uy * len;
    if (tx < 8 || tx > ph.w - 8 || ty < 8 || ty > ph.h - 8) { ux = -ux; uy = -uy; tx = X + ux * len; ty = Y + uy * len; }
    var gap = Math.max(ph.w, ph.h) * 0.012, hx = X + ux * gap, hy = Y + uy * gap, sw = Math.max(ph.w, ph.h) / 180;
    var hl = sw * 4.2, hw = sw * 2.6, bx = hx + ux * hl, by = hy + uy * hl, px = -uy, py = ux;
    var head = hx + "," + hy + " " + (bx + px * hw) + "," + (by + py * hw) + " " + (bx - px * hw) + "," + (by - py * hw);
    var arrow = '<line x1="' + tx + '" y1="' + ty + '" x2="' + bx + '" y2="' + by + '" class="pa-o" stroke-width="' + sw * 2.4 + '"/><polygon points="' + head + '" class="pa-o" stroke-width="' + sw * 1.4 + '"/>' +
      '<line x1="' + tx + '" y1="' + ty + '" x2="' + bx + '" y2="' + by + '" class="pa" stroke-width="' + sw + '"/><polygon points="' + head + '" class="pa-f"/>';
    return '<figure class="photo-q"><div class="photo-wrap"><img src="' + esc(ph.src) + '" alt="Anatomy picture with an arrow" width="' + ph.w + '" height="' + ph.h + '"><svg viewBox="0 0 ' + ph.w + " " + ph.h + '" aria-hidden="true">' + arrow + "</svg></div><figcaption>" + esc(ph.credit) + "</figcaption></figure>";
  }
  function photoLabelled(lid, fig) {
    var ph = photoFor(lid); if (!ph) return "";
    var ids = Object.keys(fig.parts).filter(function (id) { return ph.pts[id]; }), r = Math.max(ph.w, ph.h) / 60;
    var marks = ids.map(function (id, n) { var p = ph.pts[id], X = p[0] * ph.w / 100, Y = p[1] * ph.h / 100;
      return '<circle cx="' + X + '" cy="' + Y + '" r="' + r + '" class="pm"/><text x="' + X + '" y="' + (Y + r * 0.42) + '" font-size="' + r * 1.25 + '" class="pmt">' + (n + 1) + "</text>"; }).join("");
    return '<figure class="photo-q"><div class="photo-wrap"><img src="' + esc(ph.src) + '" alt="Labelled anatomy picture" width="' + ph.w + '" height="' + ph.h + '"><svg viewBox="0 0 ' + ph.w + " " + ph.h + '" aria-hidden="true">' + marks + "</svg></div><figcaption>" + esc(ph.credit) + "</figcaption></figure>" +
      '<ol class="photo-legend">' + ids.map(function (id) { return "<li>" + esc([].concat(fig.parts[id].label || id).join(" ")) + "</li>"; }).join("") + "</ol>";
  }
  function isBoxFig(fig) { var ks = Object.keys(fig.parts || {}); return ks.length > 0 && ks.every(function (id) { return /^\s*<rect/.test(fig.parts[id].shape || ""); }); }
  function figQText(q, fig) { if (q.chart && q.chart.ask) return q.chart.ask; return q.target && fig && isBoxFig(fig) && /at the arrow\?$/.test(q.q) ? "Which element belongs in the box marked \u201c?\u201d?" : String(q.q).replace(/\s*\(choose all\)\s*$/i, ""); }
  function figureSVG(fig, cfg) {
    cfg = cfg || {};
    var quiz = cfg.mode === "quiz", uid = cfg.uid || "f";
    /* box diagrams (flowcharts, timelines): in a quiz, show every label except the target, which shows "?" */
    var boxes = quiz && isBoxFig(fig);
    var out = '<svg class="fig-svg' + (quiz ? " quiz" : "") + (isBoxFig(fig) ? " boxfig" : "") + '" viewBox="' + fig.viewBox + '" role="img" aria-label="' + esc(fig.alt || "Schematic diagram") + '">';
    out += fig.base || "";
    Object.keys(fig.parts).forEach(function (id) {
      var pt = fig.parts[id];
      var on = quiz && cfg.target === id;
      out += '<g class="fpart' + (on ? " hl" : "") + '" data-id="' + id + '">' + (pt.shape || "") + "</g>";
    });
    if (!quiz || boxes) {
      Object.keys(fig.parts).forEach(function (id) {
        var pt = fig.parts[id];
        if (boxes && id === cfg.target) { out += '<text class="flbl qmark" x="' + pt.lx + '" y="' + (pt.ly + (Array.isArray(pt.label) && pt.label.length > 1 ? 8 : 0)) + '" text-anchor="' + (pt.anchor || "middle") + '">?</text>'; return; }
        if (!pt.label) return;
        if (pt.lead) out += '<path class="guide" d="M ' + pt.lead.map(function (q) { return q[0] + " " + q[1]; }).join(" L ") + '"/>';
        (Array.isArray(pt.label) ? pt.label : [pt.label]).forEach(function (line, i) {
          out += '<text class="flbl" x="' + pt.lx + '" y="' + (pt.ly + i * 16) + '" text-anchor="' + (pt.anchor || "middle") + '">' + esc(line) + "</text>";
        });
      });
    }
    if (quiz && !boxes) {
      ((fig.arrows && fig.arrows[cfg.target]) || []).forEach(function (a) { out += figArrow(a); });
    }
    return out + "</svg>";
  }

  /* ---------- views ---------- */
  function setView(html, title) {
    app.innerHTML = html;
    app.classList.remove("page-in"); void app.offsetWidth; app.classList.add("page-in");
    document.title = (title ? title + " | " : "") + "Sina";
    window.scrollTo(0, 0);
    var h = app.querySelector("h1"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }

  function appsHTML() {
    var list = S.usefulApps || []; if (!list.length) return "";
    return '<ul class="apps-grid">' + list.map(function (a) {
      var mono = esc(a.name.charAt(0));
      return '<li class="app-card"><div class="app-top"><span class="app-icon" aria-hidden="true"><span class="mono">' + mono + '</span>' +
        (a.domain ? '<img alt="" loading="lazy" src="https://www.google.com/s2/favicons?domain=' + esc(a.domain) + '&sz=64" onerror="this.remove()">' : "") + "</span>" +
        '<span class="app-head"><span class="app-name">' + esc(a.name) + '</span><span class="app-kind">' + esc(a.kind || "") + "</span></span></div>" +
        '<p class="app-desc">' + esc(a.desc) + "</p>" +
        '<div class="app-plat">' + (a.platforms || []).map(function (p) { return '<span class="chip">' + esc(p) + "</span>"; }).join("") + "</div>" +
        '<div class="app-actions">' + a.links.map(function (l, n) { return '<a class="btn' + (n === 0 ? " primary" : "") + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>"; }).join("") + "</div></li>";
    }).join("") + "</ul>";
  }
  function appsView() {
    setView('<div class="wrap wide"><p class="crumbs"><a href="#/">Home</a> / Useful apps</p><h1>Useful apps and resources</h1><p class="meta">Apps and websites recommended for medical students. They open in a new tab.</p>' + appsHTML() + "</div>", "Useful apps");
  }

  /* ---------- USMLE prep ---------- */
  function usmleView() {
    var U = S.usmle || { sections: [] };
    var COST = { "Free": "free", "Free trial": "trial", "Paid": "paid" };
    var html = '<div class="wrap wide"><p class="crumbs"><a href="#/">Home</a> / USMLE prep</p><h1>USMLE Step 1 prep</h1>' +
      '<p class="lede">Resources for students preparing for the USMLE Step 1 alongside the medical school curriculum. Start with the free ones; the paid ones are listed so you know what people mean when they mention them.</p>';
    html += '<div class="usmle-drive usmle-ak"><div><h2>AnKing Step 1</h2><p>All AnKing Step 1 flashcards as MCQs or Anki flashcards, with pictures.<br>Needs password.</p></div><a class="btn primary" href="#/anking">Open</a></div>';
    if (U.drive) html += '<div class="usmle-drive"><div><h2>Shared PDF folder</h2><p>High-yield PDFs and documents collected for the promo, all in one Google Drive folder. New files are added regularly.</p></div><a class="btn primary" href="' + esc(U.drive) + '" target="_blank" rel="noopener">Open the Drive folder</a></div>';
    U.sections.forEach(function (sec) {
      html += "<h2>" + esc(sec.title) + '</h2><ul class="apps-grid">' + sec.items.map(function (a) {
        return '<li class="app-card"><div class="app-top"><span class="app-icon" aria-hidden="true"><span class="mono">' + esc(a.name.charAt(0)) + '</span>' +
          (a.domain ? '<img alt="" loading="lazy" src="https://www.google.com/s2/favicons?domain=' + esc(a.domain) + '&sz=64" onerror="this.remove()">' : "") + "</span>" +
          '<span class="app-head"><span class="app-name">' + esc(a.name) + '</span><span class="app-kind">' + esc(a.kind || "") + "</span></span></div>" +
          '<div class="app-plat"><span class="chip cost-' + (COST[a.cost] || "paid") + '">' + esc(a.cost) + "</span></div>" +
          '<p class="app-desc">' + esc(a.desc) + "</p>" +
          '<div class="app-actions">' + a.links.map(function (l, n) { return '<a class="btn' + (n === 0 ? " primary" : "") + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>"; }).join("") + "</div></li>";
      }).join("") + "</ul>";
    });
    html += '<p class="src" style="margin-top:1.6rem">Links open the official sites in a new tab. Suggestions for this page are welcome through the feedback form.</p>';
    setView(html + "</div>", "USMLE prep");
  }

