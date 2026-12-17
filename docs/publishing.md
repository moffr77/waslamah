# نشر نسخة من واسلاماه

## ١. البناء

    node static/build.mjs

بيطلع `static/dist`: `index.html` و`app.js` و`hadith.js` و`style.css` والخطوط والصوت.

## ٢. الـAPK

    rm -rf /tmp/w/dec/assets/www && mkdir -p /tmp/w/dec/assets/www
    cp -r static/dist/* /tmp/w/dec/assets/www/
    # زوّد versionCode في /tmp/w/dec/apktool.yml (رقم صحيح، أكبر من اللي قبله)
    java -jar /tmp/w/apktool.jar b /tmp/w/dec -o /tmp/w/vXX-unsigned.apk
    /tmp/w/android-14/zipalign -f -p 4 /tmp/w/vXX-unsigned.apk /tmp/w/vXX-aligned.apk
    /tmp/w/android-14/apksigner sign --ks /downloads/waslamah-release-keystore.p12 \
        --out /tmp/w/Waslamah-X.Y.apk /tmp/w/vXX-aligned.apk

الباكدج `com.waislamah.app` ولازم يفضل هو، والـ`versionCode` لازم يزيد عشان النسخة
تركب فوق اللي قبلها. باسورد الكيستور مش محفوظ في الريبو ولا في أي ملف.

## ٣. التحقق قبل النشر

1. `unzip -p Waslamah-X.Y.apk assets/www/app.js | md5sum` لازم يساوي
   `md5sum static/dist/app.js`. لو اختلف، الـAPK فيه كود قديم — متبعتهوش.
2. `apksigner verify --print-certs Waslamah-X.Y.apk` — بصمة الشهادة لازم تطابق
   `3c1cc07ecad9cf2063c9b1115487835829ca3e43ad57bd9ea535393448866cf7`.
   **مطابقة = النسخة هتركب فوق ٣٫٦. مش مطابقة = قف.**
3. كنسة الشاشات: صفر أخطاء JS، صفر شاشة فاضية، صفر كلمة عامية.

## ٤. النشر على GitHub

الريبو `moffr77/waslamah` عام. الدفع محتاج توكن fine-grained:

- **الاسم:** `waslamah-push` · **الريبو:** `waslamah` بس ·
  **الصلاحية:** Contents = Read and write (+ Metadata إجباري) · **المدة:** ٣٠ يوم.
- القيمة في الـvault على github.com، ومش في أي ملف ولا في الريبو.
- **التجديد** (٥ دقايق): GitHub → Settings → Developer settings → Personal access
  tokens → Fine-grained → Generate new token، وGitHub هيطلب تأكيد هوية بكود
  على إيميل moffr77@gmail.com. من غير أي scope زيادة.

الدفع:

    GIT_ASKPASS=/tmp/w/askpass.sh GIT_TERMINAL_PROMPT=0 \
      git push https://x-access-token@github.com/moffr77/waslamah.git HEAD:main

**فخ لازم تعرفه:** صفحة الـrelease فيها **اتنين** «Attach files». الأول بتاع وصف
الـmarkdown وبيرفض `.apk` و`.bin` برسالة «We don't support that file type».
الملف بيترفع من التاني: **«Attach binaries by dropping them here or selecting
them»**. الرفع نفسه اتقاس: ١٣ ميجا = ١٫٥ ثانية تسليم + ١٠–١٢ ثانية حفظ،
وبعدها صفحة الـreleases بتوري «Assets 1».

## ٥. بعد النشر

نزّل الرابط من صفحة الـrelease، وقارن `sha256sum` للملف المنزّل باللي رفعته.
الرابط اللي بيتبعت لمحمد هو `releases/download/vX.Y/Waslamah-X.Y.apk`.
