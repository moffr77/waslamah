// Every request this app makes goes through the WebView's own fetch, so the
// body arrives as bytes and is decoded here as UTF-8, once. Some Android
// wrappers hand a body back as a string that was decoded with the wrong
// charset (Arabic turns into boxes or Ø£ØÙ…), or hand back the compressed
// bytes still gzipped. Both are repaired here instead of reaching the screen.

const utf8 = new TextDecoder('utf-8');
const ARABIC = /[\u0600-\u06FF]/;
const BROKEN_LATIN = /[\u00C2\u00C3\u00D8\u00D9\u00E2]/;

function fromLatin1(input: string): string {
    const bytes = new Uint8Array(input.length);
    for (let index = 0; index < input.length; index += 1) bytes[index] = input.charCodeAt(index) & 0xff;
    return utf8.decode(bytes);
}

function replacementCount(input: string): number {
    let count = 0;
    for (const char of input) if (char === '\uFFFD') count += 1;
    return count;
}

/** Undo a body that was decoded as latin1 instead of UTF-8. Leaves good text alone. */
export function repairText(input: string): string {
    if (!input) return input;
    const hasReplacement = input.includes('\uFFFD');
    const looksDoubleEncoded = !ARABIC.test(input) && BROKEN_LATIN.test(input);
    if (!hasReplacement && !looksDoubleEncoded) return input;
    const fixed = fromLatin1(input);
    if (!fixed) return input;
    if (looksDoubleEncoded) return ARABIC.test(fixed) ? fixed : input;
    return replacementCount(fixed) <= replacementCount(input) ? fixed : input;
}

async function gunzip(buffer: ArrayBuffer): Promise<ArrayBuffer> {
    const head = new Uint8Array(buffer, 0, 2);
    const gzipped = head[0] === 0x1f && head[1] === 0x8b;
    if (!gzipped) return buffer;
    const stream = new Blob([buffer]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(stream).arrayBuffer();
}

/** Read a JSON body as UTF-8 text and parse it. */
export async function readJson<T>(response: Response): Promise<T> {
    let buffer = await response.arrayBuffer();
    const declared = (response.headers.get('content-encoding') ?? '').toLowerCase();
    if (declared.includes('gzip') || declared.includes('br') || declared.includes('deflate')) {
        // fetch normally unwraps this; when something in between did not, the
        // bytes are still compressed and only gzip can be undone here.
        try {
            buffer = await gunzip(buffer);
        } catch {
            // not actually compressed; keep the bytes as they are
        }
    } else {
        buffer = await gunzip(buffer);
    }
    return JSON.parse(repairText(utf8.decode(new Uint8Array(buffer)))) as T;
}
