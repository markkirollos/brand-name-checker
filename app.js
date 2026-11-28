/* app.js — wires the form to the brand engine. Everything runs locally. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var last = null;
  var SAMPLE = "برند تجريبي\nنموذج وهمي\nاسم افتراضي\nDemo Studio";

  function run() {
    var names = $("names").value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);
    var err = $("err");
    if (!names.length) { err.style.display = "block"; err.textContent = "اكتب اسم واحد على الأقل."; return; }
    err.style.display = "none";
    var res = BrandEngine.check(names, $("market").value);
    last = res;
    var box = $("nameResults");
    box.innerHTML = "";
    res.forEach(function (r) {
      var div = document.createElement("div");
      div.className = "name-card";
      var hs = r.candidates.map(function (c) {
        return '<span class="h' + (r.best && c.handle === r.best.handle ? " best" : "") + '">@' + c.handle + " <small>" + c.score + "</small></span>";
      }).join("");
      var links = r.links.map(function (l) { return '<a href="' + l.url + '" target="_blank" rel="noopener">' + l.platform + "</a>"; }).join("");
      div.innerHTML = "<h3></h3>"
        + '<div class="pair">عربي: <b class="ar"></b> · English: <b class="en" style="direction:ltr;display:inline-block"></b></div>'
        + '<div class="handles">' + hs + "</div>"
        + '<div class="links">افحص بنفسك: ' + links + "</div>";
      div.querySelector("h3").textContent = r.input;
      div.querySelector(".ar").textContent = r.arabic;
      div.querySelector(".en").textContent = r.english;
      box.appendChild(div);
    });
    $("result").style.display = "block";
    $("result").scrollIntoView({ behavior: "smooth" });
  }

  function download(filename, text) {
    var blob = new Blob(["﻿" + text], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  $("go").addEventListener("click", run);
  $("sample").addEventListener("click", function () { $("names").value = SAMPLE; run(); });
  $("dlCsv").addEventListener("click", function () { if (last) download("brand-shortlist.csv", BrandEngine.asCSV(last)); });
})();

/* Dev/demo helper: open index.html#demo to auto-run the sample. */
window.addEventListener("load", function () {
  if (location.hash === "#demo") {
    var b = document.getElementById("sample");
    if (b) b.click();
  }
});
