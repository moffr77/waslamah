// Cleanup applied once to the source text of the study corpus, so every screen
// shows the same wording and the punctuation sits where Arabic puts it.

const SPACE_BEFORE_PUNCT = /\s+([،؛؟!:])/g;
const YAA_FIXES: [RegExp, string][] = [
    [/\bالوحى\b/g, 'الوحي'],
    [/\bوالوحى\b/g, 'والوحي'],
    [/\bالنبى\b/g, 'النبي'],
    [/\bوالنبى\b/g, 'والنبي'],
    [/\bللنبى\b/g, 'للنبي'],
    [/\bالذى\b/g, 'الذي'],
    [/\bوالذى\b/g, 'والذي'],
    [/\bبالذى\b/g, 'بالذي'],
    [/\bاللذى\b/g, 'اللذي'],
    [/\bالتى\b/g, 'التي'],
    [/\bوالتى\b/g, 'والتي'],
    [/\bبالتى\b/g, 'بالتي'],
];

export function tidy(text: string): string {
    let out = text
        .replace(/<\s*\/?\s*br\s*\/?>/gi, ' ')
        .replace(/<[^>]*>/g, '')
        .replace(SPACE_BEFORE_PUNCT, '$1')
        .replace(/\s{2,}/g, ' ')
        .trim();
    for (const [pattern, fixed] of YAA_FIXES) out = out.replace(pattern, fixed);
    // "أبى" is a name (أبي هريرة) in the chains of narration and a verb (refused)
    // elsewhere. Only the verb keeps the alef maqsura.
    out = out.replace(/أبى/g, (match, offset: number, whole: string) => {
        const before = whole.slice(Math.max(0, offset - 2), offset);
        const after = whole.slice(offset + 3, offset + 12);
        const verb = /ف$/.test(before) || /^\s+(أن|أنه|أنها|عليهم|إلا|عن)\b/.test(after);
        return verb ? match : 'أبي';
    });
    return out;
}
