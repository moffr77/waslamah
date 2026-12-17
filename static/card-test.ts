// Checks the share card never cuts a hadith and never shrinks below a readable
// size. The layout decision is pure (it takes a measuring function), so this runs
// in Node with a fixed character width; the browser check then confirms the same
// with the real Amiri face.
//
//   npm run test:card
import { gunzipSync } from 'node:zlib';
import { HADITH_GZ } from '../src/data/hadith';
import { MATN_OFFSETS } from '../src/data/matn';
import { layoutCard } from '../src/shareCard';
import { matnText } from '../src/matn';
import { tidy } from '../src/tidy';

let failures = 0;
function check(label: string, ok: boolean, detail = ''): void {
    console.log(`${ok ? 'PASS' : 'FAIL'} ${label}${detail ? ` — ${detail}` : ''}`);
    if (!ok) failures += 1;
}

// a fixed measure: Amiri at size S averages about 0.52 em per character for this
// text, which is close enough to decide fit the way the browser does
const measure = (text: string, size: number): number => text.length * size * 0.52;
const normalise = (text: string): string => text.replace(/\s+/g, ' ').trim();

const raw = JSON.parse(gunzipSync(Buffer.from(HADITH_GZ, 'base64')).toString('utf8')) as [
    string,
    string,
    [number, string, string?, string?][],
][];
const corpus: { book: string; n: number; text: string }[] = [];
for (const [id, , items] of raw) for (const [n, body] of items) corpus.push({ book: id, n, text: tidy(body) });
const offsets = MATN_OFFSETS.split(',').map(Number);

// 1. wrapping never changes a character of the text it is given
let changed = 0;
let worst = '';
let longest = { length: 0, text: '', book: '', n: 0 };
for (let index = 0; index < corpus.length; index += 1) {
    const offset = offsets[index];
    if (offset <= 0) continue;
    const card = matnText(corpus[index].text, offset);
    if (card.length > longest.length) longest = { length: card.length, text: card, book: corpus[index].book, n: corpus[index].n };
    const layout = layoutCard(card, measure);
    if (normalise(layout.lines.join(' ')) !== normalise(card)) {
        changed += 1;
        if (!worst) worst = `${corpus[index].book} ${corpus[index].n}`;
    }
}
check('الالتفاف مش بيغيّر ولا حرف في أي متن في الكورpus', changed === 0, `${changed} مخالف${worst ? ` · ${worst}` : ''}`);
check('أطول متن اتلقى في الكورpus', longest.length > 0, `${longest.book} ${longest.n} · ${longest.length} حرف`);

// 2. the longest matn: no cut card, an honest refusal instead
const longLayout = layoutCard(longest.text, measure);
check(
    'أطول متن (٤٤٨٦ حرف) مبيتعملوش كارت مقصوص',
    normalise(longLayout.lines.join(' ')) === normalise(longest.text),
    `${longLayout.lines.length} سطر عند ${longLayout.size}px · fits=${longLayout.fits}`,
);
check('أطول متن بيرجع «مش داخل» عند أصغر حجم مقروء', longLayout.fits === false, `size ${longLayout.size}px`);
check('أصغر حجم مسموح على الكارت ٢٦px ومش بينزل تحته', longLayout.size >= 26, `${longLayout.size}px`);

// 3. a normal matn does fit, and a short one gets the large face
const bukhari1 = corpus.findIndex((item) => item.book === 'bukhari' && item.n === 1);
const normal = matnText(corpus[bukhari1].text, offsets[bukhari1]);
const normalLayout = layoutCard(normal, measure);
check('متن البخاري ١ داخل على الكارت', normalLayout.fits === true, `${normalLayout.size}px · ${normalLayout.lines.length} سطر`);
const short = layoutCard('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', measure);
check('الآية القصيرة بتاخد الخط الكبير', short.fits === true && short.size >= 60, `${short.size}px`);

console.log(failures === 0 ? 'PASS' : `FAIL ${failures}`);
process.exit(failures === 0 ? 0 : 1);
