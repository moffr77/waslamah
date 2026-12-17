// One reciter, one file per surah. The audio is downloaded once and kept on the
// phone in IndexedDB, so after the first play a surah works with no network.
// Playback is a single audio element for the whole surah: no per-ayah tracks.

import { bundledSeconds, isBundled, bundledUrl } from './bundledAudio';
import { QURAN_FONT_B64, QURAN_FONT_FAMILY } from './fonts';
import { arDigits } from './prayer';

export type Reciter = { id: string; name: string; host: string; folder: string };

export const RECITERS: Reciter[] = [
    { id: 'alafasy', name: 'مشاري راشد العفاسي', host: 'https://server8.mp3quran.net', folder: 'afs' },
];

export const RECITER = RECITERS[0];

export function surahUrl(surah: number, reciter: Reciter = RECITER): string {
    return `${reciter.host}/${reciter.folder}/${String(surah).padStart(3, '0')}.mp3`;
}

export type PlayerState = {
    surah: number;
    playing: boolean;
    loading: boolean;
    error: string;
    position: number;
    duration: number;
    rate: number;
    repeat: boolean;
    cached: boolean;
    saving: boolean;
};

const initial: PlayerState = {
    surah: 0,
    playing: false,
    loading: false,
    error: '',
    position: 0,
    duration: 0,
    rate: 1,
    repeat: false,
    cached: false,
    saving: false,
};

let state: PlayerState = initial;
const listeners = new Set<() => void>();

function emit(patch: Partial<PlayerState>) {
    state = { ...state, ...patch };
    for (const listener of listeners) listener();
}

export function subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

export function snapshot(): PlayerState {
    return state;
}

let audio: HTMLAudioElement | null = null;
let currentUrl: string | null = null;

function element(): HTMLAudioElement {
    if (audio) return audio;
    const node = new Audio();
    node.preload = 'metadata';
    node.addEventListener('playing', () => emit({ playing: true, loading: false }));
    node.addEventListener('pause', () => emit({ playing: false }));
    node.addEventListener('waiting', () => emit({ loading: true }));
    node.addEventListener('canplay', () => emit({ loading: false }));
    const syncDuration = () => {
        if (Number.isFinite(node.duration) && node.duration > 0) emit({ duration: node.duration });
    };
    node.addEventListener('loadedmetadata', syncDuration);
    node.addEventListener('durationchange', syncDuration);
    node.addEventListener('loadeddata', syncDuration);
    node.addEventListener('canplaythrough', syncDuration);
    node.addEventListener('timeupdate', () => emit({ position: node.currentTime }));
    node.addEventListener('ended', () => {
        if (state.repeat) {
            node.currentTime = 0;
            void node.play();
            return;
        }
        emit({ playing: false, position: node.duration || 0 });
    });
    node.addEventListener('error', () => emit({ error: 'تعذّر تشغيل التلاوة. تأكّد من الاتصال أول مرة.', playing: false, loading: false }));
    audio = node;
    return node;
}

/* ------------------------------------------------------------ offline cache */

const DB_NAME = 'waslamah-audio';
const STORE = 'surah';
const objectUrls = new Map<number, string>();

function openDb(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 1);
        request.onupgradeneeded = () => {
            const db = request.result;
            if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error ?? new Error('indexedDB'));
    });
}

function tx(db: IDBDatabase, mode: IDBTransactionMode): IDBObjectStore {
    return db.transaction(STORE, mode).objectStore(STORE);
}

export async function cachedUrl(surah: number): Promise<string | null> {
    const ready = objectUrls.get(surah);
    if (ready) return ready;
    try {
        const db = await openDb();
        const blob = await new Promise<Blob | undefined>((resolve, reject) => {
            const request = tx(db, 'readonly').get(surah);
            request.onsuccess = () => resolve(request.result as Blob | undefined);
            request.onerror = () => reject(request.error);
        });
        if (!blob) return null;
        const url = URL.createObjectURL(blob);
        objectUrls.set(surah, url);
        return url;
    } catch {
        return null;
    }
}

