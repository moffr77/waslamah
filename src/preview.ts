// What a hadith row shows before it is opened.
//
// A known boundary gives the matn. When the boundary is not known the row starts
// at the last turn of the chain before the blessing — but never on a bare verb:
// "قال كان رسول الله ﷺ" leaves the reader with a speaker who was cut off, so the
// start steps back to the "عن …" that carries the narrator's name. A hadith with
// no blessing at all is all chain: it is shown from the start and marked, so the
// screen can set it apart from a matn.
import { matnText } from './matn';
import { blessingPositions } from './matn-split';

const HARAKAT = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g;
/* the words a narrator's chain turns on, written without harakat */
const TURNS = ['قالت', 'قال', 'عن', 'أنها', 'أنه', 'أن'];
const VERBS = ['قالت', 'قال', 'قالوا', 'يقول', 'تقول', 'قلت'];
/* after a bare "قال" these words show the speaker was cut off, not named */
const NOT_A_NAME = [
    'كان', 'كانت', 'كنا', 'سمعت', 'سمع', 'سأل', 'سألت', 'يقول', 'تقول', 'قلت', 'قال', 'قالت',
    'دخل', 'خرج', 'صلى', 'رأيت', 'رأى', 'أنه', 'أن', 'عن', 'إنه', 'يا', 'لا', 'ما', 'من', 'هو', 'هي', 'ثم', 'قد',
];
const WINDOW = 120;

export type HadithPreview = { text: string; isnad: boolean };

/** strip harakat from a slice, keeping a map back to the real indices */
function flatten(text: string): { plain: string; where: number[] } {
    let plain = '';
    const where: number[] = [];
    for (let index = 0; index < text.length; index += 1) {
        if (HARAKAT.test(text[index])) {
            HARAKAT.lastIndex = 0;
            continue;
        }
        HARAKAT.lastIndex = 0;
        plain += text[index];
        where.push(index);
    }
    return { plain, where };
}

/** the last occurrence of `word` in `plain` that starts a word */
function lastWord(plain: string, word: string, before: number): number {
    for (let at = plain.lastIndexOf(`${word} `, before); at >= 0; at = at > 0 ? plain.lastIndexOf(`${word} `, at - 1) : -1) {
        if (at === 0 || plain[at - 1] === ' ') return at;
    }
    return -1;
}

export function hadithPreview(text: string, matn: number): HadithPreview {
    if (matn > 0) return { text: matnText(text, matn), isnad: false };
    const at = blessingPositions(text)[0];
    if (at === undefined) return { text, isnad: true };

    const before = flatten(text.slice(0, at));
    const from = Math.max(0, before.plain.length - WINDOW);
    let start = -1;

    // the last turn inside the window
    let turn = -1;
    for (const word of TURNS) {
        const found = lastWord(before.plain, word, before.plain.length - 1);
        if (found >= from && found > turn) turn = found;
    }
    if (turn >= 0) {
        const word = before.plain.slice(turn).split(' ')[0];
        let bare = false;
        if (VERBS.includes(word)) {
            const after = before.plain.slice(turn + word.length + 1).split(' ').slice(0, 2);
            bare = after.some((next) => NOT_A_NAME.includes(next));
        }
        if (bare) {
            // step back to the "عن …" that names the narrator
            let back = -1;
            for (const word2 of ['عن', 'أنها', 'أنه', 'أن']) {
                const found = lastWord(before.plain, word2, turn - 1);
                if (found > back) back = found;
            }
            start = back >= 0 ? back : 0;
        } else {
            start = turn;
        }
    } else {
        // nothing in the window: take the first "عن …" of the chain, else the start
        let first = -1;
        for (const word of ['عن', 'أنها', 'أنه', 'أن']) {
            const found = before.plain.indexOf(`${word} `);
            if (found >= 0 && (first < 0 || found < first)) first = found;
        }
        start = first >= 0 ? first : 0;
    }

    const cut = text
        .slice(before.where[start] ?? 0)
        .replace(/^[\s:،.»«"“”‘’\u200f\u200e]+/, '')
        .trim();
    return { text: cut.length > 0 ? cut : text, isnad: false };
}
