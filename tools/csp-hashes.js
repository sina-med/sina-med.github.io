// node tools/csp-hashes.js: prints the sha256 of each inline <script> in index.html, as GitHub serves it (line endings as LF).
// Paste them into the script-src of the Content-Security-Policy meta tag after editing an inline script.
const fs = require("fs"), crypto = require("crypto");
const html = fs.readFileSync(require("path").join(__dirname, "..", "index.html"), "utf8").replace(/\r\n/g, "\n");
const re = /<script>([\s\S]*?)<\/script>/g; let m, n = 0;
while ((m = re.exec(html))) { n++; console.log("'sha256-" + crypto.createHash("sha256").update(m[1], "utf8").digest("base64") + "'"); }
const meta = /Content-Security-Policy" content="([^"]*)"/.exec(html), have = meta ? meta[1] : "";
re.lastIndex = 0; let ok = true;
while ((m = re.exec(html))) { const h = "sha256-" + crypto.createHash("sha256").update(m[1], "utf8").digest("base64"); if (have.indexOf(h) < 0) { ok = false; console.log("MISSING in the policy:", h); } }
console.log(n + " inline scripts; policy " + (ok ? "up to date" : "needs the hashes above"));
