// The bundled study corpus: tafsir for every ayah and the hadith books.
//
// Both are stored gzipped and base64-encoded inside the bundle, so nothing is
// fetched at runtime: the app works from file:// in the APK with no network at
// all. They are unpacked the first time they are needed and kept in memory.

import { SURAHS } from './quran';
import { TAFSIR_GZ } from './data/tafsir';
import { HADITH_GZ } from './data/hadith';

export type HadithItem = { n: number; text: string; grade?: string; chapter?: string };
export type HadithBook = { id: string; name: string; items: HadithItem[] };

function b64ToBytes(b64: string): Uint8Array {
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    return bytes;
}

async function inflate(b64: string): Promise<string> {
    const stream = new Blob([b64ToBytes(b64)]).stream();
    const plain = stream.pipeThrough(new DecompressionStream('gzip') as unknown as TransformStream<Uint8Array, Uint8Array>);
    return await new Response(plain).text();
}

let tafsirPromise: Promise<string[]> | null = null;

/** One entry per ayah in mushaf order, 6236 entries. */
export function loadTafsir(): Promise<string[]> {
    tafsirPromise ??= inflate(TAFSIR_GZ).then((text) => JSON.parse(text) as string[]);
    return tafsirPromise;
}

let hadithPromise: Promise<HadithBook[]> | null = null;

export function loadHadith(): Promise<HadithBook[]> {
    hadithPromise ??= inflate(HADITH_GZ).then((text) => {
        const raw = JSON.parse(text) as [string, string, [number, string, string?, string?][]][];
        return raw.map(([id, name, items]) => ({
            id,
            name,
            items: items.map(([n, body, grade, chapter]) => {
                // The source keeps its own line breaks as <br> tags; shown raw they
                // print as literal markup, so they become spaces here.
                const clean = body.replace(/<\s*\/?\s*br\s*\/?\s*>/gi, ' ').replace(/<[^>]*>/g, '').replace(/\s{2,}/g, ' ').trim();
                const item: HadithItem = { n, text: clean };
                if (grade) item.grade = grade;
                if (chapter) item.chapter = chapter;
                return item;
            }),
        }));
    });
    return hadithPromise;
}

export type AyahRef = { surah: number; ayah: number; name: string };

let refs: AyahRef[] | null = null;
let offsets: number[] | null = null;

export function ayahRefs(): AyahRef[] {
    if (!refs) {
        const list: AyahRef[] = [];
        for (const surah of SURAHS) {
            for (let ayah = 1; ayah <= surah.ayahs.length; ayah += 1) list.push({ surah: surah.n, ayah, name: surah.name });
        }
        refs = list;
    }
    return refs;
}

export function mushafOffset(surah: number): number {
    if (!offsets) {
        const list: number[] = [];
        let total = 0;
        for (const entry of SURAHS) {
            list[entry.n] = total;
            total += entry.ayahs.length;
        }
        offsets = list;
    }
    return offsets[surah] ?? 0;
}

/** Which surah and ayah a mushaf-order index belongs to. */
export function surahOfIndex(index: number): { surah: number; ayah: number } | null {
    for (const entry of SURAHS) {
        const start = mushafOffset(entry.n);
        if (index >= start && index < start + entry.ayahs.length) return { surah: entry.n, ayah: index - start + 1 };
    }
    return null;
}

export function tafsirAt(list: string[], surah: number, ayah: number): string {
    const index = mushafOffset(surah) + ayah - 1;
    return list[index] ?? '';
}

export function ayahText(surah: number, ayah: number): string {
    const entry = SURAHS.find((item) => item.n === surah);
    return entry?.ayahs[ayah - 1] ?? '';
}

export function surahName(surah: number): string {
    return SURAHS.find((item) => item.n === surah)?.name ?? '';
}

export const CORPUS_SOURCES = {
    tafsir: 'تفسير الميسر (مجمع الملك فهد لطباعة المصحف الشريف)',
    hadith: 'صحيح البخاري وصحيح مسلم والأربعون النووية (hadith-api)، ورياض الصالحين (hadith-json)',
};
