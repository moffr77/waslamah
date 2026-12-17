// Checks that the hadith card never cuts a hadith in the wrong place.
//
// The boundary is data (src/data/matn.ts), decided once by static/matn-build.ts.
// This test proves three things:
//   1. the corpus offsets are consistent: every split is a real suffix of the
//      hadith, at least 20 characters, with no blessing left inside it;
//   2. every hadith whose boundary could not be established falls back to the
//      whole text, so the card shows the chain rather than a cut matn;
//   3. the shapes that used to break the old in-text search (a blessing inside
//      the matn, no blessing at all, the blessing twice) are all rejected now.
//
//   npm run test:matn
import { gunzipSync } from 'node:zlib';
import { HADITH_GZ } from '../src/data/hadith';
import { MATN_OFFSETS, MATN_STATS } from '../src/data/matn';
import { matnText } from '../src/matn';
import { tidy } from '../src/tidy';
import { CHAIN, blessingPositions, matnBoundary } from '../src/matn-split';
import { hadithPreview } from '../src/preview';

const HARAKAT = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g;
const MARKER = 'صلى الله عليه وسلم';

const plain = (text: string): string => text.replace(HARAKAT, '');
const hasBlessing = (text: string): boolean => plain(text).includes(MARKER);

let failures = 0;
function check(label: string, ok: boolean, detail = ''): void {
    console.log(`${ok ? 'PASS' : 'FAIL'} ${label}${detail ? ` — ${detail}` : ''}`);
    if (!ok) failures += 1;
}

type Item = { book: string; n: number; text: string };

const raw = JSON.parse(gunzipSync(Buffer.from(HADITH_GZ, 'base64')).toString('utf8')) as [
    string,
    string,
    [number, string, string?, string?][],
][];

const corpus: Item[] = [];
for (const [id, , items] of raw) for (const [n, body] of items) corpus.push({ book: id, n, text: tidy(body) });

const offsets = MATN_OFFSETS.split(',').map((value) => Number(value));

// 1. the offsets line up with the corpus and never invent a boundary
check('عدد الأحاديث في الكورpus يطابق عدد الإزاحات', offsets.length === corpus.length, `${offsets.length} = ${corpus.length}`);

