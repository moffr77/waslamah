// الشاشات الجديدة: قصص الصحابة، متابعة الختمة، المسابقات، والبحث في القرآن والحديث.
// كلها تعمل من غير إنترنت: النصوص والأسئلة مضمّنة في البناء.

import { useEffect, useMemo, useRef, useState } from 'react';
import { NavLink, useNavigate } from '@instinct/files';
import { PAGE_COUNT, SURAHS, surahPage } from './quran';
import { ayahText, loadHadith, surahName, type HadithBook } from './corpus';
import { SAHABA, type Companion } from './data/sahaba';
import { QUESTIONS, type Question } from './data/quiz';
import { useStored } from './storage';
import { Chevron, CloseIcon } from './icons';

const AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
const digits = (value: number) =>
    String(value)
        .split('')
        .map((digit) => {
            const index = AR.indexOf(digit);
            return index >= 0 ? String(index) : digit;
        })
        .join('');

/* ------------------------------------------------------------ قصص الصحابة */

export function CompanionReader({ item, onBack }: { item: Companion; onBack: () => void }) {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [item.id]);
    return (
        <div className="screen story-read">
            <header className="story-head">
                <button type="button" className="round-btn dark" onClick={onBack} aria-label="رجوع">
                    <Chevron dir="end" size={18} />
                </button>
                <div>
                    <h2 className="story-title">{item.name}</h2>
                    <p className="story-sub">{item.sub}</p>
                </div>
            </header>
            <div className="story-meta">
                <span className="story-chip">{item.era}</span>
                <span className="story-chip">{item.place}</span>
                <span className="story-chip">{item.quran}</span>
            </div>
            <article className="frame story-body">
                <p className="story-lead">{item.lead}</p>
                {item.blocks.map((block, index) => {
                    if (block.k === 'h') {
                        return (
                            <h3 className="story-h" key={`h${index}`}>
                                {block.text}
                            </h3>
                        );
                    }
                    if (block.k === 'v') {
                        return (
                            <blockquote className="story-verse" key={`v${index}`}>
                                <p className="story-ayah">{ayahText(block.s, block.a)}</p>
                                <cite className="story-ref">
                                    {surahName(block.s)}: {digits(block.a)}
                                </cite>
                            </blockquote>
                        );
                    }
                    if (block.k === 'n') {
                        return (
                            <p className="story-note" key={`n${index}`}>
                                {block.text}
                            </p>
                        );
                    }
                    return (
                        <p className="story-p" key={`p${index}`}>
                            {block.text}
                        </p>
                    );
                })}
                {item.diff ? (
                    <div className="story-diff">
                        <b>خلاف العلماء</b>
                        <p>{item.diff}</p>
                    </div>
                ) : null}
                <p className="story-source">المصادر: {item.source}</p>
            </article>
        </div>
    );
}

export function SahabaScreen() {
    const [open, setOpen] = useState<string | null>(null);
    const item = SAHABA.find((entry) => entry.id === open) ?? null;
    if (item) return <CompanionReader item={item} onBack={() => setOpen(null)} />;
    return (
        <div className="screen">
            <header className="screen-head">
                <h2 className="screen-title">قصص الصحابة</h2>
                <p className="screen-sub">سير مكتوبة بالتفصيل من كتب السيرة والتراجم</p>
            </header>
            <section className="sheet">
                <div className="story-list">
                    {SAHABA.map((entry) => (
                        <button key={entry.id} type="button" className="frame story-item" onClick={() => setOpen(entry.id)}>
                            <span className="si-text">
                                <span className="si-name">{entry.name}</span>
                                <span className="si-sub">{entry.sub}</span>
                            </span>
                            <span className="si-era">{entry.era}</span>
                            <Chevron dir="start" size={16} />
                        </button>
                    ))}
                </div>
                <p className="note">
                    السير منقولة من سير أعلام النبلاء للذهبي والبداية والنهاية لابن كثير والإصابة لابن حجر، مكتوبة بالأسلوب السردي.
                </p>
            </section>
        </div>
    );
}

