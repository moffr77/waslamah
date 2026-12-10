// Length of every full surah in the Alafasy recording the app streams
// (server8.mp3quran.net/afs/NNN.mp3, constant 128 kbps). The player shows the
// right total from the first frame instead of 0:00, and seeking works before
// the file has loaded. Seconds come from each file's byte length; the bundled
// short surahs use their own exact lengths from bundledAudio.ts.

export const SURAH_SECONDS: number[] = [0, 52.4, 7540.1, 4650.3, 4786.1, 3767.5, 4335.8, 4973.1, 1823.8, 3625.0, 2690.9, 2771.9, 2525.4, 1216.9, 1227.7, 955.2, 2529.3, 2114.1, 1996.2, 1283.2, 1628.2, 1570.6, 1772.9, 1485.7, 1841.0, 1102.0, 1833.0, 1572.5, 1904.2, 1271.2, 1171.5, 715.5, 524.4, 1743.0, 1143.2, 1057.3, 1060.2, 1450.0, 1070.1, 1630.2, 1568.0, 1160.8, 1170.2, 1228.7, 577.1, 649.8, 957.8, 738.3, 722.0, 501.5, 560.3, 545.1, 485.7, 461.9, 483.1, 679.6, 717.4, 809.1, 613.7, 626.9, 451.9, 293.1, 214.1, 258.7, 325.0, 361.6, 358.0, 455.9, 456.5, 406.3, 318.4, 281.4, 335.3, 244.5, 324.8, 212.1, 315.4, 285.6, 292.6, 256.9, 220.8, 158.8, 137.2, 310.7, 160.6, 198.6, 100.7, 108.2, 134.6, 213.4, 120.5, 84.9, 112.0, 65.6, 43.5, 65.4, 95.6, 45.6, 126.9, 60.4, 70.5, 63.0, 63.0, 27.9, 58.5, 49.1, 43.0, 58.0, 25.0, 54.7, 35.4, 42.0, 22.1, 33.5, 50.5];

export function surahSeconds(surah: number): number {
    return SURAH_SECONDS[surah] ?? 0;
}
