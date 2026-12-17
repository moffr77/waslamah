// What a hadith row shows before it is opened.
//
// A known boundary gives the matn. When the boundary is not known the row starts
// at the last "قال / عن / أن" before the blessing, so the reader lands on
// "قال رسول الله ﷺ ..." rather than on a chain of narrators. A hadith with no
// blessing at all is all chain: it is shown from the start and marked, so the
// screen can set it apart from a matn.
import { matnText } from './matn';
import { blessingPositions } from './matn-split';

const HARAKAT = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g;
/* the words a narrator's chain turns on, written without harakat */
const TURNS = ['قالت', 'قال', 'عن', 'أنها', 'أنه', 'أن'];
const WINDOW = 90;

export type HadithPreview = { text: string; isnad: boolean };

export function hadithPreview(text: string, matn: number): HadithPreview {
    if (matn > 0) return { text: matnText(text, matn), isnad: false };
    const at = blessingPositions(text)[0];
    if (at === undefined) return { text, isnad: true };

    // look for the last turn of phrase before the blessing, ignoring harakat
    const from = Math.max(0, at - WINDOW);
    const window = text.slice(from, at);
    let plain = '';
    const where: number[] = [];
    for (let index = 0; index < window.length; index += 1) {
        if (HARAKAT.test(window[index])) {
            HARAKAT.lastIndex = 0;
            continue;
        }
        HARAKAT.lastIndex = 0;
        plain += window[index];
        where.push(index);
    }
    let turn = -1;
    for (const word of TURNS) {
        for (let at2 = plain.lastIndexOf(`${word} `); at2 >= 0; at2 = at2 > 0 ? plain.lastIndexOf(`${word} `, at2 - 1) : -1) {
            if (at2 === 0 || plain[at2 - 1] === ' ') {
                if (at2 > turn) turn = at2;
                break;
            }
        }
    }
    let start: number;
    if (turn >= 0) start = from + where[turn];
    else {
        const back = Math.max(0, at - 30);
        const space = text.indexOf(' ', back);
        start = space > 0 && space < at ? space + 1 : back;
    }
    const cut = text.slice(start).replace(/^[\s:،.»«"“”‘’\u200f\u200e]+/, '').trim();
    return { text: cut.length > 0 ? cut : text, isnad: false };
}