/* ------------------------------------------------------------ متابعة الختمة */

type Khatma = { pages: number[]; plan: number; day: string; dayCount: number; started: string };

const todayKey = () => {
    const at = new Date();
    return `${at.getFullYear()}-${at.getMonth() + 1}-${at.getDate()}`;
};

export function KhatmaScreen() {
    const [khatma, setKhatma] = useStored<Khatma>('deen.khatma.v1', {
        pages: [],
        plan: 4,
        day: '',
        dayCount: 0,
        started: '',
    });
    const [page, setPage] = useStored<number>('deen.quran.page.v1', 1);
    // Two taps land before React re-renders, so writes read the newest store from
    // here instead of the copy captured when the grid was drawn.
    const khatmaRef = useRef(khatma);
    khatmaRef.current = khatma;
    const navigate = useNavigate();
    const done = useMemo(() => new Set(khatma.pages), [khatma.pages]);
    const total = PAGE_COUNT;
    const read = done.size;
    const rawPercent = (read / total) * 100;
    const percent = Math.round(rawPercent);
    const percentText =
        rawPercent >= 9.95 ? digits(percent) : digits(Math.round(rawPercent * 10) / 10).replace('.', '٫');
    const remaining = total - read;
    const days = khatma.plan > 0 ? Math.ceil(remaining / khatma.plan) : 0;
    const today = todayKey();
    const dayCount = khatma.day === today ? khatma.dayCount : 0;

    const save = (pages: number[], patch: Partial<Khatma> = {}) => {
        const live = khatmaRef.current;
        const fresh = live.day === today ? live : { ...live, day: today, dayCount: 0 };
        const next = { ...fresh, pages, ...patch };
        khatmaRef.current = next;
        setKhatma(next);
    };

    const toggle = (target: number) => {
        const live = khatmaRef.current;
        const liveDay = live.day === today ? live.dayCount : 0;
        const next = new Set(live.pages);
        const adding = !next.has(target);
        if (adding) next.add(target);
        else next.delete(target);
        save([...next].sort((a, b) => a - b), {
            day: today,
            dayCount: Math.max(0, liveDay + (adding ? 1 : -1)),
            started: live.started || new Date().toISOString().slice(0, 10),
        });
    };

    const nextPage = () => {
        const live = new Set(khatmaRef.current.pages);
        for (let index = 1; index <= total; index += 1) if (!live.has(index)) return index;
        return total;
    };

    return (
        <div className="screen">
            <header className="screen-head">
                <h2 className="screen-title">ختمة القرآن</h2>
                <p className="screen-sub">تابع وردك صفحة بصفحة، والعدّ محفوظ على جهازك</p>
            </header>
            <section className="sheet">
                <article className="frame khatma-hero">
                    <div className="khatma-ring" style={{ ['--p' as string]: `${rawPercent}%` }}>
                        <span className="khatma-pct">{percentText}٪</span>
                        <span className="khatma-pct-sub">من الختمة</span>
                    </div>
                    <div className="khatma-facts">
                        <div>
                            <span className="kf-num">{digits(read)}</span>
                            <span className="kf-lab">صفحة قرأتها</span>
                        </div>
                        <div>
                            <span className="kf-num">{digits(remaining)}</span>
                            <span className="kf-lab">صفحة متبقية</span>
                        </div>
                        <div>
                            <span className="kf-num">
                                {digits(dayCount)}
                                <span className="kf-of"> من {digits(khatma.plan)}</span>
                            </span>
                            <span className="kf-lab">ورد اليوم</span>
                        </div>
                    </div>
                </article>

                <article className="frame src-card">
                    <p className="src-note">خطة الختمة · كل يوم {digits(khatma.plan)} {khatma.plan === 1 ? 'صفحة' : khatma.plan === 2 ? 'صفحتان' : 'صفحات'}</p>
                    <div className="chips-row">
                        {[1, 2, 4, 10, 20].map((plan) => (
                            <button
                                key={plan}
                                type="button"
                                className={`chip${khatma.plan === plan ? ' is-on' : ''}`}
                                onClick={() => setKhatma({ ...khatma, plan })}
                            >
                                {digits(plan)}
                            </button>
                        ))}
                    </div>
                    <p className="src-text is-open">
                        {remaining === 0
                            ? 'مبروك، ختمت القرآن كامل. اللهم تقبّل.'
                            : `على الخطة دي تخلص في ${digits(days)} يوم.`}
                    </p>
                </article>

                <article className="frame src-card">
                    <p className="src-note">الصفحات · اضغط على الصفحة التي أتممتها</p>
                    <div className="khatma-grid">
                        {Array.from({ length: total }, (_, index) => {
                            const n = index + 1;
                            return (
                                <button
                                    key={n}
                                    type="button"
                                    className={`kg-cell${done.has(n) ? ' is-done' : ''}${n === page ? ' is-here' : ''}`}
                                    aria-label={`صفحة ${n}`}
                                    onClick={() => toggle(n)}
                                />
                            );
                        })}
                    </div>
                </article>

                <div className="khatma-actions">
                    <button
                        type="button"
                        className="btn"
                        onClick={() => {
                            setPage(nextPage());
                            navigate('/quran');
                        }}
                    >
                        {read === 0 ? 'ابدأ القراءة من الصفحة 1' : `أكمل من الصفحة ${digits(nextPage())}`}
                    </button>
                    <button type="button" className="btn is-ghost" onClick={() => toggle(nextPage())}>
                        علّم الصفحة {digits(nextPage())} كُمّلت
                    </button>
                    <button
                        type="button"
                        className="btn is-ghost"
                        onClick={() => {
                            setPage(page);
                            navigate('/quran');
                        }}
                    >
                        افتح عند آخر صفحة وقفت فيها ({digits(page)})
                    </button>
                    {read > 0 ? (
                        <button
                            type="button"
                            className="story-btn"
                            onClick={() => setKhatma({ pages: [], plan: khatma.plan, day: today, dayCount: 0, started: '' })}
                        >
                            ابدأ ختمة جديدة
                        </button>
                    ) : null}
                </div>
            </section>
        </div>
    );
}

