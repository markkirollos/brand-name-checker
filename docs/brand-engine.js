/* brand-engine.js — transliteration pairs, handle candidates, heuristic scoring. Browser + node. No APIs, no live checks. */
(function (root) {
  "use strict";
  var AR2EN = { "ا": "a", "أ": "a", "إ": "e", "آ": "a", "ب": "b", "ت": "t", "ث": "th", "ج": "j", "ح": "h", "خ": "kh", "د": "d", "ذ": "th", "ر": "r", "ز": "z", "س": "s", "ش": "sh", "ص": "s", "ض": "d", "ط": "t", "ظ": "z", "ع": "a", "غ": "gh", "ف": "f", "ق": "q", "ك": "k", "ل": "l", "م": "m", "ن": "n", "ه": "h", "ة": "a", "و": "o", "ؤ": "o", "ي": "y", "ى": "a", "ئ": "e", "ء": "", " ": " ", "-": "-" };
  var EN2AR = { a: "ا", b: "ب", c: "ك", d: "د", e: "ي", f: "ف", g: "ج", h: "ه", i: "ي", j: "ج", k: "ك", l: "ل", m: "م", n: "ن", o: "و", p: "ب", q: "ك", r: "ر", s: "س", t: "ت", u: "و", v: "ف", w: "و", x: "كس", y: "ي", z: "ز" };
  var PLATFORMS = ["instagram", "tiktok", "x", "facebook", "youtube"];

  function isArabic(s) { return /[؀-ۿ]/.test(s); }
  function transliterate(s) {
    if (isArabic(s)) {
      var out = "";
      for (var i = 0; i < s.length; i++) out += AR2EN[s[i]] != null ? AR2EN[s[i]] : s[i];
      return out.replace(/\s+/g, " ").trim();
    }
    var low = s.toLowerCase(), res = "";
    for (var j = 0; j < low.length; j++) res += EN2AR[low[j]] != null ? EN2AR[low[j]] : (low[j] === " " ? " " : "");
    return res;
  }
  function handleBase(nameEn) {
    return nameEn.toLowerCase().replace(/[^a-z0-9]+/g, "");
  }
  function scoreHandle(h) {
    var s = 100;
    if (h.length > 15) s -= 20; else if (h.length > 12) s -= 10;
    if (h.length < 4) s -= 25;
    if (/\d/.test(h)) s -= 8;
    if ((/[bcdfghjklmnpqrstvwxz]{4,}/).test(h)) s -= 10; // consonant pileup, hard to say
    return Math.max(10, s);
  }
  function candidates(nameEn, market) {
    var base = handleBase(nameEn);
    if (!base) return [];
    var suffixes = market === "EG" ? ["", "eg", "official", "co", "hq"]
      : market === "GULF" ? ["", "sa", "gulf", "official", "co"]
      : ["", "eg", "official", "co", "hq"];
    var out = [{ handle: base, kind: "الأساسي" }];
    suffixes.slice(1).forEach(function (s) { out.push({ handle: base + s, kind: "بديل" }); });
    out.push({ handle: "get" + base, kind: "بديل" }, { handle: base + ".co", kind: "بديل" });
    out.forEach(function (c) { c.score = scoreHandle(c.handle); });
    return out;
  }

  function check(names, market) {
    return names.map(function (raw) {
      var name = String(raw).trim();
      if (!name) return null;
      var ar = isArabic(name) ? name : transliterate(name);
      var en = isArabic(name) ? transliterate(name) : name;
      var cands = candidates(en, market || "EG");
      return {
        input: name, arabic: ar, english: en,
        approx: true,
        candidates: cands,
        best: cands.length ? cands.reduce(function (a, b) { return a.score >= b.score ? a : b; }) : null,
        links: PLATFORMS.map(function (p) {
          var h = cands.length ? cands[0].handle : "";
          var url = p === "youtube" ? "https://www.youtube.com/@" + h
            : p === "facebook" ? "https://www.facebook.com/" + h
            : "https://www." + p + ".com/" + h;
          return { platform: p, url: url };
        })
      };
    }).filter(Boolean);
  }

  function csvCell(s) { s = String(s); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
  function asCSV(results) {
    var rows = [["الاسم المدخل", "عربي (تقريبي)", "English (تقريبي)", "أفضل هاندل", "نقاطه", "بدائل", "لينك انستجرام للفحص"]];
    results.forEach(function (r) {
      rows.push([r.input, r.arabic, r.english, r.best ? r.best.handle : "", r.best ? r.best.score : "",
        r.candidates.map(function (c) { return c.handle; }).join(" | "),
        r.links.length ? r.links[0].url : ""]);
    });
    return rows.map(function (r) { return r.map(csvCell).join(","); }).join("\n") + "\n";
  }

  var api = { check: check, asCSV: asCSV, transliterate: transliterate };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  else { root.BrandEngine = api; }
})(typeof self !== "undefined" ? self : this);
