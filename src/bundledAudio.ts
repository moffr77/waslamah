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
