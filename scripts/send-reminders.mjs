/* Sends Sina study reminders (Web Push). Run every 30 minutes by .github/workflows/reminders.yml.
   Subscriptions live in the "Push" tab of the Sina Sheet, read through the Apps Script web app. */
import webpush from "web-push";

const API = "https://script.google.com/macros/s/AKfycbxek7OqdfLJCTbgM3qpqrzZt5kYJBaVh2Ryw-pLVJ0Zt-sQDqfsOag6KMI0uYmdKZZdLg/exec";
const PUBLIC = "BDVJdAFNPUErbVHrCi9mN6ciOLVDYXXpKJCe_cUyVBqR3MdKjHLwacGv9nmSQ5E8KjGQMTN5GMG0xp7iifR93DE";
const { VAPID_PRIVATE_KEY: PRIV, SINA_KEY: KEY } = process.env;
if (!PRIV || !KEY) { console.log("Reminders are not set up yet (missing repository secrets). Nothing sent."); process.exit(0); }
webpush.setVapidDetails("https://sina-med.github.io", PUBLIC, PRIV);

/* GitHub's schedule often runs hours late, so a reminder may still go out late, but never after 22:30 local time.
   Within WINDOW minutes it always goes; up to LATE minutes it goes only before the quiet hour. */
const WINDOW = 90, LATE = 300, QUIET = 22 * 60 + 30;
const res = await fetch(API + "?action=subs&key=" + encodeURIComponent(KEY));
const data = await res.json().catch(() => ({}));
if (!data.ok) { console.log("Could not read subscriptions:", data.error || res.status); process.exit(0); }

const now = Date.now(), sent = [], gone = [];
for (const s of data.subs || []) {
  const local = new Date(now - (Number(s.tz) || 0) * 60000);        // tz = getTimezoneOffset() of the device
  const day = local.toISOString().slice(0, 10), mins = local.getUTCHours() * 60 + local.getUTCMinutes();
  const target = (Number(s.h) || 0) * 60 + (Number(s.m) || 0);
  const late = mins - target;
  if (s.last === day || late < 0 || (late >= WINDOW && (late >= LATE || mins >= QUIET))) continue;
  const due = Number(s.due) || 0, review = s.review && due > 0, daily = s.daily;
  if (!review && !daily) continue;
  // the app tucks the next midterm into the subscription JSON: { sina: { mid: "Nephro/Bioenergetics", md: "2026-12-01" } }
  let mid = null;
  try { const x = JSON.parse(s.sub).sina; if (x && x.md) { const dl = Math.round((Date.parse(x.md) - Date.parse(day)) / 864e5); if (dl >= 1 && dl <= 7) mid = { name: x.mid || "Your midterm", dl }; } } catch (e) {}
  const when = mid ? (mid.dl === 1 ? "tomorrow" : "in " + mid.dl + " days") : "";
  const dueTxt = due + " review" + (due > 1 ? "s" : "") + " due";
  const payload = mid
    ? { title: "Sina: " + mid.name + " " + when, body: (review ? dueTxt + ". " : "") + (mid.dl === 1 ? "A last round on your weakest lectures, then rest." : "Your midterm plan on Home shows the lectures you have not covered yet."), url: review && mid.dl > 1 ? "#/review" : "#/" }
    : review
    ? { title: "Sina: " + dueTxt, body: "Questions and flashcards are due again today. A few minutes now keeps them fresh.", url: "#/review" }
    : { title: "Sina: daily practice", body: "Ten questions take about ten minutes. Pick up where you left off.", url: "#/" };
  try {
    await webpush.sendNotification(JSON.parse(s.sub), JSON.stringify(payload), { TTL: 6 * 3600 });
    sent.push({ e: JSON.parse(s.sub).endpoint, day });
  } catch (e) {
    if (e.statusCode === 404 || e.statusCode === 410) gone.push(JSON.parse(s.sub).endpoint);
    else console.log("Send failed", e.statusCode || e.message);
  }
}
if (sent.length || gone.length) {
  await fetch(API, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ type: "sent", key: KEY, sent, gone }) }).catch(() => {});
}
console.log(`Checked ${(data.subs || []).length}, sent ${sent.length}, removed ${gone.length}.`);
