# واسلاماه — Waslamah

Arabic RTL Islamic reference and prayer app. The Android wrapper is not part of this repository.

## Build

With Node.js 20+: `npm ci` and `node static/build.mjs`. Output is `static/dist` (index.html, app.js, style.css, and the audio). Keep them together. The app can open from a file URL. Android permissions and background scheduling belong to the wrapper. Use a stable WebView origin to preserve settings and downloaded audio.

## الصوت / Audio

صوت التلاوة مش مرفوع في الريبو: الأذان وست سور قصيرة (الفاتحة و٩٣-١١٤) بيتبنوا مع التطبيق، والتطبيق بيقراهم من `static/adhan.mp3` ومن `static/audio/`. قبل البناء نزّلهم من المصدر المذكور فوق (مشاري راشد العفاسي، mp3quran.net) وحطهم في المسارات دي:
The recitation audio is not in this repository: the adhan sample and the short surahs (Al-Fatiha and 93-114) are built into the app, read from `static/adhan.mp3` and `static/audio/`. Before building, download them from the source listed above (Mishary Rashid Alafasy, mp3quran.net) and place them at:

```bash
curl -L -o static/adhan.mp3 https://server8.mp3quran.net/adhan/1.mp3
# ثم سور 001 و093-114 بصيغة mono 40 kbps في static/audio/
# then surahs 001 and 093-114, re-encoded to mono 40 kbps, into static/audio/
```

البناء بيشتغل من غير الصوت كمان: لو `static/adhan.mp3` أو `static/audio/` مش موجودين، السكربت بيتخطاهم ويطبع سطر بيقول كده، ويخلص بنجاح مع `static/dist` كامل بدون صوت.
The build also works without the audio: if `static/adhan.mp3` or `static/audio/` is missing, the script skips it, prints one line saying so, and finishes successfully with a complete `static/dist` minus the audio.

لو مش عايز صوت جوه التطبيق، شيل السطور بتاعت الصوت من `static/build.mjs`.
If you do not want bundled audio, remove the audio lines from `static/build.mjs`.

## Data and media

- Quran Uthmani and page/juz metadata: https://api.alquran.cloud/v1/quran/quran-uthmani (Tanzil Uthmani edition as distributed by Al Quran Cloud).
- Al-Tafsir al-Muyassar, King Fahd Complex, from the `ar.muyassar` edition of https://api.alquran.cloud/.
- Sahih al-Bukhari, Sahih Muslim and Nawawi's Forty: https://github.com/fawazahmed0/hadith-api.
- Riyad as-Salihin: https://github.com/AhmedBaset/hadith-json/blob/main/db/by_book/other_books/riyad_assalihin.json. Numbers follow this digital edition rather than any specific print edition. The corpus preserves the Arabic field and its embedded grading notes.
- Prophet stories: selected passages of the bundled Quran and tafsir, not an edition of Ibn Kathir. Companion biographies and sermons are not bundled.
- Hisn al-Muslim: https://www.hisnmuslim.com/.
- Recitation by Mishary Rashid Alafasy: https://server8.mp3quran.net/afs/. Adhan sample: https://server8.mp3quran.net/adhan/1.mp3, placed at `static/adhan.mp3` before building (see Audio below).
- Amiri Quran: https://github.com/aliftype/amiri.

## Features and wire formats

The text tools, prayer calculations, qibla, calendar and daily reading work offline. Al-Fatiha and surahs 93-114 ship inside the app bundle as mono 40 kbps MP3s (about 6.4 MB) and play with no network at all; that audio is not in this repository (see Audio below). Longer surahs stream online until the reader downloads one, which stores an MP3 Blob in IndexedDB and can be deleted from the surah list. Daily reading is in-app only.

`window.AndroidBridge.setLocation(lat,lng)` receives the coordinates used by the app; `clearLocation()` resets native tracking when using a city. `setPrayerSchedule(json)`, the `waslamah:prayer-schedule` document event, and `window.waslamahPrayerSchedule()` expose the same schedule. The Ask screen needs no key or configuration: it searches the bundled corpus first and then sends the question with the selected passages to the app's own answer service (https://waslamah-ai.moffr77.workers.dev). There is no key field and no settings entry for it. Offline, the search and the passages still work, and the screen says the written answer needs a connection. The Bukhari and Muslim datasets include source entries with no Arabic text (9 and 203 respectively); those entries are not shown as readable hadith.
