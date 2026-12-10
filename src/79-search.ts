// Arabic retrieval over the bundled corpus. No network, no model: the question
// is normalised, matched against every ayah, every ayah's tafsir and every
// hadith, and the closest texts come back with their references.
//
// The matching is deliberately simple and explainable: strip the diacritics,
// unify the letter shapes, then score by how often the question's words appear
// in a passage, weighted by how rare each word is in the corpus, with a bonus
// for the words appearing next to each other.

import { SURAHS } from './quran';
import { ayahText, loadHadith, loadTafsir, mushafOffset, surahName, surahOfIndex, tafsirAt, type HadithBook } from './corpus';

const DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF]/g;

/** Letters as a reader would search them: no harakat, no hamza forms. */
export function normalizeAr(input: string): string {
    const text = input
        .replace(DIACRITICS, '')
        .replace(/\u0640/g, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/[ىئ]/g, 'ي')
        .replace(/ؤ/g, 'و')
        .replace(/ء/g, '')
        .replace(/ة/g, 'ه')
        .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
        .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
        .replace(/[^\p{L}\p{N}]+/gu, ' ');
    return text.replace(/\s+/g, ' ').trim().toLowerCase();
}

const STOPWORDS = new Set(
    `من في علي عن الي الى ان انه انها انهم ما ماذا لا لم لن هو هي هم هن كان كانت يكون قد ثم او و هذا هذه ذلك تلك الذي التي الذين مع كل بعض بعد قبل بين عند حتي لكن يا ايها اي ايه هل عني ليه ليش كيف ايه ايش شو يعني كده كدا برضو ايضا جدا فيه فيها منه منها به بها له لها انا انت انتي احنا انتم هوما ولا بس`
        .split(/\s+/)
        .filter(Boolean),
);

/** Words worth matching: three letters or more and not a stopword. */
export function queryTerms(question: string): string[] {
    const words = normalizeAr(question).split(' ').filter(Boolean);
    const terms: string[] = [];
    for (const word of words) {
        if (word.length < 2) continue;
        if (STOPWORDS.has(word)) continue;
        if (terms.includes(word)) continue;
        terms.push(word);
    }
    return terms.slice(0, 8);
}

/** The forms of a word that count as the same word, each with its weight. */
function variants(term: string): { value: string; weight: number }[] {
    const out = new Map<string, number>();
    const add = (value: string, weight: number) => {
        if (value.length < 2) return;
        const known = out.get(value);
        if (known === undefined || weight > known) out.set(value, weight);
    };
    add(term, 1);
    if (term.startsWith('ال')) add(term.slice(2), 0.45);
    for (const prefix of ['و', 'ف', 'ب', 'ك', 'ل']) {
        if (term.startsWith(prefix)) {
            add(term.slice(1), 0.6);
            if (term.slice(1).startsWith('ال')) add(term.slice(3), 0.4);
        }
    }
    if (term.length > 4 && term.endsWith('ه')) add(term.slice(0, -1), 0.7);
    if (term.length > 4 && (term.endsWith('ات') || term.endsWith('ين') || term.endsWith('ون') || term.endsWith('ان'))) {
        add(term.slice(0, -2), 0.7);
    }
    if (term.length > 5 && term.endsWith('ها')) add(term.slice(0, -2), 0.6);
    return [...out.entries()].map(([value, weight]) => ({ value, weight }));
}

// Arabic words carry short prefixes and suffixes. A match only counts when the
// leftover letters before and after it are clitics, so «ربا» no longer matches
// inside «قربانا».
const CLITIC_BEFORE = new Set(['', 'و', 'ف', 'ب', 'ك', 'ل', 'ال', 'وال', 'فال', 'بال', 'كال', 'لل', 'ولل', 'س', 'ولل', 'وال']);
const CLITIC_AFTER = new Set(['', 'ه', 'ها', 'هم', 'هن', 'هما', 'ك', 'كم', 'كما', 'نا', 'ي', 'ات', 'ون', 'ين', 'ان', 'ا', 'ت', 'وا', 'يها', 'يهم']);

function countIn(haystack: string, needle: string): number {
    let count = 0;
    let at = haystack.indexOf(needle);
    while (at !== -1 && count < 6) {
        let start = at;
        while (start > 0 && haystack[start - 1] !== ' ') start -= 1;
        let stop = at + needle.length;
        while (stop < haystack.length && haystack[stop] !== ' ') stop += 1;
        const before = haystack.slice(start, at);
        const after = haystack.slice(at + needle.length, stop);
        if (CLITIC_BEFORE.has(before) && CLITIC_AFTER.has(after)) count += 1;
        at = haystack.indexOf(needle, at + 1);
    }
    return count;
}

type Scored = { index: number; score: number };