/* ----------------------------------------------------------------- المسابقات */

function shuffled(list: Question[], take: number): Question[] {
    const copy = [...list];
    for (let index = copy.length - 1; index > 0; index -= 1) {
        const swap = Math.floor(Math.random() * (index + 1));
        [copy[index], copy[swap]] = [copy[swap], copy[index]];
    }
    return copy.slice(0, take);
}

export function QuizScreen() {
    const [round, setRound] = useState<Question[]>([]);
    const [step, setStep] = useState(0);
    const [pick, setPick] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [best, setBest] = useStored<number>('deen.quiz.best.v1', 0);
    const start = () => {
        setRound(shuffled(QUESTIONS, 10));
        setStep(0);
        setPick(null);
        setScore(0);
    };
    const current = round[step] ?? null;
    const finished = round.length > 0 && step >= round.length;

    useEffect(() => {
        if (finished && score > best) setBest(score);
    }, [finished, score, best, setBest]);

    return (
        <div className="screen">
            <header className="screen-head">
                <h2 className="screen-title">مسابقات إسلامية</h2>
                <p className="screen-sub">عشرة أسئلة كل مرة، والإجابة الصح بمصدرها</p>
            </header>
            <section className="sheet">
                {round.length === 0 ? (
                    <>
                        <article className="frame src-card">
                            <p className="src-text is-open">
                                {digits(QUESTIONS.length)} سؤال في القرآن والسيرة والفقه، من ثوابت الدين، وكل إجابة معاها مصدرها.
                            </p>
                            <p className="src-note">أعلى نتيجة: {digits(best)} من 10</p>
                        </article>
                        <button type="button" className="btn" onClick={start}>
                            ابدأ المسابقة
                        </button>
                    </>
                ) : null}

                {current ? (
                    <>
                        <div className="quiz-bar">
                            <span>
                                سؤال {digits(step + 1)} من {digits(round.length)}
                            </span>
                            <span>نتيجتك {digits(score)}</span>
                        </div>
                        <article className="frame src-card">
                            <p className="quiz-q">{current.q}</p>
                            <div className="quiz-opts">
                                {current.opts.map((option, index) => {
                                    const answered = pick !== null;
                                    const right = index === current.a;
                                    const chosen = pick === index;
                                    const state = !answered ? '' : right ? ' is-right' : chosen ? ' is-wrong' : '';
                                    return (
                                        <button
                                            key={option}
                                            type="button"
                                            className={`quiz-opt${state}`}
                                            disabled={answered}
                                            onClick={() => {
                                                setPick(index);
                                                if (right) setScore((value) => value + 1);
                                            }}
                                        >
                                            {option}
                                        </button>
                                    );
                                })}
                            </div>
                            {pick !== null ? (
                                <>
                                    <p className="src-note">
                                        {pick === current.a ? 'إجابة صحيحة.' : 'الإجابة الصح: ' + current.opts[current.a]}
                                    </p>
                                    <p className="src-note">المصدر: {current.src}</p>
                                    <button
                                        type="button"
                                        className="btn"
                                        onClick={() => {
                                            setStep((value) => value + 1);
                                            setPick(null);
                                        }}
                                    >
                                        {step + 1 >= round.length ? 'شوف النتيجة' : 'السؤال التالي'}
                                    </button>
                                </>
                            ) : null}
                        </article>
                    </>
                ) : null}

                {finished ? (
                    <article className="frame src-card">
                        <p className="quiz-q">نتيجتك {digits(score)} من {digits(round.length)}</p>
                        <p className="src-text is-open">
                            {score === round.length
                                ? 'ما شاء الله، كامل. أعد المحاولة وستجد أسئلة أخرى.'
                                : score >= round.length / 2
                                  ? 'أحسنت. تابع واقرأ المصدر المذكور تحت كل سؤال.'
                                  : 'لا مشكلة؛ تتغيّر الأسئلة في كل مرة، ومع كل إجابة مصدرها.'}
                        </p>
                        <button type="button" className="btn" onClick={start}>
                            العب تاني
                        </button>
                    </article>
                ) : null}
            </section>
        </div>
    );
}

