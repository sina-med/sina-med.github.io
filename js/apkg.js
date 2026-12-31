/* Generated from src/apkg.ts by build/build.mjs. Edit the TypeScript, not this file. */
"use strict";
var SinaApkg = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/apkg.ts
  var apkg_exports = {};
  __export(apkg_exports, {
    build: () => build
  });

  // src/apkg-template.json
  var apkg_template_default = { models: { cloze: { css: "/* Sina card style */\nhtml { font-size: 28px; }\n.mobile { font-size: 28px; }\n.card, kbd { font-family: Arial Greek, Arial; }\n.card { text-align: center; color: black; background-color: #D1CFCE; }\n.cloze { font-weight: bold; color: blue; }\n#extra, .why { color: navy; }\n.nightMode.card, .night_mode .card { color: #FFFAFA !important; background-color: #272828 !important; }\n.nightMode .cloze, .night_mode .cloze { color: #4297F9 !important; }\n.nightMode #extra, .night_mode #extra, .nightMode .why, .night_mode .why { color: magenta; }\n.whyhr { border: none; border-top: 1px solid #9a9a9a; margin: 22px 0 14px; }\n.why { font-size: .8rem; font-style: italic; }\n.whylist { display: inline-block; text-align: left; margin: 0; padding-left: 1.1em; }\n.whylist li { margin: 4px 0; }\n.slide { margin-top: 16px; }\n.slide img { max-width: 85%; max-height: 520px; border: 1px solid #999; }\n.hy { color: #c00000; font-weight: bold; }\n.nightMode .hy, .night_mode .hy { color: #ff8a80 !important; }\n", did: 1, flds: [{ name: "Text", ord: 0, font: "Liberation Sans", media: [], rtl: false, size: 20, sticky: false }, { name: "Extra", ord: 1, font: "Liberation Sans", media: [], rtl: false, size: 20, sticky: false }], id: "1607392320", latexPost: "\\end{document}", latexPre: "\\documentclass[12pt]{article}\n\\special{papersize=3in,5in}\n\\usepackage[utf8]{inputenc}\n\\usepackage{amssymb,amsmath}\n\\pagestyle{empty}\n\\setlength{\\parindent}{0in}\n\\begin{document}\n", latexsvg: false, mod: 1797103153, name: "Sina Cloze", req: [[0, "all", [0]]], sortf: 0, tags: [], tmpls: [{ name: "Cloze", qfmt: "{{cloze:Text}}", afmt: "{{cloze:Text}}<br>{{Extra}}", ord: 0, bafmt: "", bqfmt: "", bfont: "", bsize: 0, did: null }], type: 1, usn: -1, vers: [] }, basic: { css: "/* Sina card style */\nhtml { font-size: 28px; }\n.mobile { font-size: 28px; }\n.card, kbd { font-family: Arial Greek, Arial; }\n.card { text-align: center; color: black; background-color: #D1CFCE; }\n.cloze { font-weight: bold; color: blue; }\n#extra, .why { color: navy; }\n.nightMode.card, .night_mode .card { color: #FFFAFA !important; background-color: #272828 !important; }\n.nightMode .cloze, .night_mode .cloze { color: #4297F9 !important; }\n.nightMode #extra, .night_mode #extra, .nightMode .why, .night_mode .why { color: magenta; }\n.whyhr { border: none; border-top: 1px solid #9a9a9a; margin: 22px 0 14px; }\n.why { font-size: .8rem; font-style: italic; }\n.whylist { display: inline-block; text-align: left; margin: 0; padding-left: 1.1em; }\n.whylist li { margin: 4px 0; }\n.slide { margin-top: 16px; }\n.slide img { max-width: 85%; max-height: 520px; border: 1px solid #999; }\n.hy { color: #c00000; font-weight: bold; }\n.nightMode .hy, .night_mode .hy { color: #ff8a80 !important; }\n", did: 1, flds: [{ name: "Front", ord: 0, font: "Liberation Sans", media: [], rtl: false, size: 20, sticky: false }, { name: "Back", ord: 1, font: "Liberation Sans", media: [], rtl: false, size: 20, sticky: false }], id: "1607392319", latexPost: "\\end{document}", latexPre: "\\documentclass[12pt]{article}\n\\special{papersize=3in,5in}\n\\usepackage[utf8]{inputenc}\n\\usepackage{amssymb,amsmath}\n\\pagestyle{empty}\n\\setlength{\\parindent}{0in}\n\\begin{document}\n", latexsvg: false, mod: 1797103153, name: "Sina Basic", req: [[0, "all", [0]]], sortf: 0, tags: [], tmpls: [{ name: "Card 1", qfmt: "{{Front}}", afmt: "{{FrontSide}}<hr id=answer>{{Back}}", ord: 0, bafmt: "", bqfmt: "", bfont: "", bsize: 0, did: null }], type: 0, usn: -1, vers: [] } }, dconf: { "1": { autoplay: true, id: 1, lapse: { delays: [10], leechAction: 0, leechFails: 8, minInt: 1, mult: 0 }, maxTaken: 60, mod: 0, name: "Default", new: { bury: true, delays: [1, 10], initialFactor: 2500, ints: [1, 4, 7], order: 1, perDay: 20, separate: true }, replayq: true, rev: { bury: true, ease4: 1.3, fuzz: 0.05, ivlFct: 1, maxIvl: 36500, minSpace: 1, perDay: 100 }, timer: 0, usn: 0 } }, conf: { activeDecks: [1], addToCur: true, collapseTime: 1200, curDeck: 1, curModel: "1425279151691", dueCounts: true, estTimes: true, newBury: true, newSpread: 0, nextPos: 1, sortBackwards: false, sortType: "noteFld", timeLim: 0 } };

  // src/apkg.ts
  var SCHEMA = `CREATE TABLE col (id integer primary key, crt integer not null, mod integer not null, scm integer not null, ver integer not null, dty integer not null, usn integer not null, ls integer not null, conf text not null, models text not null, decks text not null, dconf text not null, tags text not null);
CREATE TABLE notes (id integer primary key, guid text not null, mid integer not null, mod integer not null, usn integer not null, tags text not null, flds text not null, sfld integer not null, csum integer not null, flags integer not null, data text not null);
CREATE TABLE cards (id integer primary key, nid integer not null, did integer not null, ord integer not null, mod integer not null, usn integer not null, type integer not null, queue integer not null, due integer not null, ivl integer not null, factor integer not null, reps integer not null, lapses integer not null, left integer not null, odue integer not null, odid integer not null, flags integer not null, data text not null);
CREATE TABLE revlog (id integer primary key, cid integer not null, usn integer not null, ease integer not null, ivl integer not null, lastIvl integer not null, factor integer not null, time integer not null, type integer not null);
CREATE TABLE graves (usn integer not null, oid integer not null, type integer not null);
CREATE INDEX ix_notes_usn on notes (usn); CREATE INDEX ix_cards_usn on cards (usn); CREATE INDEX ix_revlog_usn on revlog (usn);
CREATE INDEX ix_cards_nid on cards (nid); CREATE INDEX ix_cards_sched on cards (did, queue, due); CREATE INDEX ix_revlog_cid on revlog (cid); CREATE INDEX ix_notes_csum on notes (csum);`;
  var MID = { basic: 1797200000001, cloze: 1797200000002 };
  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function rich(s) {
    return esc(String(s || "")).replace(/&lt;(\/?)(b|i|br|sub|sup)\s*\/?&gt;/g, "<$1$2>").replace(/==(.+?)==/g, '<span class="hy">$1</span>');
  }
  function why(x) {
    if (!x || Array.isArray(x) && !x.length) return "";
    const body = Array.isArray(x) ? "<ul class=whylist>" + x.map((p) => "<li>" + (p[0] ? rich(p[0]) + " : " : "") + rich(p[1]) + "</li>").join("") + "</ul>" : rich(x);
    return "<hr class=whyhr><div class=why>" + body + "</div>";
  }
  function hashNum(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  var CRC = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc32(b) {
    let c = 4294967295;
    for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ c >>> 8;
    return (c ^ 4294967295) >>> 0;
  }
  function zip(files) {
    const parts = [], dir = [];
    let off = 0;
    const enc = new TextEncoder();
    for (const [name, data] of files) {
      const nb = enc.encode(name), crc = crc32(data);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 67324752, true);
      h.setUint16(4, 20, true);
      h.setUint16(8, 0, true);
      h.setUint32(14, crc, true);
      h.setUint32(18, data.length, true);
      h.setUint32(22, data.length, true);
      h.setUint16(26, nb.length, true);
      parts.push(h.buffer, nb, data);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 33639248, true);
      c.setUint16(4, 20, true);
      c.setUint16(6, 20, true);
      c.setUint32(16, crc, true);
      c.setUint32(20, data.length, true);
      c.setUint32(24, data.length, true);
      c.setUint16(28, nb.length, true);
      c.setUint32(42, off, true);
      const cd = new Uint8Array(46 + nb.length);
      cd.set(new Uint8Array(c.buffer), 0);
      cd.set(nb, 46);
      dir.push(cd);
      off += 30 + nb.length + data.length;
    }
    const size = dir.reduce((a, d) => a + d.length, 0), e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 101010256, true);
    e.setUint16(8, dir.length, true);
    e.setUint16(10, dir.length, true);
    e.setUint32(12, size, true);
    e.setUint32(16, off, true);
    return new Blob([...parts, ...dir, e.buffer], { type: "application/zip" });
  }
  async function build(deckName, parts, progress) {
    const SQL = await initSqlJs();
    const db = new SQL.Database();
    db.exec(SCHEMA);
    const now = Date.now(), sec = Math.floor(now / 1e3);
    const decks = {};
    const deck = (id, name) => ({ id, name, mod: sec, usn: -1, lrnToday: [0, 0], revToday: [0, 0], newToday: [0, 0], timeToday: [0, 0], collapsed: false, browserCollapsed: false, desc: "", dyn: 0, conf: 1, extendNew: 0, extendRev: 0 });
    decks["1"] = deck(1, "Default");
    const models = {};
    ["basic", "cloze"].forEach((k) => {
      const m = JSON.parse(JSON.stringify(apkg_template_default.models[k]));
      m.id = MID[k];
      m.mod = sec;
      models[String(MID[k])] = m;
    });
    const media = [];
    const mediaIdx = {};
    let nid = now * 10, cid = now * 10, due = 1;
    const insN = db.prepare("INSERT INTO notes VALUES (?,?,?,?,?,?,?,?,?,?,?)");
    const insC = db.prepare("INSERT INTO cards VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)");
    for (const part of parts) {
      const did = 15e11 + hashNum(part.key);
      decks[String(did)] = deck(did, deckName + "::" + part.name.replace(/::/g, ":"));
      const groups = {};
      const order = [];
      for (const c of part.cards) {
        if (c.type !== "text" && c.type !== "cloze") continue;
        const g = c.type === "cloze" ? c.id.replace(/-c\d+$/, "") : c.id;
        if (!groups[g]) {
          groups[g] = [];
          order.push(g);
        }
        groups[g].push(c);
      }
      for (const g of order) {
        const c = groups[g][0], pics = [].concat(c.img || []);
        let slides = "";
        for (const src of pics) {
          if (!mediaIdx[src]) {
            const nm = "sina_" + src.replace(/^files\/slides\//, "").replace(/[^A-Za-z0-9._-]/g, "_");
            mediaIdx[src] = nm;
            media.push([nm, src]);
          }
          slides += '<div class=slide><img src="' + mediaIdx[src] + '"></div>';
        }
        const isCloze = c.type === "cloze";
        const flds = isCloze ? [rich(c.front), why(c.extra) + slides] : [rich(c.front), rich(c.back) + why(c.extra) + slides];
        nid++;
        insN.run([nid, "sina-" + part.key + "-" + g, isCloze ? MID.cloze : MID.basic, sec, -1, " sina " + part.key.replace(/[^A-Za-z0-9_-]/g, "_") + " ", flds.join(""), 0, 0, 0, ""]);
        const ords = isCloze ? Array.from(new Set((c.front.match(/\{\{c(\d+)::/g) || []).map((m) => +m.replace(/\D/g, "") - 1))).sort((a, b) => a - b) : [0];
        for (const o of ords) {
          cid++;
          insC.run([cid, nid, did, o, sec, -1, 0, 0, due++, 0, 0, 0, 0, 0, 0, 0, 0, ""]);
        }
      }
    }
    insN.free();
    insC.free();
    db.run("INSERT INTO col VALUES (1,?,?,?,11,0,0,0,?,?,?,?,?)", [sec - sec % 86400, now, now, JSON.stringify(apkg_template_default.conf), JSON.stringify(models), JSON.stringify(decks), JSON.stringify(apkg_template_default.dconf), "{}"]);
    const files = [["collection.anki2", db.export()]];
    db.close();
    const map = {};
    for (let i = 0; i < media.length; i++) {
      progress && progress("Adding pictures " + (i + 1) + " of " + media.length);
      try {
        const r = await fetch(media[i][1]);
        if (!r.ok) continue;
        files.push([String(i), new Uint8Array(await r.arrayBuffer())]);
        map[String(i)] = media[i][0];
      } catch (e) {
      }
    }
    files.push(["media", new TextEncoder().encode(JSON.stringify(map))]);
    return zip(files);
  }
  return __toCommonJS(apkg_exports);
})();
