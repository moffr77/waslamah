# توقيع ونشر واسلاماه من GitHub Actions

> **متوصّل وشغّال.** أول إصدار من الـCI: v3.10 (versionCode 27، بصمة الشهادة 3c1cc07e…66cf7 = 3.9).
>
> ~~**مسوّدة — مش متوصّلة.**~~ الملف موجود في `.github/workflows-draft/` مش في
> `.github/workflows/`، فمفيش أي workflow بيشتغل منه. التفعيل = `git mv` للمسار
> الصح + إضافة الأسرار. الاختيار ده لمحمد: المفتاح يعيش فين.

## الأسرار المطلوبة (مرة واحدة، في Settings → Secrets and variables → Actions)

| الاسم | إيه هو | إزاي يتعمل |
| --- | --- | --- |
| `KEYSTORE_B64` | ملف `waslamah-release-keystore.p12` نفسه، base64 | `base64 -w0 waslamah-release-keystore.p12` |
| `KS_PASS` | باسورد المخزن | من الـvault |
| `KEY_PASS` | باسورد المفتاح (نفسه غالبًا) | من الـvault |
| `KEY_ALIAS` | اسم المفتاح جوه المخزن | `waslamah` |

مفيش باسورد ولا ملف مفتاح في الريبو ولا في أي commit — الأسرار بتتقرا وقت التشغيل بس.

## اللي بيعمله الـworkflow

1. يبني الويب: `npm ci` ثم `node static/build.mjs` → `static/dist`.
2. ينزّل **آخر APK منشور** من الـreleases، ويفكّه بـ`apktool d`.
3. يزوّد `versionCode` رقم واحد فوق اللي في الـAPK اللي فكّه، ويحط
   `versionName` من `package.json`.
4. يستبدل `assets/www` بـ`static/dist` الجديد.
5. `apktool b` → `zipalign -f -p 4` → `apksigner sign` بالمفتاح من الأسرار.
6. **يتحقق قبل أي رفع** (نفس شروط `docs/publishing.md`):
   - `md5sum` لـ`assets/www/app.js` جوه الـAPK = `md5sum static/dist/app.js`.
   - بصمة الشهادة = `3c1cc07ecad9cf2063c9b1115487835829ca3e43ad57bd9ea535393448866cf7`.
   - لو أي واحد اختلف، الـjob يفشل ومفيش release.
7. يعمل release بالـtag ويرفع الـAPK بـ`GITHUB_TOKEN` المدمج.

## النشر بعد التفعيل

    npm version patch --no-git-tag-version   # أو حرّر package.json
    git commit -am "3.10"
    git tag v3.10 && git push origin main --tags

الـtag هو الزناد. مفيش ضغطة من محمد، ومفيش باسورد في أي محادثة.

## حدود لازم تكون معروفة

- **سلسلة الـAPK:** الـworkflow بيبني فوق آخر release، مش فوق شجرة الريبو لوحدها.
  يعني الأصل هو الـAPK المنشور قبله. عشان يبقى كل حاجة من الشجرة، لازم الهيكل
  المفكوك (`dec/`) يتcommit في الريبو — حجمه كبير ومش مستحق دلوقتي.
- **نسخة تانية من المفتاح:** `KEYSTORE_B64` معناها إن المفتاح موجود في مكانين:
  على جهاز محمد وفي أسرار الريبو. ده قراره.
- الأسرار بتتقرا في بيئة GitHub بس؛ أي fork أو PR من فرع خارجي مش بيشوفها.
