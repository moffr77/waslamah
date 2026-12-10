// The short surahs ship inside the app as MP3 files under ./audio, so they play
// with no network at all. They are the same reciter and the same source as the
// streamed long surahs, re-encoded to mono 40 kbps to keep the bundle small.

export const BUNDLED_SURAHS: number[] = [1,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114];

export const BUNDLED_BYTES = 6373475;

const SET = new Set(BUNDLED_SURAHS);

export function isBundled(surah: number): boolean {
    return SET.has(surah);
}

export function bundledUrl(surah: number): string {
    return `./audio/${String(surah).padStart(3, '0')}.mp3`;
}

export const BUNDLED_SECONDS: Record<number, number> = {1:51.9,93:65.1,94:43.0,95:64.9,96:95.1,97:45.2,98:126.5,99:60.0,100:70.0,101:62.6,102:62.6,103:27.4,104:58.0,105:48.7,106:42.6,107:57.6,108:24.5,109:54.3,110:35.0,111:41.6,112:21.7,113:33.1,114:50.1};

export function bundledSeconds(surah: number): number {
    return BUNDLED_SECONDS[surah] ?? 0;
}
