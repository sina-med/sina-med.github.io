  /* ---------- reference pictures: a small carousel, broken pictures drop out ---------- */

  /* Source slides: Drive preview can fail on big or heavy files (often PowerPoints),
     so every Drive source also gets a direct download link. */
  function driveId(u) { var m = /drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]{20,})/.exec(u || ""); return m ? m[1] : ""; }
  /* One "Download lecture" button instead of the long source line. The professor's name
     (taken from the source note) sits beside it in small text. */
  function lecturer(lec) {
    var m = /\(([^()]*)\)\s*$/.exec(lec.sourceFile || "");
    if (!m) return "";
    var p = m[1].split(/,\s*/).filter(function (x) { return /^(Prof|Pr|Dr)\b/.test(x); });
    return p.join(", ");
  }
  function sourceLine(lec) {
    var who = lecturer(lec);
    var id = driveId(lec.sourceUrl), ppt = /\.pptx?\b/i.test(lec.sourceFile || "");
    if (!id && !lec.sourcePdf) return who ? '<p class="meta">' + esc(who) + "</p>" : "";
    if (lec.sourcePdf) ppt = false;
    var fname = (lectureTitle(lec.id) || lec.title || "lecture").replace(/[\\/:*?"<>|]+/g, "") + ".pdf";
    return '<p class="srcline"><a class="dlbtn" href="' + (lec.sourcePdf ? esc(lec.sourcePdf) : "https://drive.google.com/uc?export=download&amp;id=" + esc(id)) + '"' + (lec.sourcePdf ? ' data-pdf="' + esc(lec.sourcePdf) + '" data-name="' + esc(fname) + '" download="' + esc(fname) + '"' : ' target="_blank" rel="noopener"') + ' title="' + esc(lec.sourceFile || "") + '">' +
      '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/></svg>' +
      "Download lecture" + (ppt ? " (PowerPoint)" : "") + "</a>" + (who ? '<span class="srcwho">' + esc(who) + "</span>" : "") + "</p>";
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-pdf]"); if (!a || !window.fetch || !window.Blob) return;
    e.preventDefault(); if (a.dataset.busy) return;
    var lab = a.lastChild, old = lab && lab.nodeType === 3 ? lab.nodeValue : null; a.dataset.busy = "1";
    function say(t) { if (old !== null) lab.nodeValue = t; }
    function done() { delete a.dataset.busy; if (old !== null) lab.nodeValue = old; }
    say("Preparing the PDF…");
    fetch(a.dataset.pdf).then(function (r) { if (!r.ok) throw new Error("net"); return r.blob(); }).then(function (b) {
      var name = a.dataset.name || "lecture.pdf", file = null;
      try { file = new File([b], name, { type: "application/pdf" }); } catch (err) {}
      var touch = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) || /Android/.test(navigator.userAgent);
      if (touch && file && navigator.canShare && navigator.canShare({ files: [file] })) {
        return navigator.share({ files: [file] }).catch(function (err) { if (!err || err.name !== "AbortError") throw err; });
      }
      var u = URL.createObjectURL(b), l = document.createElement("a"); l.href = u; l.download = name; document.body.appendChild(l); l.click(); l.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
    }).then(done, function () { done(); window.open(a.getAttribute("href"), "_blank"); });
  });
  function galleryImages(v) { return (v.images && v.images.length ? v.images : (v.image ? [v.image] : [])).filter(function (im) { return im && im.src; }); }
  function galleryHTML(v) {
    var ims = galleryImages(v); if (!ims.length) return "";
    return "<h2 style='margin-top:0'>Reference pictures</h2><div class='gallery' data-ims='" + esc(JSON.stringify(ims)).replace(/'/g, "&#39;") + "'></div>";
  }
  function commonsPage(src) { var m = /Special:FilePath\/([^?]+)/.exec(src); return m ? "https://commons.wikimedia.org/wiki/File:" + m[1] : src; }
  function wireGallery(root) {
    root.querySelectorAll(".gallery").forEach(function (g) {
      if (g.dataset.wired) return; g.dataset.wired = "1";
      var ims = JSON.parse(g.getAttribute("data-ims").replace(/&#39;/g, "'")), i = 0, x0 = null;
      function draw() {
        if (!ims.length) { g.innerHTML = "<p class='src'>The pictures could not load. They need an internet connection.</p>"; return; }
        if (i >= ims.length) i = 0;
        var im = ims[i], many = ims.length > 1;
        g.innerHTML = "<figure class='fig gfig'><div class='gstage'>" +
          (many ? "<button type='button' class='gnav prev' aria-label='Previous picture'>&#8249;</button>" : "") +
          "<img src='" + esc(im.src) + "' alt='" + esc(im.alt || im.caption || "") + "'>" +
          (many ? "<button type='button' class='gnav next' aria-label='Next picture'>&#8250;</button>" : "") +
          "</div><figcaption>" + (many ? "<span class='gcount'>" + (i + 1) + " / " + ims.length + "</span>" : "") + esc(im.caption || "") +
          " <a href='" + esc(commonsPage(im.src)) + "' target='_blank' rel='noopener'>Full size</a>" + (im.credit ? "<span class='gcredit'>" + esc(im.credit) + "</span>" : "") + "</figcaption>" +
          (many ? "<div class='gdots' role='group' aria-label='Choose a picture'>" + ims.map(function (m, n) { return "<button type='button' data-n='" + n + "' aria-label='Picture " + (n + 1) + ": " + esc(m.caption || "") + "' aria-pressed='" + (n === i) + "'></button>"; }).join("") + "</div>" : "") +
          "</figure>";
        var img = g.querySelector("img");
        img.addEventListener("error", function () { ims.splice(i, 1); draw(); });
        var pv = g.querySelector(".prev"), nx = g.querySelector(".next");
        if (pv) pv.addEventListener("click", function () { go(-1); });
        if (nx) nx.addEventListener("click", function () { go(1); });
        g.querySelectorAll(".gdots button").forEach(function (b) { b.addEventListener("click", function () { i = +b.dataset.n; draw(); }); });
      }
      function go(d) { i = (i + d + ims.length) % ims.length; draw(); var b = g.querySelector(d < 0 ? ".prev" : ".next"); if (b) b.focus(); }
      g.addEventListener("keydown", function (e) { if (ims.length < 2) return; if (e.key === "ArrowLeft") go(-1); else if (e.key === "ArrowRight") go(1); });
      g.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
      g.addEventListener("touchend", function (e) { if (x0 === null || ims.length < 2) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1); x0 = null; });
      draw();
    });
  }

  /* mind map: root + colour-coded branches; nodes are "text" or ["text", [children]] */
  function mmNode(n, depth) {
    var label = Array.isArray(n) ? n[0] : n, kids = Array.isArray(n) ? (n[1] || []) : [];
    if (!kids.length) return '<li class="mm-leaf">' + esc(label) + "</li>";
    return '<li class="mm-sub"><button type="button" class="mm-tog" aria-expanded="false"><span class="mm-caret" aria-hidden="true"></span>' + esc(label) +
      '</button><ul class="mm-kids" hidden>' + kids.map(function (k) { return mmNode(k, depth + 1); }).join("") + "</ul></li>";
  }
  function mindmapHTML(mm) {
    if (!mm || !mm.branches) return "";
    return '<h2 style="margin-top:0">Mind map</h2><p class="meta">The whole lecture at a glance. Tap a branch to open it.</p>' +
      '<div class="mm"><div class="mm-tools"><button type="button" class="btn mm-all" data-open="1">Expand all</button><button type="button" class="btn mm-all" data-open="0">Collapse all</button></div>' +
      '<div class="mm-root">' + esc(mm.root) + '</div><div class="mm-branches">' +
      mm.branches.map(function (b, i) {
        var label = Array.isArray(b) ? b[0] : b, kids = Array.isArray(b) ? (b[1] || []) : [];
        return '<div class="mm-branch" style="--mmc:var(--mm' + (i % 6 + 1) + ')"><button type="button" class="mm-head mm-tog" aria-expanded="false"><span class="mm-caret" aria-hidden="true"></span>' + esc(label) +
          (kids.length ? '<span class="mm-n">' + kids.length + "</span>" : "") + '</button><ul class="mm-kids" hidden>' + kids.map(function (k) { return mmNode(k, 1); }).join("") + "</ul></div>";
      }).join("") + "</div></div>";
  }
  function wireMindmap(p) {
    function set(btn, open) { btn.setAttribute("aria-expanded", String(open)); var ul = btn.nextElementSibling; if (ul) ul.hidden = !open; }
    p.querySelectorAll(".mm-tog").forEach(function (b) { b.addEventListener("click", function () { set(b, b.getAttribute("aria-expanded") !== "true"); }); });
    p.querySelectorAll(".mm-all").forEach(function (b) { b.addEventListener("click", function () { var o = b.dataset.open === "1"; p.querySelectorAll(".mm-tog").forEach(function (t) { set(t, o); }); }); });
  }


  /* ---------- mind map: radial map (M1) and focus cards (M3) ---------- */
  function mmFlat(n) { if (!Array.isArray(n)) return String(n); var k = (n[1] || []).map(mmFlat); return n[0] + (k.length ? ": " + k.join("; ") : ""); }
  function mmData(mm) { return { root: mm.root, b: (mm.branches || []).map(function (b) { return Array.isArray(b) ? [b[0], (b[1] || []).map(mmFlat)] : [b, []]; }) }; }
  function mmRadialSVG(d) {
    var W = 1080, H = 660, cx = W / 2, cy = H / 2, n = d.b.length, s = '<svg class="mm-radial" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Mind map: ' + esc(d.root) + '">';
    d.b.forEach(function (b, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n, bx = cx + Math.cos(a) * 175, by = cy + Math.sin(a) * 150, col = "var(--mm" + (i % 6 + 1) + ")";
      s += '<g class="mmr-br" data-i="' + i + '"><path class="mmr-bl" style="stroke:' + col + '" d="M' + cx + " " + cy + " Q" + (cx + Math.cos(a) * 80) + " " + (cy + Math.sin(a) * 90) + " " + bx + " " + by + '"/>';
      var m = b[1].length;
      b[1].forEach(function (l, j) {
        var aa = a + (m > 1 ? (j - (m - 1) / 2) * 0.88 / (m - 1) * 1.6 : 0), lx = cx + Math.cos(aa) * 290, ly = cy + Math.sin(aa) * 265, right = Math.cos(aa) > 0.05, left = Math.cos(aa) < -0.05;
        var txt = l.length > 32 ? l.slice(0, 31) + "…" : l;
        s += '<g class="mmr-leaf"><title>' + esc(l) + '</title><path class="mmr-ll" style="stroke:' + col + '" d="M' + bx + " " + by + " Q" + (bx + (lx - bx) * 0.5) + " " + by + " " + lx + " " + ly + '"/><circle cx="' + lx + '" cy="' + ly + '" r="3.5" style="fill:' + col + '"/><text class="mmr-lt" x="' + (lx + (right ? 7 : left ? -7 : 0)) + '" y="' + (ly + 4) + '" text-anchor="' + (right ? "start" : left ? "end" : "middle") + '">' + esc(txt) + "</text></g>";
      });
      var tw = Math.min(260, b[0].length * 7.6 + 28);
      s += '<rect x="' + (bx - tw / 2) + '" y="' + (by - 17) + '" width="' + tw + '" height="34" rx="17" class="mmr-bn" style="stroke:' + col + '"/><text class="mmr-bt" x="' + bx + '" y="' + (by + 5) + '" text-anchor="middle">' + esc(b[0].length > 32 ? b[0].slice(0, 31) + "…" : b[0]) + "</text></g>";
    });
    var words = d.root.split(" "), l1 = "", l2 = "", pm = /^(.*?)\s*\((.*)\)\s*$/.exec(d.root);
    if (pm && pm[1].length <= 28) { l1 = pm[1]; l2 = pm[2]; }
    else words.forEach(function (w) { if ((l1 + " " + w).trim().length <= 24 && !l2) l1 = (l1 + " " + w).trim(); else l2 = (l2 + " " + w).trim(); });
    if (l2.length > 28) l2 = l2.slice(0, 27) + "…";
    s += '<rect class="mmr-root" x="' + (cx - 135) + '" y="' + (cy - 32) + '" width="270" height="64" rx="32"/><text class="mmr-rt" x="' + cx + '" y="' + (cy + (l2 ? -4 : 6)) + '" text-anchor="middle">' + esc(l1) + "</text>" + (l2 ? '<text class="mmr-rt2" x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle">' + esc(l2) + "</text>" : "");
    return s + "</svg>";
  }
  function mindmap2HTML(mm) {
    if (!mm || !mm.branches) return "";
    var d = mmData(mm), total = d.b.reduce(function (a, b) { return a + b[1].length; }, 0), view = store.get("sina:mmView", window.innerWidth < 700 ? "cards" : "map");
    return '<h2 style="margin-top:0">Mind map</h2><div class="mm2" data-view="' + view + '"><div class="mm2-bar"><div class="lang-tog" role="group" aria-label="Mind map view"><button type="button" data-v="map" aria-pressed="' + (view === "map") + '">Map</button><button type="button" data-v="cards" aria-pressed="' + (view === "cards") + '">Cards</button></div><button type="button" class="tg mm2-test" aria-pressed="false">Test me</button></div>' +
      '<div class="mm2-map"><div class="mm2-scroll">' + mmRadialSVG(d) + '</div><p class="mm2-hint">Tap a branch to focus it and read its details below.</p><div class="mm2-focus"></div></div>' +
      '<div class="mm2-cards"><div class="mm2-hero"><b>' + esc(d.root) + "</b><span>" + d.b.length + " branches · " + total + ' details</span></div><div class="mm2-chips">' +
      d.b.map(function (b, i) { return '<button type="button" class="mm2-chip" style="--cc:var(--mm' + (i % 6 + 1) + ')" data-i="' + i + '">' + esc(b[0]) + "</button>"; }).join("") + '</div><div class="mm2-leaves"></div><p class="mm2-prog"></p></div></div>';
  }
  function wireMindmap2(p, mm) {
    var box = p.querySelector(".mm2"); if (!box) return;
    var d = mmData(mm), cur = 0, rec = false, shown = {}, total = d.b.reduce(function (a, b) { return a + b[1].length; }, 0);
    var leaves = box.querySelector(".mm2-leaves"), chips = box.querySelectorAll(".mm2-chip"), prog = box.querySelector(".mm2-prog"), focus = box.querySelector(".mm2-focus");
    function cards() {
      chips.forEach(function (c, i) { c.classList.toggle("on", i === cur); });
      var b = d.b[cur]; leaves.classList.toggle("recall", rec);
      leaves.innerHTML = b[1].map(function (l, j) { var k = cur + "-" + j; return '<div class="mm2-leaf' + (shown[k] ? " shown" : "") + '" style="--cc:var(--mm' + (cur % 6 + 1) + ')" data-k="' + k + '"><span class="k">' + esc(b[0]) + " · " + (j + 1) + '</span><span class="t">' + esc(l) + "</span></div>"; }).join("") || '<p class="src">No details on this branch.</p>';
      leaves.querySelectorAll(".mm2-leaf").forEach(function (c) { c.onclick = function () { if (!rec) return; shown[c.dataset.k] = 1; c.classList.add("shown"); pg(); }; });
      pg();
    }
    function pg() { prog.textContent = rec ? Object.keys(shown).length + " of " + total + " details revealed" : ""; }
    chips.forEach(function (c) { c.onclick = function () { cur = +c.dataset.i; cards(); }; });
    var foc = -1;
    box.querySelectorAll(".mmr-br").forEach(function (g) {
      g.addEventListener("click", function () {
        var i = +g.dataset.i; foc = foc === i ? -1 : i;
        box.querySelectorAll(".mmr-br").forEach(function (h) { h.classList.toggle("dim", foc > -1 && +h.dataset.i !== foc); });
        focus.innerHTML = foc < 0 ? "" : '<div class="mm2-fhead" style="--cc:var(--mm' + (foc % 6 + 1) + ')">' + esc(d.b[foc][0]) + "</div><ul>" + d.b[foc][1].map(function (l) { return "<li" + (rec ? ' class="hid"' : "") + ">" + esc(l) + "</li>"; }).join("") + "</ul>";
        focus.querySelectorAll("li.hid").forEach(function (li) { li.onclick = function () { li.classList.remove("hid"); }; });
      });
    });
    box.querySelectorAll(".mm2-bar [data-v]").forEach(function (b) { b.onclick = function () { box.dataset.view = b.dataset.v; store.set("sina:mmView", b.dataset.v); box.querySelectorAll(".mm2-bar [data-v]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); }; });
    var t = box.querySelector(".mm2-test");
    t.onclick = function () { rec = t.getAttribute("aria-pressed") !== "true"; t.setAttribute("aria-pressed", String(rec)); shown = {}; box.classList.toggle("testing", rec); cards(); foc = -1; focus.innerHTML = ""; box.querySelectorAll(".mmr-br").forEach(function (h) { h.classList.remove("dim"); }); };
    cards();
  }
  /* ---------- pathway as a metro line (P2) ---------- */
  function metroHTML(f) {
    return '<div class="metro"><div class="metro-scroll"><div class="metro-line" style="--n:' + f.steps.length + '"><div class="metro-fill"></div>' + f.steps.map(function (st, i) { return '<button type="button" class="metro-stop" data-i="' + i + '"><i></i><span>' + esc(st.name) + "</span></button>"; }).join("") +
      '</div></div><div class="metro-det" aria-live="polite"></div><div class="metro-nav"><button type="button" class="btn" data-d="-1">&larr; Previous</button><button type="button" class="btn" data-d="1">Next &rarr;</button></div></div>';
  }
  function wireMetro(p, f) {
    var m = p.querySelector(".metro"); if (!m) return;
    var k = 0, stops = m.querySelectorAll(".metro-stop"), sc = m.querySelector(".metro-scroll"), fill = m.querySelector(".metro-fill"), det = m.querySelector(".metro-det");
    function show() {
      stops.forEach(function (s, i) { s.classList.toggle("past", i < k); s.classList.toggle("cur", i === k); });
      var a = stops[0], c = stops[k]; fill.style.width = (c.offsetLeft + c.offsetWidth / 2 - (a.offsetLeft + a.offsetWidth / 2)) + "px";
      det.innerHTML = "<small>Step " + (k + 1) + " of " + f.steps.length + "</small><h3>" + esc(f.steps[k].name) + "</h3>" + (f.steps[k].desc ? "<p>" + esc(f.steps[k].desc) + "</p>" : "");
      sc.scrollTo({ left: c.offsetLeft - sc.clientWidth / 2 + c.offsetWidth / 2, behavior: "smooth" });
      m.querySelector('[data-d="-1"]').disabled = k === 0; m.querySelector('[data-d="1"]').disabled = k === f.steps.length - 1;
    }
    stops.forEach(function (s) { s.onclick = function () { k = +s.dataset.i; show(); }; });
    m.querySelectorAll("[data-d]").forEach(function (b) { b.onclick = function () { k = Math.max(0, Math.min(f.steps.length - 1, k + +b.dataset.d)); show(); }; });
    requestAnimationFrame(show);
  }
  /* ---------- anatomy: real labelled plate with a "Hide labels" switch ---------- */
  function plateFor(lid) { var out = null; Object.keys(S.occl || {}).forEach(function (k) { if (!out && S.occl[k].lecs.indexOf(lid) > -1) out = S.occl[k]; }); return out; }
  function plateHTML(f) {
    return '<div class="plate"><div class="mm2-bar"><button type="button" class="tg plate-tog" aria-pressed="false">Hide labels</button><span class="src">Hide the labels, name each structure, then tap a tile to check it.</span></div><div class="occ"><div class="occ-scroll"><div class="occ-wrap plate-wrap" style="aspect-ratio:' + f.w + "/" + f.h + '"><img src="' + esc(f.src) + '" alt="Labelled anatomy picture" width="' + f.w + '" height="' + f.h + '" loading="lazy">' +
      f.labels.map(function (b) { return '<span class="otile ptile" style="left:' + b[0] + "%;top:" + b[1] + "%;width:" + b[2] + "%;height:" + b[3] + '%"></span>'; }).join("") + "</div></div><figcaption>" + esc(f.credit) + "</figcaption></div></div>";
  }
  function wirePlate(p) {
    var pl = p.querySelector(".plate"); if (!pl) return;
    var t = pl.querySelector(".plate-tog");
    t.onclick = function () { var on = t.getAttribute("aria-pressed") !== "true"; t.setAttribute("aria-pressed", String(on)); pl.classList.toggle("hiding", on); t.textContent = on ? "Show labels" : "Hide labels"; pl.querySelectorAll(".ptile").forEach(function (x) { x.classList.remove("peek"); }); };
    pl.querySelectorAll(".ptile").forEach(function (x) { x.addEventListener("click", function (e) { if (!pl.classList.contains("hiding")) return; e.stopPropagation(); x.classList.toggle("peek"); }); });
  }

  function visualPanel(p, lec) {
    var v = lec.visual, layer = "walls";
    var hints = { walls: "Tap a wall to see which bones form it.", margins: "Tap a green edge to see which bones form that part of the rim.", openings: "Tap a dark opening to see what passes through it.", landmarks: "Tap a dashed outline to see what it is." };
    if (!v.regions) {
      var h2 = v.model3d ? "<h2 style='margin-top:0'>3D model</h2>" + viewer3dHTML(v.models || v.model3d) : "";
      var gal = galleryHTML(v);
      if (gal) h2 = gal + h2;
      var mmh = mindmap2HTML(v.mindmap);
      if (mmh) h2 = mmh + (h2 ? h2.replace("<h2 style='margin-top:0'>", "<h2>").replace('<h2 style="margin-top:0">', "<h2>") : "");
      var plate = plateFor(lec.id), hd = function (t) { return "<h2" + (h2 ? "" : " style='margin-top:0'") + ">" + t + "</h2>"; };
      if (plate) h2 += hd("Labelled picture") + plateHTML(plate);
      else if (v.figure && photoFor(lec.id)) h2 += hd("Labelled picture") + photoLabelled(lec.id, v.figure);
      if (v.figure && lec.flow) h2 += hd("Pathway") + "<p>" + esc(v.figure.caption || lec.flow.title || "") + "</p>" + metroHTML(lec.flow);
      else if (v.figure && !plate) h2 += hd(photoFor(lec.id) ? "Schematic" : "Labelled schematic") + "<p>" + esc(v.figure.caption || "Schematic drawn for this site, not to scale.") + '</p><div class="diagram-box">' + figureSVG(v.figure, { uid: "vis" }) + "</div>";
      var mx = M3D_FOR[lec.id];
      if (mx && S.m3d) h2 = "<h2" + (h2 ? "" : " style='margin-top:0'") + ">Interactive 3D model</h2><p>Turn the model and tap any structure to see its name.</p>" +
        (mx.length > 1 ? '<div class="model-switch" role="group" aria-label="Choose a model">' + mx.map(function (m, n) { return '<button type="button" data-x3="' + m + '" aria-pressed="' + (n === 0) + '">' + esc(M3D_TITLE[m]) + "</button>"; }).join("") + "</div>" : "") +
        '<div class="m3d m3d-x"><button class="btn primary m3d-go" type="button">Load the 3D model</button></div><p class="m3d-credit">3D model: <a href="https://github.com/Z-Anatomy/Models-of-human-anatomy" target="_blank" rel="noopener">Z-Anatomy</a> (from BodyParts3D), CC BY-SA 4.0</p>' + h2;
      p.innerHTML = h2 || "<p>No visual for this lecture yet.</p>";
      if (mx && S.m3d) wireExplorer(p, mx);
      wireMedia(p); wireGallery(p); wireMindmap2(p, v.mindmap); wirePlate(p); if (lec.flow) wireMetro(p, lec.flow);
      return;
    }
    var gal0 = galleryHTML(v);
    var m3 = gal0 + (v.model3d ? "<h2" + (gal0 ? "" : " style='margin-top:0'") + ">3D model</h2>" + viewer3dHTML(v.models || v.model3d) : "") + ((gal0 || v.model3d) ? "<h2>Labelled schematic</h2>" : "");
    p.innerHTML = m3 + "<p>" + esc(v.intro) + '</p><div class="layer-switch" role="group" aria-label="Diagram layer">' + ["walls", "margins", "openings", "landmarks"].map(function (l) { return '<button data-layer="' + l + '" aria-pressed="' + (l === layer) + '">' + l.charAt(0).toUpperCase() + l.slice(1) + "</button>"; }).join("") +
      '</div><div class="diagram-box" id="dia"></div><div class="info" id="info" aria-live="polite"></div>';
    wireGallery(p);
    var dia = document.getElementById("dia"), info = document.getElementById("info");
    function drawDia() { dia.innerHTML = orbitSVG({ mode: "explore", layer: layer, uid: "vis" }); info.innerHTML = "<p>" + hints[layer] + "</p>"; wire(); }
    function select(id) {
      var r = v.regions[id]; if (!r || r.layer !== layer) return;
      dia.querySelectorAll(".sel").forEach(function (e) { e.classList.remove("sel"); });
      var el = dia.querySelector('[data-id="' + id + '"]'); if (el) { el.classList.add("sel"); el.querySelectorAll && el.querySelectorAll(".shape, line:not(.hit)").forEach(function (e) { e.classList.add("sel"); }); }
      info.innerHTML = "<h3>" + esc(r.title) + "</h3>" + r.body;
    }
    function wire() {
      dia.querySelectorAll("[data-id]").forEach(function (el) {
        var r = v.regions[el.dataset.id];
        if (r && r.layer === layer) { el.setAttribute("tabindex", "0"); el.setAttribute("role", "button"); el.setAttribute("aria-label", r.title); }
        el.addEventListener("click", function () { select(el.dataset.id); });
        el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(el.dataset.id); } });
      });
    }
    p.querySelectorAll(".layer-switch button").forEach(function (b) {
      b.addEventListener("click", function () {
        layer = b.dataset.layer;
        p.querySelectorAll(".layer-switch button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        drawDia();
      });
    });
    drawDia();
    wireMedia(p);
  }

  /* Lecture slide(s) that prove an answer: collapsed until opened, then click to see full size. */
  function qKey(q) { var t = (q.q || "") + "|" + (q.options || []).join("|"), h = 5381; for (var i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; var k = h.toString(36); return (S.qAlias && S.qAlias[k]) || k; }
  /* retries: shuffle the options so answers are read, not remembered by position */
  function shuffleQ(q) {
    if (q.options.some(function (o) { return /\b(all|none|both) of the (above|options)\b/i.test(o) || /^(both )?[A-E](, [A-E])* (and|&) [A-E]\.?$/i.test(String(o).trim()); })) return q;
    var n = q.options.length, perm = [], k;
    for (k = 0; k < n; k++) perm.push(k);
    for (var t = 0; t < 4; t++) { perm = shuffle(perm); if (perm.some(function (v, j) { return v !== j; })) break; }
    var c = {}; for (k in q) c[k] = q[k];
    var ans = q.answers || [q.answer];
    c.options = perm.map(function (j) { return q.options[j]; });
    if (q.notes) c.notes = perm.map(function (j) { return q.notes[j]; });
    if (q.miss) c.miss = perm.map(function (j) { return q.miss[j]; });
    var df = drillFollow(q); if (df) { var nf = {}; Object.keys(df).forEach(function (j) { nf[perm.indexOf(+j)] = df[j]; }); if (q.followUps) c.followUps = nf; else c.follow = nf; }
    var na = ans.map(function (a) { return perm.indexOf(a); }).sort(function (a, b) { return a - b; });
    if (q.answers) c.answers = na; else c.answer = na[0];
    c._k = q._k || qKey(q);
    return c;
  }
  function slideHL(q, s) { var m = q && S.hl && S.hl[q._k || qKey(q)]; return (m && m[s.src]) || []; }
  function slideImg(s, unit, q) {
    var hl = slideHL(q, s);
    return '<span class="slide-img">' + snakeLoader() + '<img loading="lazy" src="' + esc(s.src) + '" alt="' + esc(s.lec) + ", " + (unit || "slide") + " " + s.n + '">' +
      hl.map(function (r) { return '<i class="hl" style="left:' + r[0] + "%;top:" + r[1] + "%;width:" + r[2] + "%;height:" + r[3] + '%"></i>'; }).join("") + "</span>";
  }
  /* full-size slide viewer with a close button (phones get stuck on a bare image tab) */
  var svOpen = null;
  function closeViewer(fromPop) {
    if (!svOpen) return;
    var v = svOpen; svOpen = null; v.remove(); document.body.classList.remove("noscroll");
    if (!fromPop && history.state && history.state.sv) history.back();
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a.slide-open");
    if (!a) return;
    e.preventDefault();
    var v = document.createElement("div");
    v.className = "sviewer"; v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true"); v.setAttribute("aria-label", a.dataset.cap || "Slide");
    v.innerHTML = '<div class="sv-bar"><span>' + esc(a.dataset.cap || "") + '</span><button type="button" class="sv-x" aria-label="Close">&times;</button></div><div class="sv-scroll">' + a.innerHTML + '</div><p class="sv-tip">Tap the slide to zoom.</p>';
    document.body.appendChild(v); document.body.classList.add("noscroll"); svOpen = v;
    history.pushState({ sv: 1 }, "", location.href);
    v.querySelector(".sv-x").addEventListener("click", function () { closeViewer(false); });
    v.querySelector(".sv-x").focus();
    v.addEventListener("click", function (ev) { if (ev.target === v || ev.target.classList.contains("sv-scroll")) closeViewer(false); });
    v.querySelector(".slide-img").addEventListener("click", function () { v.classList.toggle("zoomed"); });
  });
  window.addEventListener("popstate", function () { if (svOpen) closeViewer(true); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && svOpen) closeViewer(false); });

  /* several slides behind one answer: a swipeable row with arrows and a counter, instead of a long stack */
  (function () {
    function upd(car) {
      var nav = car.nextElementSibling; if (!nav || !nav.classList.contains("sl-nav")) return;
      var n = car.children.length, i = Math.round(car.scrollLeft / Math.max(1, car.clientWidth));
      i = Math.max(0, Math.min(n - 1, i));
      nav.querySelector(".sl-pos").textContent = (i + 1) + " / " + n;
      nav.querySelector(".sl-prev").disabled = i === 0; nav.querySelector(".sl-next").disabled = i === n - 1;
    }
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest(".sl-prev, .sl-next"); if (!b) return;
      var car = b.parentNode.previousElementSibling; if (!car || !car.classList.contains("sl-car")) return;
      car.scrollBy({ left: (b.classList.contains("sl-next") ? 1 : -1) * car.clientWidth, behavior: "smooth" });
    });
    document.addEventListener("scroll", function (e) { var t = e.target; if (t && t.classList && t.classList.contains("sl-car")) upd(t); }, true);
    document.addEventListener("keydown", function (e) {
      var t = e.target; if (!t.classList || !t.classList.contains("sl-car") || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
      e.preventDefault(); t.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * t.clientWidth, behavior: "smooth" });
    });
  })();
  /* the reasoning behind the answer; questions without option notes already show it under the correct option */
  /* after answering: an openly licensed figure with an arrow on the answer, credited, tap to enlarge */
  function ansFigHTML(q) {
    var f = q.ansFig; if (!f || !f.src) return "";
    return '<figure class="ansfig"><a class="slide-open" href="' + esc(f.src) + '" data-cap="' + esc(f.cap) + '" title="Open full size"><img src="' + esc(f.src) + '" alt="' + esc("The arrow points to the " + f.cap.replace(/^The /, "").toLowerCase()) + '" loading="lazy" decoding="async"></a>' +
      '<figcaption><b>The arrow shows ' + esc("the " + f.cap.replace(/^the /i, "").charAt(0).toLowerCase() + f.cap.replace(/^the /i, "").slice(1)) + '.</b> Tap to enlarge.<span class="ansfig-cr">Image: <a href="' + esc(f.link) + '" target="_blank" rel="noopener">' + esc(f.credit) + '</a>, cropped, arrow added.</span></figcaption></figure>';
  }
  function whyHTML(q) {
    if (!q.why || !(q.notes && q.notes.some(function (x) { return x; })) || q.notes.indexOf(q.why) > -1) return linksHTML(q);
    return '<div class="q-why"><p class="q-why-h">How it works</p><p>' + esc(q.why) + "</p></div>" + linksHTML(q);
  }
  /* questions that tie this lecture to other classes: links to the lectures they draw on */
  function linksHTML(q) {
    var ls = (q.links || []).filter(function (id) { return S.lectures[id]; });
    if (!ls.length) return "";
    return '<div class="q-refs q-links"><p class="q-refs-h">Links to other classes</p><ul>' + ls.map(function (id) {
      var l = S.lectures[id], sub = (S.subjects || []).filter(function (s) { return s.id === l.subject; })[0];
      return '<li><a href="#/lecture/' + esc(id) + '">' + (sub ? esc(sub.name) + ": " : "") + esc(l.title) + "</a></li>";
    }).join("") + "</ul></div>";
  }
  /* outside sources for answers that go beyond the lecture slides */
  function refsHTML(q) {
    if (!q.refs || !q.refs.length) return "";
    return '<div class="q-refs"><p class="q-refs-h">Sources beyond the lecture</p><ul>' + q.refs.map(function (r) {
      return '<li><a href="' + esc(r.u) + '" target="_blank" rel="noopener">' + esc(r.t) + "</a></li>";
    }).join("") + "</ul></div>";
  }
  function slidesHTML(q) {
    if (!q.slides || !q.slides.length) return "";
    var groups = [];
    q.slides.forEach(function (s) { var g = groups.filter(function (x) { return x.lec === s.lec; })[0]; if (g) g.n.push(s.n); else groups.push({ lec: s.lec, n: [s.n] }); });
    var unit = q.slides[0].unit || "slide";
    var lbl = groups.map(function (g) { return g.lec + ", " + unit + (g.n.length > 1 ? "s " : " ") + g.n.join(" and "); }).join("; ");
    return '<details class="slide-ref"><summary>See the ' + unit + (q.slides.length > 1 ? "s" : "") + " that explain" + (q.slides.length > 1 ? "" : "s") + " this <span>(" + esc(lbl) + ")</span>" + (q.slides.some(function (s) { return S.slideErr && S.slideErr[s.src]; }) ? ' <em class="slide-err-tag">slide has an error</em>' : "") + "</summary>" +
      (q.slides.length > 1 ? '<div class="sl-car" tabindex="0" aria-label="Slides: swipe or use the arrows to see each one">' : "") +
      q.slides.map(function (s) {
        var err = S.slideErr && S.slideErr[s.src];
        return (q.slides.length > 1 ? '<div class="sl-item">' : "") + (err ? '<p class="slide-err"><strong>Error on this slide:</strong> ' + esc(err) + "</p>" : "") + '<figure><a class="slide-open" href="' + esc(s.src) + '" data-cap="' + esc(s.lec + ", " + unit + " " + s.n) + '" title="Open full size">' + slideImg(s, unit, q) + '</a><figcaption>' + esc(s.lec) + ", " + unit + " " + s.n + "." + (slideHL(q, s).length ? " The part in green answers the question." : "") + " Tap to open full size.</figcaption></figure>" + (q.slides.length > 1 ? "</div>" : "");
      }).join("") + (q.slides.length > 1 ? '</div><div class="sl-nav"><button type="button" class="sl-prev" aria-label="Previous slide" disabled>&larr;</button><span class="sl-pos" aria-live="polite">1 / ' + q.slides.length + '</span><button type="button" class="sl-next" aria-label="Next slide">&rarr;</button></div>' : "") + "</details>";
  }

