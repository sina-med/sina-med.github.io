/* js/app.js is built from the feature files in src/app (joined in name order).
   Edit the files in src/app, then run: node tools/build-app.js
   The pieces share one scope, exactly as before, so the site behaves the same. */
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "..", "src", "app");
const files = fs.readdirSync(dir).filter(f => f.endsWith(".js")).sort();
const out = files.map(f => fs.readFileSync(path.join(dir, f), "utf8")).join("");
const target = path.join(__dirname, "..", "js", "app.js");
if (process.argv.includes("--check")) { const same = fs.readFileSync(target, "utf8") === out; console.log(same ? "js/app.js is up to date." : "js/app.js is out of date: run node tools/build-app.js"); process.exitCode = same ? 0 : 1; }
else { fs.writeFileSync(target, out); console.log("Built js/app.js from " + files.length + " files."); }
