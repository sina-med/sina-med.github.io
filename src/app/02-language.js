  /* ---------- language (Settings) ---------- */
  var LANGS = S.languages || [{ id: "en", label: "English", available: true }];
  S.lang = store.get("sina:lang", "en");
  if (!LANGS.some(function (l) { return l.id === S.lang && l.available; })) S.lang = "en";
  document.documentElement.setAttribute("lang", S.lang);
  function applyI18n() { document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = T(el.getAttribute("data-i18n")); }); var si = document.getElementById("search-input"); if (si) { si.placeholder = T("search.placeholder"); } }
  var langBox = document.getElementById("lang-items");
  if (langBox) {
    langBox.innerHTML = LANGS.map(function (l) {
      return '<button type="button" role="menuitemradio" data-lang="' + l.id + '" aria-checked="' + (l.id === S.lang) + '"' + (l.available ? "" : ' disabled aria-disabled="true"') + '><span class="sm-ico" aria-hidden="true">' + l.id.toUpperCase() + "</span>" + esc(l.label) +
        (l.available ? "" : '<span class="pm-soon">' + esc(T("settings.soon")) + "</span>") + '<span class="sm-tick" aria-hidden="true">&#10003;</span></button>';
    }).join("");
    langBox.querySelectorAll("[data-lang]:not([disabled])").forEach(function (b) {
      b.addEventListener("click", function () {
        S.lang = b.dataset.lang; store.set("sina:lang", S.lang); document.documentElement.setAttribute("lang", S.lang);
        langBox.querySelectorAll("[data-lang]").forEach(function (x) { x.setAttribute("aria-checked", String(x.dataset.lang === S.lang)); });
        applyI18n(); renderProgMenu(); if (typeof renderDrawer === "function") renderDrawer(); route(); openSettings(false);
      });
    });
  }
  applyI18n();

  var sugBtn = document.getElementById("suggest-btn"), formUrl = (sugBtn.getAttribute("data-form") || "").trim();
  if (/^https?:\/\//.test(formUrl)) sugBtn.href = formUrl;
  else sugBtn.addEventListener("click", function (e) {
    e.preventDefault();
    var t = document.getElementById("toast") || document.body.appendChild(Object.assign(document.createElement("div"), { id: "toast", className: "toast", role: "status" }));
    t.textContent = "The suggestion form is coming soon."; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 2600);
  });

