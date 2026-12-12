  /* ---------- a one-time note from Saad, shown on Home after the welcome and the first tour; X closes it for good ---------- */
  var NOTE_KEY = "sina:note:threads-dec26";
  function homeNote() {
    if (store.get(NOTE_KEY, null) || !store.get("sina:welcomed", null) || !store.get("sina:tourDone", null)) return;
    if (document.getElementById("note-dlg") || document.getElementById("welcome")) return;
    var y = String(PROG || "").split("-")[0], X = typeof shiftFor === "function" && shiftFor();
    var h = '<div class="rdlg note-dlg" id="note-dlg" role="dialog" aria-modal="true" aria-labelledby="note-h"><div class="rdlg-box note-box">' +
      '<button type="button" class="note-x" id="note-x" aria-label="Close and don’t show again">×</button>' +
      '<h2 id="note-h" tabindex="-1">A quick note</h2>' +
      "<p>Hey everyone, hope you're all doing well.</p>" +
      "<p><b>Threads</b> are now open to everyone! They were meant to come out last week but I forgot lol. They're a place for older students to pass on what helped them, so the year ahead feels a bit easier. You can also share notes, video links, articles or anything else you think could help others.</p>" +
      (X ? "<p><b>On-call shift</b> is a new Clinidle mode built on your next midterm. It's there to check your general understanding of the lectures: you work through patients step by step and figure out the causes. Anyone you miss comes back next shift.</p>" : "") +
      "<p>" + (y === "y2" ? "Good luck with next week's midterm and the exams after it!" : "Good luck with the upcoming exams!") + "</p>" +
      '<p class="note-sign">- sd</p>' +
      '<div class="row"><a class="btn primary" href="#/chat/' + y + '/threads" data-go>Open Threads</a>' + (X ? '<a class="btn" href="#/clinidle/shift" data-go>Try On-call shift</a>' : "") + "</div></div></div>";
    document.body.insertAdjacentHTML("beforeend", h);
    var d = document.getElementById("note-dlg"), x = document.getElementById("note-x");
    function close() { store.set(NOTE_KEY, 1); d.remove(); document.removeEventListener("keydown", esc2); }
    function esc2(e) { if (e.key === "Escape") close(); }
    x.onclick = close;
    d.querySelectorAll("[data-go]").forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", esc2);
    document.getElementById("note-h").focus({ preventScroll: true });
  }