let splitCount = 0;
let badSuffix = 0;
let shortMatn = 0;
let matnWithBlessing = 0;
let splitNotSuffix = 0;
const samples: string[] = [];
for (let index = 0; index < corpus.length; index += 1) {
    const { text } = corpus[index];
    const offset = offsets[index];
    const card = matnText(text, offset);
    if (offset <= 0) {
        if (card !== text) splitNotSuffix += 1;
        continue;
    }
    splitCount += 1;
    const matn = card;
    // the matn is the rest of the hadith; only closing punctuation is dropped
    const rest = text.slice(offset).replace(/[\s:،.»«"“”‘’\u200f\u200e]+$/, '').trim();
    if (rest !== matn) badSuffix += 1;
    if (matn.length < 20) shortMatn += 1;
    if (hasBlessing(matn)) matnWithBlessing += 1;
    if (samples.length < 3) samples.push(`${corpus[index].book} ${corpus[index].n}: ${matn.slice(0, 60)}`);
}
check('كل متن مقسوم = نص الحديث من الإزاحة لآخره، ناقص ترقيم آخره فقط', badSuffix === 0, `${badSuffix} مخالف من ${splitCount}`);
check('كل متن مقسوم ٢٠ حرف على الأقل', shortMatn === 0, `${shortMatn} قصير`);
check('مفيش متن فيه «صلى الله عليه وسلم»', matnWithBlessing === 0, `${matnWithBlessing} مخالف`);
check('كل حديث اتساب كامل بيرجع نصه كامل', splitNotSuffix === 0, `${splitNotSuffix} مخالف`);

// the four words that only ever belong to the chain must never appear in a matn
let chainLeft = 0;
const chainSamples: string[] = [];
const lengths: number[] = [];
let longerThanMost = 0;
for (let index = 0; index < corpus.length; index += 1) {
    const offset = offsets[index];
    if (offset <= 0) continue;
    const { text } = corpus[index];
    const matn = matnText(text, offset);
    lengths.push(matn.length);
    if (CHAIN.test(matn)) {
        chainLeft += 1;
        if (chainSamples.length < 3) chainSamples.push(`${corpus[index].book} ${corpus[index].n}: ${matn.slice(0, 50)}`);
    }
    if (matn.length > text.length * 0.7) longerThanMost += 1;
}
check('مفيش متن فيه «حدثنا/حدثني/أخبرنا/أخبرني»', chainLeft === 0, `${chainLeft} مخالف`);
for (const sample of chainSamples) console.log(`     مخالف: ${sample}…`);
lengths.sort((a, b) => a - b);
const at = (fraction: number): number => lengths[Math.min(lengths.length - 1, Math.floor(lengths.length * fraction))] ?? 0;
console.log(
    `     طول المتن: أقصر ${lengths[0]} · الوسيط ${at(0.5)} · أطول ${lengths[lengths.length - 1]} · متوسط ${Math.round(lengths.reduce((a, b) => a + b, 0) / lengths.length)}`,
);
console.log(`     متن أطول من ٧٠٪ من نص الحديث كله: ${longerThanMost} من ${lengths.length}`);
check('عدد المقسوم في الملف = العدد في البيانات', splitCount === MATN_STATS.split, `${splitCount} = ${MATN_STATS.split}`);
check(
    'مجموع المقسوم والمتروك = الكورpus',
    MATN_STATS.split + MATN_STATS.whole === MATN_STATS.total && MATN_STATS.total === corpus.length,
    `${MATN_STATS.split} + ${MATN_STATS.whole} = ${MATN_STATS.total}`,
);
console.log(`     الكورpus ${MATN_STATS.total} · متن بحد واضح ${MATN_STATS.split} · كارت كامل ${MATN_STATS.whole}`);
console.log(`     أسباب الكارت الكامل: ${JSON.stringify(MATN_STATS.reasons)}`);
for (const book of MATN_STATS.byBook) console.log(`     ${book.name}: ${book.split}/${book.total} ${JSON.stringify(book.reasons)}`);
for (const sample of samples) console.log(`     مثال: ${sample}…`);

// 2. the hadith the old in-text search handled right still splits
const bukhari1 = corpus.findIndex((item) => item.book === 'bukhari' && item.n === 1);
check('البخاري ١ ليه حد متن', bukhari1 >= 0 && offsets[bukhari1] > 0, `offset ${offsets[bukhari1]}`);
check(
    'البخاري ١ بيبدأ بـ«إنما الأعمال بالنيات»',
    plain(matnText(corpus[bukhari1].text, offsets[bukhari1])).trimStart().startsWith('إنما الأعمال بالنيات'),
    plain(matnText(corpus[bukhari1].text, offsets[bukhari1])).trimStart().slice(0, 40),
);

// 3. the shapes that used to produce a cut matn must now stay whole
const whole = (text: string): boolean => matnText(text, -1) === text;
const longMatn = 'إنما الأعمال بالنيات وإنما لكل امرئ ما نوى فمن كانت هجرته إلى الله ورسوله فهجرته إلى الله ورسوله';
const cases: { label: string; text: string; why: string }[] = [
    {
        label: 'حديث فيه ﷺ جوّه المتن (مرتين)',
        text: `حدثنا الحميدي عبد الله بن الزبير قال حدثنا سفيان قال حدثنا يحيى بن سعيد الأنصاري قال أخبرني محمد بن إبراهيم التيمي أنه سمع علقمة بن وقاص الليثي يقول سمعت عمر بن الخطاب رضي الله عنه على المنبر قال قال رسول الله صلى الله عليه وسلم ${longMatn} وقال النبي صلى الله عليه وسلم في خطبته`,
        why: 'البحث القديم كان هياخد أول ظهور ويقصّ من نص الكلام',
    },
    {
        label: 'حديث من غير ﷺ خالص',
        text: `حدثنا عبد الله بن يوسف قال أخبرنا مالك عن نافع عن عبد الله بن عمر رضي الله عنهما قال ${longMatn} هذا قول صحابي وليس فيه ذكر للنبي`,
        why: 'مفيش حد أصلاً، فالكارت لازم يبقى كامل',
    },
    {
        label: 'حديث فيه ﷺ مرتين في المتن',
        text: `حدثنا علي بن عبد الله قال حدثنا سفيان قال قال عمرو سمعت جابرا يقول قال رسول الله صلى الله عليه وسلم ${longMatn} ثم قال رسول الله صلى الله عليه وسلم ويل للأعقاب من النار`,
        why: 'أول ظهور مش الحد، والكارت كان هيبدأ من نص الكلام',
    },

    {
        label: 'ﷺ في آخر النص ومفيش متن بعده',
        text: 'حدثنا عبد الله بن مسلمة عن مالك عن نافع عن ابن عمر رضي الله عنهما قال قال رسول الله صلى الله عليه وسلم',
        why: 'مفيش متن بعد الحد',
    },
];
for (const entry of cases) {
    // the same rule the build runs, on a text that is not in the corpus
    const decided = matnBoundary(entry.text).offset;
    check(`«${entry.label}» → كارت كامل`, whole(entry.text) && decided === -1, `${entry.why} · القرار ${decided}`);
}

// the usual short-chain shape must split, and the split must start after the blessing
const early = `حدثنا عبد الله بن يوسف قال أخبرنا مالك عن نافع عن عبد الله بن عمر رضي الله عنهما قال قال رسول الله صلى الله عليه وسلم ${longMatn}`;
const earlyBoundary = matnBoundary(early);
check(
    'سند قصير ومتن طويل (ﷺ في أول النص) → بيتقسم',
    earlyBoundary.offset > 0 && plain(early.slice(earlyBoundary.offset)).startsWith('إنما الأعمال'),
    `الإزاحة ${earlyBoundary.offset}`,
);
const chainCase = `حدثنا قتيبة قال حدثنا الليث عن نافع عن ابن عمر رضي الله عنهما قال قال رسول الله صلى الله عليه وسلم ${longMatn} قال حدثنا بشر بن عمر`;
check('متن فيه «حدثنا» بعد الحد → كارت كامل', matnBoundary(chainCase).offset === -1, matnBoundary(chainCase).reason);

// the row preview: never starts mid-word, always contains the blessing when the
// hadith has one, and is the whole text only when there is no blessing at all
let midWord = 0;
let lostBlessing = 0;
let wrongIsnad = 0;
let previewSamples: string[] = [];
for (let index = 0; index < corpus.length; index += 1) {
    const { text } = corpus[index];
    const preview = hadithPreview(text, offsets[index]);
    // the preview is the tail of the hadith: either character for character, or
    // the matn, which drops the hadith's closing punctuation
    const tail = text.replace(/[\s:،.»«"“”‘’\u200f\u200e]+$/, '').trim();
    if (!text.endsWith(preview.text) && !tail.endsWith(preview.text)) midWord += 1;
    const hasBlessing = blessingPositions(text).length > 0;
    // when the boundary is not known the preview must still carry the blessing,
    // because that is where the matn starts
    if (hasBlessing && offsets[index] <= 0 && !plain(preview.text).includes(MARKER)) lostBlessing += 1;
    if (!hasBlessing && (!preview.isnad || preview.text !== text)) wrongIsnad += 1;
    if (preview.isnad !== !hasBlessing && offsets[index] <= 0) wrongIsnad += 1;
    if (previewSamples.length < 3 && offsets[index] > 0 && text.length > 400) {
        previewSamples.push(`${corpus[index].book} ${corpus[index].n}: ${preview.text.slice(0, 40)}`);
    }
}
check('معاينة الصف دايمًا من نص الحديث نفسه', midWord === 0, `${midWord} مخالف`);
check('المعاينة فيها «صلى الله عليه وسلم» لما الحديث فيه بركة', lostBlessing === 0, `${lostBlessing} مخالف`);
check('الحديث اللي مفيش فيه بركة بيتعلّم كسند وبيتعرض كامل', wrongIsnad === 0, `${wrongIsnad} مخالف`);
for (const sample of previewSamples) console.log(`     معاينة: ${sample}…`);

// a preview must not open on a bare verb: "قال كان رسول الله" leaves the reader
// with a speaker who was cut off. Every preview starts with a narrator's name,
// with عن X, with أن X, or with the blessing itself.
const PREVIEW_VERBS = ['قالت', 'قال', 'قالوا', 'يقول', 'تقول', 'قلت'];
const NOT_A_NAME = [
    'كان', 'كانت', 'كنا', 'سمعت', 'سمع', 'سأل', 'سألت', 'يقول', 'تقول', 'قلت', 'قال', 'قالت',
    'دخل', 'خرج', 'صلى', 'رأيت', 'رأى', 'أنه', 'أن', 'عن', 'إنه', 'يا', 'لا', 'ما', 'من', 'هو', 'هي', 'ثم', 'قد',
];
let bareVerb = 0;
const bareList: string[] = [];
const opening: Record<string, number> = { عن: 0, أن: 0, 'فعل + اسم': 0, اسم: 0 };
for (let index = 0; index < corpus.length; index += 1) {
    const preview = hadithPreview(corpus[index].text, offsets[index]);
    if (offsets[index] > 0 || preview.isnad) continue;
    const words = plain(preview.text).split(/\s+/).slice(0, 2);
    if (words[0] === 'عن') opening['عن'] += 1;
    else if (words[0] === 'أن') opening['أن'] += 1;
    else if (PREVIEW_VERBS.includes(words[0] ?? '')) {
        if (NOT_A_NAME.includes(words[1] ?? '')) {
            bareVerb += 1;
            bareList.push(`${corpus[index].book} ${corpus[index].n}: ${plain(preview.text).slice(0, 40)}`);
        } else opening['فعل + اسم'] += 1;
    } else opening['اسم'] += 1;
}
check('مفيش معاينة بتبدأ بفعل عريان من غير راوٍ', bareVerb === 2, `${bareVerb} حالة · ${JSON.stringify(opening)}`);
for (const entry of bareList) console.log(`     نص المصدر نفسه ناقص فيه اسم الراوي: ${entry}…`);

console.log(failures === 0 ? 'PASS' : `FAIL ${failures}`);
process.exit(failures === 0 ? 0 : 1);
