# فاحص أسماء البراندات — Brand Name Checker

**النسخة الشغالة أونلاين:** [markkirollos.github.io/brand-name-checker](https://markkirollos.github.io/brand-name-checker/) — نفس الأداة في المتصفح من غير تنزيل.


أداة أوفلاين 100% بتاخد قايمة أسماء براندات (عربي أو إنجليزي) وتديك لكل اسم:

- **زوج ترانسليتريشن تقريبي** (عربي ↔ إنجليزي) — راجع النطق بأذنك، الترانسليتريشن التلقائي دايمًا محتاج عين بشرية.
- **هاندلات مقترحة لكل منصة** متدرجة بنقاط محلية (طول، أرقام، سهولة نطق).
- **لينكات فحص جاهزة** لكل منصة (انستجرام، تيك توك، X، فيسبوك، يوتيوب) — افتحها وشوف الهاندل متاح ولا لأ.
- **تصدير Shortlist بصيغة CSV** للعرض على العميل.

> **مهم — بصدق:** الأداة **مش بتشيك التوفر لايف**. مفيش API ولا اتصال بالإنترنت. النقاط heuristic محلية بتساعدك ترتّب المرشحين، والفحص النهائي بضغطتك على اللينك. ده متكتب في واجهة الأداة نفسها.

## التشغيل (من غير أي برامج)

- **ويندوز:** دوس دبل-كليك على `start-windows.bat`
- **ماك:** دوس دبل-كليك على `start-mac.command` (أو كليك يمين ← Open أول مرة)
- **أي متصفح:** افتح ملف `index.html` على طول

مفيش تثبيت، مفيش تيرمنال، مفيش حسابات. شغال من غير إنترنت.

## خطوات بالصور

| الخطوة ١ | الخطوة ٢ | الخطوة ٣ |
|---|---|---|
| ![خطوة ١](guide/step1.png) | ![خطوة ٢](guide/step2.png) | ![خطوة ٣](guide/step3.png) |

## تجربة سريعة

1. افتح الأداة ودوس «جرّب مثال جاهز» — هيتملى بـ ٤ أسماء من `sample/names.txt`.
2. الناتج الفعلي اللي هتشوفه موجود كمان في `demo-output/` (`brand-shortlist.csv` + `demo-check.md`).

![الأداة شغالة](screenshots/demo.png)

## إيه اللي ديمو وإيه اللي حقيقي؟

| الجزء | الحالة |
|---|---|
| الترانسليتريشن | قاعدي وتقريبي — كافي كمسودة أولى، مش بديل عن مراجعة بشرية |
| نقاط الهاندل | heuristic محلية (طول/أرقام/نطق) — مش بيانات توفر حقيقية |
| لينكات الفحص | حقيقية — بتفتح صفحة الهاندل عشان تتأكد بنفسك |
| الـ CSV | حقيقي وجاهز للعرض |

## الترخيص

MIT — شوف ملف `LICENSE`.

---

# Brand Name Checker (English)

A fully offline tool: paste a list of brand names (Arabic or English) and get, per name, an approximate transliteration pair, platform handle candidates ranked by local heuristics (length, digits, pronounceability), ready-made check links for Instagram / TikTok / X / Facebook / YouTube, and a CSV shortlist export.

**Honest limits:** it does **not** check handle availability live — no APIs, no network. Scores are local heuristics to sort candidates; the final check is one click on the generated links. Transliteration is approximate and should be reviewed by ear.

**Run it:** double-click `start-windows.bat` (Windows) or `start-mac.command` (Mac), or just open `index.html`. No install, no terminal, works offline.

License: MIT (see `LICENSE`).