export async function cachedSurahs(): Promise<number[]> {
    try {
        const db = await openDb();
        const keys = await new Promise<IDBValidKey[]>((resolve, reject) => {
            const request = tx(db, 'readonly').getAllKeys();
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
        return keys.filter((key): key is number => typeof key === 'number');
    } catch {
        return [];
    }
}

async function saveBlob(surah: number, blob: Blob): Promise<boolean> {
    try {
        const db = await openDb();
        await new Promise<void>((resolve, reject) => {
            const transaction = db.transaction(STORE, 'readwrite');
            transaction.oncomplete = () => resolve();
            transaction.onabort = () => reject(transaction.error);
            transaction.objectStore(STORE).put(blob, surah);
        });
        objectUrls.set(surah, URL.createObjectURL(blob));
        return true;
    } catch {
        return false;
    }
}

/** Download the surah and keep it, so it plays offline from now on. */
export async function downloadSurah(surah: number, onProgress?: (percent: number) => void): Promise<boolean> {
    if (await cachedUrl(surah)) {
        onProgress?.(100);
        return true;
    }
    emit({ saving: true });
    try {
        const response = await fetch(surahUrl(surah));
        if (!response.ok || response.status === 206) throw new Error(String(response.status));
        const total = Number(response.headers.get('content-length') ?? 0);
        let blob: Blob;
        if (response.body && total > 0) {
            const reader = response.body.getReader();
            const chunks: Uint8Array[] = [];
            let received = 0;
            for (;;) {
                const { done, value } = await reader.read();
                if (done) break;
                if (value) {
                    chunks.push(value);
                    received += value.byteLength;
                    onProgress?.(Math.min(99, Math.round((received / total) * 100)));
                }
            }
            blob = new Blob(chunks as BlobPart[], { type: 'audio/mpeg' });
        } else {
            blob = await response.blob();
        }
        const ok = await saveBlob(surah, blob);
        onProgress?.(ok ? 100 : 0);
        emit({ saving: false, cached: ok });
        return ok;
    } catch {
        emit({ saving: false });
        return false;
    }
}

/** Remove a saved surah to free space on the phone. */
export async function deleteSurah(surah: number): Promise<boolean> {
    try {
        const db = await openDb();
        await new Promise<void>((resolve, reject) => {
            const transaction = db.transaction(STORE, 'readwrite');
            transaction.oncomplete = () => resolve();
            transaction.onabort = () => reject(transaction.error);
            transaction.objectStore(STORE).delete(surah);
        });
        const url = objectUrls.get(surah);
        if (url && currentUrl === url) stop();
        if (url) URL.revokeObjectURL(url);
        objectUrls.delete(surah);
        return true;
    } catch { return false; }
}

/* ------------------------------------------------------------------ playing */

export async function play(surah: number, reciter: Reciter = RECITER): Promise<void> {
    const node = element();
    if (state.surah === surah && currentUrl) {
        try {
            await node.play();
        } catch {
            emit({ error: 'المتصفح رفض التشغيل.' });
        }
        return;
    }
    stop();
    const offline = (await cachedUrl(surah)) ?? (isBundled(surah) ? bundledUrl(surah) : null);
    currentUrl = offline ?? surahUrl(surah, reciter);
    node.src = currentUrl;
    node.playbackRate = state.rate;
    const known = isBundled(surah) ? bundledSeconds(surah) : 0;
    emit({ surah, error: '', loading: true, position: 0, duration: known, cached: Boolean(offline) });
    // Some WebViews never report a duration until well after playback starts, so
    // ask the element for it for a while and keep the bundled length meanwhile.
    let tries = 0;
    const poll = window.setInterval(() => {
        tries += 1;
        const value = node.duration;
        if (Number.isFinite(value) && value > 0) {
            emit({ duration: value });
            window.clearInterval(poll);
        } else if (tries > 40) {
            window.clearInterval(poll);
        }
    }, 500);
    try {
        await node.play();
    } catch {
        emit({ error: 'المتصفح رفض التشغيل.' });
    }

}

export function pause() {
    audio?.pause();
    emit({ playing: false });
}

export function toggle(surah: number, reciter: Reciter = RECITER) {
    if (state.surah === surah && state.playing) {
        pause();
        return;
    }
    void play(surah, reciter);
}

export function stop() {
    if (audio) {
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
    }
    currentUrl = null;
    emit({ playing: false, position: 0, duration: 0, loading: false });
}

export function seek(seconds: number) {
    if (!audio) return;
    audio.currentTime = Math.max(0, seconds);
    emit({ position: audio.currentTime });
}

export function setRate(rate: number) {
    if (audio) audio.playbackRate = rate;
    emit({ rate });
}

export function setRepeat(repeat: boolean) {
    emit({ repeat });
}

export function formatTime(seconds: number): string {
    const total = Math.max(0, Math.floor(seconds));
    const minutes = Math.floor(total / 60);
    const rest = total % 60;
    return arDigits(`${minutes}:${String(rest).padStart(2, '0')}`);
}

/* --------------------------------------------------------------- the font */

let fontInjected = false;

/** Add the bundled Quran face once, as a data URI so no file has to load. */
export function ensureQuranFont() {
    // The bundle ships the font as a real file with a static @font-face, so this
    // only adds the embedded copy when that file did not load (for example when
    // the app is opened from a single HTML file with no assets beside it).
    try {
        if (document.fonts && document.fonts.check('16px "Uthmanic Hafs"')) return;
    } catch {
        // Older engines without the Font Loading API fall through to the embed.
    }
    if (fontInjected || typeof document === 'undefined') return;
    fontInjected = true;
    const style = document.createElement('style');
    style.setAttribute('data-quran-font', '');
    style.textContent = `@font-face{font-family:'${QURAN_FONT_FAMILY}';font-style:normal;font-weight:400;font-display:swap;src:url(data:font/woff2;base64,${QURAN_FONT_B64}) format('woff2');}`;
    document.head.appendChild(style);
}