/* -------------------------------------------------------------------- البحث */

const normalise = (text: string) =>
    text
        .replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/g, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ؤ/g, 'و')
        .replace(/ئ/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/[^\u0621-\u064Aa-zA-Z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

type AyahHit = { surah: number; ayah: number; text: string; page: number };

export function SearchScreen() {
    const [query, setQuery] = useState('');
    const [tab, setTab] = useState<'quran' | 'hadith'>('quran');
    const [books, setBooks] = useState<HadithBook[] | null>(null);
    const [loadError, setLoadError] = useState(false);
    const [page, setPage] = useStored<number>('deen.quran.page.v1', 1);
    const navigate = useNavigate();

    const quranIndex = useMemo(() => {
        const rows: { surah: number; ayah: number; text: string; norm: string }[] = [];
        for (const surah of SURAHS) {
            surah.ayahs.forEach((text, index) => {
                rows.push({ surah: surah.n, ayah: index + 1, text, norm: normalise(text) });
            });
        }
        return rows;
    }, []);

    useEffect(() => {
        if (tab !== 'hadith' || books || loadError) return;
        void loadHadith()
            .then((list) => setBooks(list))
            .catch(() => setLoadError(true));
    }, [tab, books, loadError]);

    const needle = normalise(query);
    const quranHits: AyahHit[] = useMemo(() => {
        if (needle.length < 2) return [];
        const out: AyahHit[] = [];
        for (const row of quranIndex) {
            if (row.norm.includes(needle)) {
                out.push({ surah: row.surah, ayah: row.ayah, text: row.text, page: surahPage(row.surah) });
                if (out.length >= 60) break;
            }
        }
        return out;
    }, [needle, quranIndex]);

    const hadithHits = useMemo(() => {
        if (needle.length < 2 || !books) return [];
        const out: { book: string; n: number; text: string }[] = [];
        for (const book of books) {
            for (const item of book.items) {
                if (normalise(item.text).includes(needle)) {
                    out.push({ book: book.name, n: item.n, text: item.text });
                    if (out.length >= 40) return out;
                }
            }
        }
        return out;
    }, [needle, books]);

    return (
        <div className="screen">
            <header className="screen-head">
                <h2 className="screen-title">بحث</h2>
                <p className="screen-sub">ابحث في القرآن والحديث من غير إنترنت</p>
            </header>
            <section className="sheet">
                <div className="search-box">
                    <input
                        className="search-input"
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="اكتب كلمة… مثلاً: الصبر، الرحمة، التقوى"
                        aria-label="كلمة البحث"
                    />
                </div>
                <div className="chips-row">
                    <button type="button" className={`chip${tab === 'quran' ? ' is-on' : ''}`} onClick={() => setTab('quran')}>
                        القرآن
                    </button>
                    <button type="button" className={`chip${tab === 'hadith' ? ' is-on' : ''}`} onClick={() => setTab('hadith')}>
                        الحديث
                    </button>
                </div>

                {needle.length < 2 ? (
                    <p className="note">اكتب حرفين على الأقل، والبحث يشمل {digits(quranIndex.length)} آية و{books ? digits(books.reduce((sum, book) => sum + book.items.length, 0)) : 'كل'} الأحاديث.</p>
                ) : null}

                {tab === 'quran' && needle.length >= 2 ? (
                    quranHits.length === 0 ? (
                        <p className="note">مفيش آية فيها الكلمة دي. جرّب كلمة تانية أو جذرها.</p>
                    ) : (
                        <>
                            <p className="block-label">{digits(quranHits.length)} نتيجة في القرآن</p>
                            {quranHits.map((hit) => (
                                <article className="frame src-card" key={`${hit.surah}:${hit.ayah}`}>
                                    <div className="src-head">
                                        <span className="src-ref">
                                            {surahName(hit.surah)}: {digits(hit.ayah)}
                                        </span>
                                    </div>
                                    <p className="src-text is-open quran-line">{hit.text}</p>
                                    <button
                                        type="button"
                                        className="src-more"
                                        onClick={() => {
                                            setPage(hit.page);
                                            navigate('/quran');
                                        }}
                                    >
                                        افتحها في المصحف
                                    </button>
                                </article>
                            ))}
                        </>
                    )
                ) : null}

                {tab === 'hadith' ? (
                    loadError ? (
                        <p className="note">تعذّر فتح كتب الحديث على الجهاز ده.</p>
                    ) : !books ? (
                        <p className="note is-live">بيفتح كتب الحديث…</p>
                    ) : hadithHits.length === 0 ? (
                        <p className="note">مفيش حديث فيه الكلمة دي في الكتب المضمّنة.</p>
                    ) : (
                        <>
                            <p className="block-label">{digits(hadithHits.length)} نتيجة في الحديث</p>
                            {hadithHits.map((hit) => (
                                <article className="frame src-card" key={`${hit.book}:${hit.n}`}>
                                    <div className="src-head">
                                        <span className="src-ref">{hit.book}</span>
                                        <span className="src-kind">حديث {digits(hit.n)}</span>
                                    </div>
                                    <p className="src-text is-open">{hit.text}</p>
                                </article>
                            ))}
                        </>
                    )
                ) : null}
            </section>
        </div>
    );
}

export { digits };
