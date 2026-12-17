// The rule that decides where a hadith's matn starts, in one place: used by the
// build that writes src/data/matn.ts, and by the test that checks it. The app
// never runs this at display time.
//
// A wrong cut changes the meaning of a hadith, so anything uncertain is refused
// and the card shows the whole text instead. The guard is "the blessing appears
// exactly once": that alone is what stops a cut inside the matn. The usual shape
// "حدثنا فلان قال قال رسول الله ﷺ: ..." has a short chain and a long matn, so the
// blessing sits early; its position is not evidence of anything.
//   1. the blessing "صلى الله عليه وسلم" appears exactly once;
//   2. at least 20 characters of matn follow it;
//   3. the matn does not still contain the blessing;
//   4. the matn does not contain a chain word (حدثنا / حدثني / أخبرنا / أخبرني).
export const MARKER = 'صلى الله عليه وسلم';
export const MIN_MATN = 20;
const HARAKAT = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g;
/** words that only ever belong to the chain of narrators */
export const CHAIN = /(حدثنا|حدثني|أخبرنا|أخبرني|حَدَّثَنَا|حَدَّثَنِي|أَخْبَرَنَا|أَخْبَرَنِي)/;

export type Reason = 'ok' | 'no-marker' | 'many-markers' | 'too-short' | 'chain-left';

/** The text without harakat, plus a map from each plain index back to the real one. */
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

/** Where the blessing starts, as indices into the real text. */
export function blessingPositions(text: string): number[] {
    const { plain, where } = flatten(text);
    const found: number[] = [];
    let from = 0;
    for (;;) {
        const at = plain.indexOf(MARKER, from);
        if (at < 0) break;
        found.push(where[at]);
        from = at + 1;
    }
    return found;
}

/** Drop the leftover "يقول:" / "قال:" and any quote marks around the matn. */
function cleanStart(rest: string): string {
    let out = rest;
    for (let pass = 0; pass < 3; pass += 1) {
        out = out.replace(/^[\s:،.»«"“”‘’\u200f\u200e\n]+/, '');
        out = out.replace(/^(يَقُولُ|يَقُولُ:|قَالَ|قَالَ:|قَالَتْ|أَنَّ|أَنَّهُ|أَنَّهَا|أَنَّ رَسُولَ)\s*:?\s*/, '');
    }
    return out.replace(/[\s:،.»«"“”‘’\u200f\u200e\n]+$/, '').trim();
}

export function matnBoundary(text: string): { offset: number; reason: Reason } {
    const { plain, where } = flatten(text);
    const firstPlain = plain.indexOf(MARKER);
    if (firstPlain < 0) return { offset: -1, reason: 'no-marker' };
    if (plain.indexOf(MARKER, firstPlain + 1) >= 0) return { offset: -1, reason: 'many-markers' };
    const start = where[firstPlain];
    // the marker is longer in the text than in `plain` because of its harakat
    const afterMarker = where[firstPlain + MARKER.length];
    const end = afterMarker === undefined ? text.length : afterMarker;
    const matn = cleanStart(text.slice(end));
    if (matn.length < MIN_MATN) return { offset: -1, reason: 'too-short' };
    const offset = text.indexOf(matn, end);
    if (offset < 0) return { offset: -1, reason: 'too-short' };
    if (blessingPositions(matn).length > 0) return { offset: -1, reason: 'many-markers' };
    if (CHAIN.test(matn)) return { offset: -1, reason: 'chain-left' };
    return { offset, reason: 'ok' };
}
