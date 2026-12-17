// Where the matn (the part of a hadith people quote) starts in each hadith of
// the corpus. The boundary was decided once, at build time, by
// static/matn-build.ts and shipped as data: a character offset, or -1 when it
// could not be established with certainty.
//
// -1 is not a failure to hide: it means the app shows the whole hadith, chain
// included. Nothing here searches the text at display time, so no card can cut a
// hadith in the wrong place.
import { MATN_OFFSETS } from './data/matn';

export { MATN_STATS } from './data/matn';

let offsets: number[] | null = null;

function table(): number[] {
    offsets ??= MATN_OFFSETS.split(',').map((value) => Number(value));
    return offsets;
}

/** The offset for the hadith at this position in the corpus, or -1. */
export function matnOffsetAt(index: number): number {
    const value = table()[index];
    return Number.isFinite(value) ? value : -1;
}

/** The text to put on a card: the matn when the boundary is known, else all of it. */
export function matnText(text: string, offset: number): string {
    if (offset <= 0 || offset >= text.length) return text;
    // the matn runs to the end of the hadith; the source's closing quote and
    // final full stop belong to the text, not to the quote on the card
    const cut = text.slice(offset).replace(/[\s:،.»«"“”‘’\u200f\u200e]+$/, '').trim();
    return cut.length > 0 ? cut : text;
}
