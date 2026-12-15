# واسلاماه

Arabic RTL Islamic reference and prayer app. The Android wrapper is not part of this repository.

## Build

With Node.js 20+: `npm ci` and `node static/build.mjs`. Output is `static/dist` (index.html, app.js, style.css, plus the audio when it is present). Keep them together. The app can open from a file URL. Android permissions and background scheduling belong to the wrapper. Use a stable WebView origin to preserve settings and downloaded audio.

## Audio

The adhan sample and the short surahs (Al-Fatiha and 93-114) are not in this repository. The app reads them from `static/adhan.mp3` and `static/audio/`. Before building, fetch them and place them there:

```bash
curl -L -o static/adhan.mp3 https://server8.mp3quran.net/adhan/1.mp3
# then surahs 001 and 093-114, re-encoded to mono 40 kbps, into static/audio/
```

The build works without them: if `static/adhan.mp3` or `static/audio/` is missing, `static/build.mjs` skips it, prints one line saying so, and finishes with a complete `static/dist` minus the audio.

## Data and media

- Quran Uthmani and page/juz metadata: https://api.alquran.cloud/v1/quran/quran-uthmani (Tanzil Uthmani edition as distributed by Al Quran Cloud).
- Al-Tafsir al-Muyassar, King Fahd Complex, from the `ar.muyassar` edition of https://api.alquran.cloud/.
- Sahih al-Bukhari, Sahih Muslim and Nawawi's Forty: https://github.com/fawazahmed0/hadith-api.
- Riyad as-Salihin: https://github.com/AhmedBaset/hadith-json/blob/main/db/by_book/other_books/riyad_assalihin.json. Numbers follow this digital edition rather than any specific print edition. The corpus preserves the Arabic field and its embedded grading notes.
- Prophet stories: selected passages of the bundled Quran and tafsir, not an edition of Ibn Kathir. Companion biographies and sermons are not bundled.
- Hisn al-Muslim: https://www.hisnmuslim.com/.
- Recitation by Mishary Rashid Alafasy: https://server8.mp3quran.net/afs/. Adhan preview: https://server8.mp3quran.net/adhan/1.mp3, placed at `static/adhan.mp3` before building (see Audio).
- Fonts in `static/fonts`: Amiri Quran (https://github.com/aliftype/amiri, SIL OFL 1.1), Cairo (https://github.com/google/fonts/tree/main/ofl/cairo, SIL OFL 1.1), KFGQPC Hafs Uthmanic Script (King Fahd Glorious Quran Printing Complex). The two OFL license texts are in `licenses/`.

## Features and wire formats

The text tools, prayer calculations, qibla, calendar, daily reading and adhan preview work offline. Al-Fatiha and surahs 93-114 ship inside the bundle as mono 40 kbps MP3s (about 6.4 MB) and play with no network at all. Longer surahs stream online until the user downloads one, which stores an MP3 Blob in IndexedDB and can be deleted from the surah list. The adhan sample is not in this repository (see Audio). Daily reading is in-app only.

`window.AndroidBridge.setLocation(lat,lng)` receives the coordinates used by the app; `clearLocation()` resets native tracking when using a city. `setPrayerSchedule(json)`, the `waslamah:prayer-schedule` document event, and `window.waslamahPrayerSchedule()` expose the same schedule. The Ask screen needs no key or configuration: it searches the bundled corpus first and then sends the question with the selected passages to the app's own answer service (https://waslamah-ai.moffr77.workers.dev). There is no key field and no settings entry for it. Offline, the search and the passages still work and the screen says the written answer needs a connection. The Bukhari and Muslim datasets include source entries with no Arabic text (9 and 203 respectively); those entries are not shown as readable hadith.

## Prayer times

The calculation follows the Egyptian General Authority of Survey, the method Google shows for Egypt: Fajr 19.5°, Isha 17.5°, and Asr on the majority rule (shadow one, the same as the Shafi'i, Maliki and Hanbali schools). The Hanafi Asr rule (shadow two) stays available as a setting and runs about 40 minutes later in Egypt. Dhuhr and Asr are rounded up to the next minute and the other times to the nearest minute, which reproduces the published Egyptian tables to the minute (checked against three published Mansoura tables for 13, 15 and 22 December 2026, eighteen values, no difference) and never announces a prayer before its time has begun. Asr and the method are printed under the times list, so the rule in use is always visible.

## Adhan scheduling in the APK

The wrapper schedules each prayer with `AlarmManager.setAlarmClock`, the only alarm kind Android delivers exactly in Doze and from a restricted app-standby bucket; it falls back to `setExactAndAllowWhileIdle` and then `setAndAllowWhileIdle` when the system refuses. A daily 00:05 alarm rebuilds the week ahead, so the schedule keeps rolling when the app is not opened, and the boot and time-change receivers rebuild it after a restart or a clock change. The native calculation uses the same rounding as `src/prayer.ts`, so the alarm never lands a minute after the time on the screen, and an alarm that has already fired is not scheduled again. The adhan itself runs in one foreground service with one player and a partial wake lock: a second start for the same prayer is ignored instead of starting over, and if the process is killed mid-adhan the position is restored from disk and playback resumes where it stopped.

Each prayer carries its own sound choice (`notify.sounds`, `full` / `short` / `none`, falling back to `notify.sound`), so the schedule hands every alarm its own value instead of one global setting. `notify.prealert` adds a quiet reminder that many minutes before the adhan: it is scheduled as its own alarm and posts a plain notification ("باقي ١٠ دقايق على المغرب") without starting the adhan service.

A home screen widget (`PrayerWidget`) shows the next prayer and its time. It reads the same `next_at` / `next_label` the scheduler stores, so it is refreshed by every schedule rebuild — after each adhan, after a reboot or a clock change, and after any settings change — and tapping it opens the prayer times screen.