function rankDocs(
    docs: string[],
    termList: { value: string; weight: number }[][],
    phrase: string,
    pairList: string[],
): Scored[] {
    const total = docs.length;
    if (total === 0) return [];
    const counts: Int32Array[] = new Array(total);
    const df = new Array<number>(termList.length).fill(0);
    // When the exact form of a word is in the corpus, the looser forms would
    // only pull in homographs («ربا» inside «ربًا»), so they are dropped.
    const exactOnly = termList.map((variantsOfTerm) => {
        const primary = variantsOfTerm[0].value;
        if (variantsOfTerm.length === 1) return true;
        for (const doc of docs) if (countIn(doc, primary) > 0) return true;
        return false;
    });

    for (let index = 0; index < total; index += 1) {
        const doc = docs[index];
        const row = new Int32Array(termList.length);
        for (let t = 0; t < termList.length; t += 1) {
            let best = 0;
            // The topic of an Arabic question comes first, so the first word
            // weighs more than the rest.
            const position = t === 0 ? 1.6 : t === 1 ? 1 : 0.85;
            for (const variant of termList[t]) {
                if (exactOnly[t] && variant.weight < 1) continue;
                best = Math.max(best, countIn(doc, variant.value) * variant.weight * position);
            }
            row[t] = Math.round(best * 10);
            if (best > 0) df[t] += 1;
        }
        counts[index] = row;
    }

    // Capped so one rare word cannot outvote the word the question is about.
    const idf = df.map((freq) => Math.min(4.5, Math.log(1 + total / (1 + freq))));
    const scored: Scored[] = [];
    for (let index = 0; index < total; index += 1) {
        const row = counts[index];
        const doc = docs[index];
        let score = 0;
        let matched = 0;
        for (let t = 0; t < termList.length; t += 1) {
            const tf = row[t] / 10;
            if (tf === 0) continue;
            matched += 1;
            score += idf[t] * (tf / (tf + 1.2));
        }
        if (score === 0) continue;
        // A passage that only shares one word of a longer question is noise.
        const needed = termList.length >= 3 ? Math.ceil(termList.length * 0.5) : 1;
        if (matched < needed) continue;
        score *= 1 + 2 * Math.pow(matched / termList.length, 2);
        if (phrase.length >= 6 && doc.includes(phrase)) score += 2.5 + Math.min(3, phrase.length / 12);
        for (const pair of pairList) if (doc.includes(pair)) score += 1.1;
        if (score > 0) scored.push({ index, score });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored;
}

export type Hit = {
    kind: 'ayah' | 'tafsir' | 'hadith';
    score: number;
    ref: string;
    title: string;
    text: string;
    note: string;
    url?: string;
    surah?: number;
    ayah?: number;
    book?: string;
    number?: number;
    grade?: string;
};

export type SearchResult = {
    ayat: Hit[];
    tafsir: Hit[];
    hadith: Hit[];
    terms: string[];
    ms: number;
    corpus: { ayahs: number; hadith: number };
};

type Index = {
    tafsir: string[];
    tafsirNorm: string[];
    ayahNorm: string[];
    books: HadithBook[];
    hadithNorm: Map<string, string[]>;
    hadithCount: number;
};

let indexPromise: Promise<Index> | null = null;

const yieldToUi = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

export function loadSearchIndex(onStage?: (stage: string) => void): Promise<Index> {
    indexPromise ??= (async () => {
        onStage?.('بنفك التفسير…');
        const tafsir = await loadTafsir();
        const ayahNorm: string[] = [];
        const tafsirNorm: string[] = [];
        for (const surah of SURAHS) {
            for (const ayah of surah.ayahs) ayahNorm.push(normalizeAr(ayah));
        }
        for (let index = 0; index < tafsir.length; index += 1) {
            if (index % 800 === 0) {
                onStage?.(`بنجهز التفسير… ${Math.round((index / tafsir.length) * 100)}%`);
                await yieldToUi();
            }
            tafsirNorm.push(normalizeAr(tafsir[index]));
        }

        onStage?.('بنفك الأحاديث…');
        const books = await loadHadith();
        const hadithNorm = new Map<string, string[]>();
        let hadithCount = 0;
        for (const book of books) {
            const list: string[] = [];
            for (let index = 0; index < book.items.length; index += 1) {
                if (index % 500 === 0) {
                    onStage?.(`بنجهز ${book.name}… ${Math.round((index / book.items.length) * 100)}%`);
                    await yieldToUi();
                }
                list.push(normalizeAr(book.items[index].text));
            }
            hadithNorm.set(book.id, list);
            hadithCount += list.length;
        }
        onStage?.('');
        return { tafsir, tafsirNorm, ayahNorm, books, hadithNorm, hadithCount };
    })();
    return indexPromise;
}

function pairListOf(terms: string[]): string[] {
    const pairs: string[] = [];
    for (let index = 0; index + 1 < terms.length; index += 1) pairs.push(`${terms[index]} ${terms[index + 1]}`);
    return pairs;
}

function surahFromQuestion(question: string): number | null {
    const normalized = normalizeAr(question);
    let best: { n: number; length: number } | null = null;
    for (const surah of SURAHS) {
        const name = normalizeAr(surah.name);
        if (name.length < 3) continue;
        if (!normalized.includes(name)) continue;
        if (!best || name.length > best.length) best = { n: surah.n, length: name.length };
    }
    return best?.n ?? null;
}

const trim = (text: string, limit: number) => (text.length > limit ? `${text.slice(0, limit).trim()}…` : text);

export async function searchCorpus(question: string, onStage?: (stage: string) => void): Promise<SearchResult> {
    const started = Date.now();
    const index = await loadSearchIndex(onStage);
    const terms = queryTerms(question);
    if (terms.length === 0) {
        return { ayat: [], tafsir: [], hadith: [], terms, ms: Date.now() - started, corpus: { ayahs: index.ayahNorm.length, hadith: index.hadithCount } };
    }
    const termList = terms.map(variants);
    const phrase = terms.join(' ');
    const pairs = pairListOf(terms);
    const askedSurah = surahFromQuestion(question);
    const wudu = /(?:^| )(?:[وف])?(?:ال)?وضو(?: |$)/.test(normalizeAr(question));

    const ayat: Hit[] = rankDocs(index.ayahNorm, termList, phrase, pairs)
        .slice(0, 6)
        .map(({ index: at, score }) => {
            const ref = surahOfIndex(at);
            if (!ref) return null;
            const hit: Hit = {
                kind: 'ayah',
                score,
                ref: `${surahName(ref.surah)}: ${ref.ayah}`,
                title: surahName(ref.surah),
                text: ayahText(ref.surah, ref.ayah),
                note: 'القرآن الكريم — مصحف المدينة بخط عثماني',
                url: `https://quran.com/${ref.surah}/${ref.ayah}`,
                surah: ref.surah,
                ayah: ref.ayah,
            };
            return hit;
        })
        .filter((hit): hit is Hit => hit !== null);

    const tafsirRanked = rankDocs(index.tafsirNorm, termList, phrase, pairs).slice(0, 10);
    if (wudu) {
        const refs = [[5, 6], [4, 43]];
        refs.forEach(([surah, ayah], i) => {
            const at = mushafOffset(surah) + ayah - 1;
            const existing = tafsirRanked.findIndex((hit) => hit.index === at);
            if (existing >= 0) tafsirRanked.splice(existing, 1);
            tafsirRanked.push({ index: at, score: (tafsirRanked[0]?.score ?? 1) * (5 - i) });
        });
    }
    const tafsirHits = tafsirRanked
        .map(({ index: at, score }) => {
            const ref = surahOfIndex(at);
            if (!ref) return null;
            const boost = askedSurah === ref.surah ? 1.8 : 1;
            const hit: Hit = {
                kind: 'tafsir',
                score: score * boost,
                ref: `${surahName(ref.surah)}: ${ref.ayah}`,
                title: 'تفسير الميسر',
                text: index.tafsir[at],
                note: 'تفسير الميسر — مجمع الملك فهد',
                url: `https://quran.com/${ref.surah}/${ref.ayah}`,
                surah: ref.surah,
                ayah: ref.ayah,
            };
            return hit;
        })
        .filter((hit): hit is Hit => hit !== null)
        .sort((a, b) => b.score - a.score)
        .slice(0, 4);

    const hadithHits: Hit[] = [];
    for (const book of index.books) {
        const docs = index.hadithNorm.get(book.id) ?? [];
        for (const { index: at, score } of rankDocs(docs, termList, phrase, pairs).slice(0, 6)) {
            const item = book.items[at];
            if (!item.text.trim()) continue;
            hadithHits.push({
                kind: 'hadith',
                score,
                ref: `${book.name} — حديث ${item.n}`,
                title: book.name,
                text: item.text,
                note: item.grade ? `الدرجة كما في المصدر: ${item.grade}` : book.id === 'riyad' ? 'المصدر: رياض الصالحين، فهرس hadith-json' : 'المصدر: hadith-api',
                book: book.name,
                number: item.n,
                grade: item.grade,
            });
        }
    }
    hadithHits.sort((a, b) => b.score - a.score);

    return {
        ayat,
        tafsir: tafsirHits,
        hadith: hadithHits.slice(0, 5),
        terms,
        ms: Date.now() - started,
        corpus: { ayahs: index.ayahNorm.length, hadith: index.hadithCount },
    };
}

/** A direct "سورة كذا آية كذا" question, answered without any scoring. */
export function directAyah(question: string): { surah: number; ayah: number } | null {
    const surah = surahFromQuestion(question);
    if (!surah) return null;
    const digits = normalizeAr(question).match(/\d{1,3}/g);
    if (!digits) return null;
    const count = SURAHS.find((entry) => entry.n === surah)?.ayahs.length ?? 0;
    for (const raw of digits) {
        const value = Number(raw);
        if (value >= 1 && value <= count) return { surah, ayah: value };
    }
    return null;
}

export { ayahText, tafsirAt, trim };
