/* dev/generate-demo.js — regenerates demo-output from sample names. Node only, no APIs. */
"use strict";
const fs = require("fs"), path = require("path");
const B = require(path.join("..", "brand-engine.js"));
const names = fs.readFileSync(path.join(__dirname, "..", "sample", "names.txt"), "utf8").split("\n").map(s => s.trim()).filter(Boolean);
const res = B.check(names, "EG");
fs.mkdirSync(path.join(__dirname, "..", "demo-output"), { recursive: true });
fs.writeFileSync(path.join(__dirname, "..", "demo-output", "brand-shortlist.csv"), "﻿" + "# بيانات تجريبية — أمثلة وهمية للعرض فقط\n" + B.asCSV(res));
let md = "# نتيجة فحص الأسماء (ديمو)\n\n> بيانات تجريبية — أمثلة وهمية للعرض فقط\n\n";
res.forEach(r => {
  md += "## " + r.input + "\n- عربي (تقريبي): " + r.arabic + "\n- English (تقريبي): " + r.english + "\n";
  md += "- أفضل هاندل: @" + r.best.handle + " (نقاط " + r.best.score + ")\n";
  md += "- بدائل: " + r.candidates.map(c => "@" + c.handle).join(" ، ") + "\n";
  md += "- لينكات الفحص اليدوي:\n" + r.links.map(l => "  - " + l.platform + ": " + l.url).join("\n") + "\n\n";
});
fs.writeFileSync(path.join(__dirname, "..", "demo-output", "demo-check.md"), md);
console.log("demo-output written:", res.length, "names");
