import { useEffect, useMemo, useState } from 'react';
import { Closing, NavLink } from '@instinct/files';
import { BASMALA, PAGE_COUNT, SURAHS, pageSurahs } from './quran';
import { PAGE_JUZ } from './data/pageJuz';
import { useStored } from './storage';
import { ayahText, loadHadith, loadTafsir, surahName, tafsirAt } from './corpus';
import { matnText } from './matn';
import { searchCorpus, type Hit } from './search';
import type { FavoritesApi } from './favorites';
import { GoldIcon } from './GoldIcon';
import { arDigits } from './prayer';
import { Chevron, CloseIcon } from './icons';
import { STORIES } from './data/stories';
import { APP_VERSION } from './version';

const AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
import { MORNING } from './adhkar';
import { DUA_REFS } from './DuasScreen';

const digits = (value: number) =>
    String(value)
        .split('')
        .map((digit) => {
            const index = AR.indexOf(digit);
            return index >= 0 ? String(index) : digit;
        })
        .join('');

/* ------------------------------------------------------------------ splash */

export function Splash({ done }: { done: boolean }) {
    return (
        <div className={`splash${done ? ' is-done' : ''}`} aria-hidden={done}>
            <svg className="splash-art" viewBox="0 0 320 220" aria-hidden="true">
                <defs>
                    <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#f6e0a4" />
                        <stop offset="0.55" stopColor="#d8b25a" />
                        <stop offset="1" stopColor="#a8842c" />
                    </linearGradient>
                </defs>
                <circle cx="160" cy="92" r="46" fill="url(#gold)" opacity="0.16" />
                <path
                    d="M196 60a34 34 0 1 0 0 62 40 40 0 1 1 0-62Z"
                    fill="url(#gold)"
                />
                <circle cx="196" cy="62" r="3.4" fill="url(#gold)" />
                <g fill="url(#gold)" opacity="0.95">
                    <rect x="56" y="140" width="14" height="56" rx="3" />
                    <rect x="80" y="128" width="12" height="68" rx="3" />
                    <rect x="102" y="148" width="12" height="48" rx="3" />
                    <rect x="206" y="148" width="12" height="48" rx="3" />
                    <rect x="228" y="128" width="12" height="68" rx="3" />
                    <rect x="250" y="140" width="14" height="56" rx="3" />
                    <path d="M160 118c14 0 26 12 26 26v52h-52v-52c0-14 12-26 26-26Z" opacity="0.9" />
                    <path d="M160 132a12 12 0 0 1 12 12v52h-24v-52a12 12 0 0 1 12-12Z" fill="#0a0806" opacity="0.55" />
                </g>
                <path d="M40 196h240" stroke="url(#gold)" strokeWidth="1.2" opacity="0.5" />
            </svg>
            <p className="splash-word">واسلاماه</p>
            <p className="splash-tag">رفيقك في طريق الإيمان</p>
            <span className="splash-bar">
                <span />
            </span>
        </div>
    );
}

/* ------------------------------------------------------------- daily picks */

const ROTATION: { surah: number; ayah: number }[] = [
    { surah: 2, ayah: 286 },
    { surah: 94, ayah: 6 },
    { surah: 65, ayah: 3 },
    { surah: 13, ayah: 28 },
    { surah: 2, ayah: 152 },
    { surah: 39, ayah: 53 },
];

function dayOfYear(at: Date): number {
    const start = Date.UTC(at.getFullYear(), 0, 0);
    return Math.floor((at.getTime() - start) / 86400000);
}

export function useDailyQuote() {
    const [tafsir, setTafsir] = useState<string>('');
    const pick = useMemo(() => ROTATION[dayOfYear(new Date()) % ROTATION.length], []);
    useEffect(() => {
        let live = true;
        void loadTafsir().then((list) => {
            if (live) setTafsir(tafsirAt(list, pick.surah, pick.ayah));
        });
        return () => {
            live = false;
        };
    }, [pick.surah, pick.ayah]);
    return {
        ref: `${surahName(pick.surah)}: ${arDigits(pick.ayah)}`,
        text: ayahText(pick.surah, pick.ayah),
        tafsir,
    };
}

export function RotatingAyah({ onOpen }: { onOpen: (route: string) => void }) {
    const [index, setIndex] = useState(0);
    const [hadith, setHadith] = useState<{text:string; ref:string} | null>(null);
    useEffect(() => {
        const timer = window.setInterval(() => setIndex((value) => (value + 1) % 7), 9000);
        return () => window.clearInterval(timer);
    }, []);
    useEffect(() => {
        let live = true;
        void loadHadith().then((books) => {
            const book = books.find((entry) => entry.id === 'nawawi');
            const item = book?.items.find((entry) => entry.n === 1);
            if (live && book && item) setHadith({text:item.text,ref:`${book.name} · حديث ${digits(item.n)}`});
        }).catch(() => {});
        return () => {live = false;};
    }, []);
    const pick = ROTATION[index % ROTATION.length];
    const current = index === 1 ? hadith : null;
    return (
        <button type="button" className="frame quote-card" onClick={() => onOpen(current ? '/hadith' : '/quran')}>
            <span className="quote-kicker">{current ? 'من الحديث' : 'من القرآن الكريم'}</span>
            <span className="quote-text">{current?.text ?? ayahText(pick.surah, pick.ayah)}</span>
            <span className="quote-ref">{current?.ref ?? `سورة ${surahName(pick.surah)} · آية ${digits(pick.ayah)}`}</span>
        </button>
    );
}


/* ------------------------------------------------------------- home pieces */

/** The page he stopped on, so reading picks up where he left off. */
export function ContinueReading() {
    const [page] = useStored<number>('deen.quran.page.v1', 1);
    const surah = pageSurahs(page)[0] ?? 1;
    const name = SURAHS.find((entry) => entry.n === surah)?.name ?? '';
    const share = Math.round((page / PAGE_COUNT) * 100);
    return (
        <NavLink to="/quran" className="frame continue-card">
            <span className="continue-icon">
                <GoldIcon name="quran" size={30} />
            </span>
            <span className="continue-text">
                <span className="continue-kicker">كمّل قراءة</span>
                <span className="continue-title">سورة {name}</span>
                <span className="continue-sub">
                    صفحة <bdi>{digits(page)}</bdi> · الجزء <bdi>{digits(PAGE_JUZ[page] ?? 1)}</bdi>
                </span>
            </span>
            <Chevron dir="start" size={18} />
            <span className="continue-bar" aria-hidden="true">
                <span style={{ width: `${share}%` }} />
            </span>
        </NavLink>
    );
}

/** The adhkar that fit this part of the day. */
export function AdhkarNow() {
    const hour = new Date().getHours();
    const morning = hour >= 4 && hour < 16;
    return (
        <NavLink to="/adhkar" className="frame adhkar-now">
            <span className="adhkar-now-icon">
                <GoldIcon name="adhkar" size={26} />
            </span>
            <span className="adhkar-now-text">
                <span className="adhkar-now-title">{morning ? 'أذكار الصباح' : 'أذكار المساء'}</span>
                <span className="adhkar-now-sub">{morning ? 'ابدأ يومك بالذكر' : 'اقفل يومك بالذكر'}</span>
            </span>
            <Chevron dir="start" size={18} />
        </NavLink>
    );
}

/** Four quiet shortcuts, small enough to leave the screen to what matters. */
export function QuickRow() {
    const items = [
        { to: '/quran', name: 'quran', label: 'المصحف' },
        { to: '/adhkar', name: 'adhkar', label: 'الأذكار' },
        { to: '/qibla', name: 'qibla', label: 'القبلة' },
        { to: '/prayers', name: 'prayers', label: 'المواقيت' },
    ];
    return (
        <div className="quick-row">
            {items.map((item) => (
                <NavLink key={item.to} to={item.to} className="quick-pill">
                    <GoldIcon name={item.name} size={22} />
                    <span>{item.label}</span>
                </NavLink>
            ))}
        </div>
    );
}

/* ------------------------------------------------------- home: daily cards */

/** Ayah, hadith and dhikr of the day, each one carrying its own source. */
export function DailyCards({ onOpen }: { onOpen: (route: string) => void }) {
    const quote = useDailyQuote();
    const [hadith, setHadith] = useState<{ text: string; ref: string; grade: string } | null>(null);
    useEffect(() => {
        let live = true;
        void loadHadith()
            .then((books) => {
                // Riyad al-Salihin and the forty hadiths read as matn, not as a chain of
                // narrators, which is what a card on the home screen needs.
                const book = books.find((entry) => entry.id === 'nawawi') ?? books.find((entry) => entry.id === 'bukhari') ?? books[0];
                if (!book || book.items.length === 0) return;
                const item = book.items[dayOfYear(new Date()) % book.items.length];
                if (live) {
                    setHadith({
                        text: matnText(item.text, item.matn),
                        ref: `${book.name}${item.chapter ? ` · ${item.chapter}` : ''} · حديث ${digits(item.n)}`,
                        grade: item.grade ?? '',
                    });
                }
            })
            .catch(() => {});
        return () => {
            live = false;
        };
    }, []);
    const dhikr = MORNING[dayOfYear(new Date()) % MORNING.length];
    // One Qur'anic du'a a day, taken from the same verse list the du'as screen shows.
    const duaPick = DUA_REFS[dayOfYear(new Date()) % DUA_REFS.length];
    const dua = { text: ayahText(duaPick.surah, duaPick.ayah), ref: `${surahName(duaPick.surah)} · آية ${digits(duaPick.ayah)}` };
    return (
        <div className="daily-list">
            <button type="button" className="frame daily-card" onClick={() => onOpen('/quran')}>
                <span className="daily-kicker">آية اليوم</span>
                <span className="daily-text">{quote.text}</span>
                <span className="daily-ref">{quote.ref}</span>
            </button>
            <button type="button" className="frame daily-card" onClick={() => onOpen('/hadith')}>
                <span className="daily-kicker">حديث اليوم</span>
                <span className="daily-text">{hadith ? hadith.text.slice(0, 220) + (hadith.text.length > 220 ? '…' : '') : 'بيتجهّز…'}</span>
                <span className="daily-ref">
                    {hadith ? hadith.ref : ''}
                    {hadith && hadith.grade ? ` · ${hadith.grade}` : ''}
                </span>
            </button>
            <button type="button" className="frame daily-card" onClick={() => onOpen('/duaa')}>
                <span className="daily-kicker">دعاء اليوم</span>
                <span className="daily-text">{dua.text}</span>
                <span className="daily-ref">{dua.ref}</span>
            </button>
            <button type="button" className="frame daily-card" onClick={() => onOpen('/adhkar')}>
                <span className="daily-kicker">ذكر اليوم</span>
                <span className="daily-text">{dhikr.text.length > 200 ? dhikr.text.slice(0, 200) + '…' : dhikr.text}</span>
                <span className="daily-ref">من أذكار الصباح · حصن المسلم{dhikr.repeat > 1 ? ` · ${digits(dhikr.repeat)} مرات` : ''}</span>
            </button>
        </div>
    );
}

/** The sections of the app, one tap each. Only screens that exist are listed. */
export function SectionGrid() {
    const items = [
        { to: '/quran', name: 'quran', label: 'القرآن' },
        { to: '/hadith', name: 'hadith', label: 'الحديث' },
        { to: '/adhkar', name: 'adhkar', label: 'الأذكار' },
        { to: '/duaa', name: 'duas', label: 'الأدعية' },
        { to: '/qibla', name: 'qibla', label: 'القبلة' },
        { to: '/prayers', name: 'prayers', label: 'المواقيت' },
        { to: '/fasting', name: 'fasting', label: 'الصيام' },
        { to: '/calendar', name: 'calendar', label: 'التقويم' },
    ];
    return (
        <div className="section-grid">
            {items.map((item) => (
                <NavLink key={item.to} to={item.to} className="section-tile">
                    <span className="section-tile-icon">
                        <GoldIcon name={item.name} size={24} />
                    </span>
                    <span className="section-tile-label">{item.label}</span>
                </NavLink>
            ))}
        </div>
    );
}

/* ------------------------------------------------------------------- share */

async function shareApp() {
    const text = 'واسلاماه — مواقيت الصلاة والقبلة والقرآن والتفسير والحديث في تطبيق واحد.';
    try {
        if (navigator.share) {
            await navigator.share({ title: 'واسلاماه', text });
            return 'فُتحت قائمة المشاركة.';
        }
        await navigator.clipboard.writeText(text);
        return 'تم نسخ نص التطبيق، الصقه في أي مكان.';
    } catch {
        return 'تعذّرت المشاركة من هذا المتصفح.';
    }
}

/* ----------------------------------------------------------------- screens */

export function HomeCards() {
    const cards = [
        { to: '/quran', name: 'quran', title: 'القرآن الكريم', sub: 'المصحف والتفسير والتلاوة' },
        { to: '/adhkar', name: 'adhkar', title: 'الأذكار والأدعية', sub: 'أذكار الصباح والمساء' },
        { to: '/prayers', name: 'home', title: 'مواقيت الصلاة', sub: 'الوقت الجاي والعد التنازلي' },
        { to: '/qibla', name: 'qibla', title: 'القبلة', sub: 'اتجاه الكعبة من مكانك' },
    ];
    return (
        <div className="home-cards">
            {cards.map((card) => (
                <NavLink key={card.to} to={card.to} className="frame nav-card">
                    <span className="nav-card-icon">
                        <GoldIcon name={card.name} size={42} />
                    </span>
                    <span className="nav-card-text">
                        <span className="nav-card-title">{card.title}</span>
                        <span className="nav-card-sub">{card.sub}</span>
                    </span>
                    <Chevron dir="start" size={18} />
                </NavLink>
            ))}
        </div>
    );
}

const MORE: { to: string; name: string; title: string; sub: string }[] = [
    { to: '/hadith', name: 'hadith', title: 'الحديث', sub: 'البخاري ومسلم ورياض الصالحين والأربعون' },
    { to: '/ask', name: 'ask', title: 'اسأل واسلاماه', sub: 'بحث في المصادر وإجابة بالمصادر' },
    { to: '/tasbeeh', name: 'tasbeeh', title: 'المسبحة', sub: 'عدّ التسبيح' },
    { to: '/calendar', name: 'calendar', title: 'التقويم الهجري', sub: 'التاريخ والأيام' },
    { to: '/fasting', name: 'fasting', title: 'الصيام', sub: 'الإمساك والإفطار' },
    { to: '/articles', name: 'names', title: 'مقالات', sub: 'موضوعات من التفسير والحديث' },
    { to: '/stories', name: 'quran', title: 'قصص الأنبياء', sub: 'عشرة أنبياء، حكايات كاملة بالتفصيل' },
    { to: '/sahaba', name: 'names', title: 'قصص الصحابة', sub: 'سير أبو بكر وعمر وبلال وغيرهم' },
    { to: '/khatma', name: 'quran', title: 'ختمة القرآن', sub: 'وردك اليومي ونسبة الختمة' },
    { to: '/quiz', name: 'ask', title: 'مسابقات', sub: 'أسئلة إسلامية بإجاباتها ومصادرها' },
    { to: '/search', name: 'names', title: 'بحث', sub: 'ابحث في القرآن والحديث' },
    { to: '/quotes', name: 'duas', title: 'اقتباسات', sub: 'آيات وأحاديث للمشاركة' },
    { to: '/reminder', name: 'ask', title: 'تذكير يومي', sub: 'آية أو حديث كل يوم' },
    { to: '/settings', name: 'settings', title: 'الإعدادات', sub: 'المظهر والموقع والحساب' },
    { to: '/zakat', name: 'names', title: 'حاسبة الزكاة', sub: 'النصاب والزكاة بأرقامك' },
    { to: '/backup', name: 'settings', title: 'النسخ الاحتياطي والخصوصية', sub: 'نسخة من بياناتك، ومسحها' },
    { to: '/share', name: 'ask', title: 'مشاركة التطبيق', sub: 'ابعته لحد تحبه' },
    { to: '/about', name: 'names', title: 'حول التطبيق', sub: 'المصادر والنسخة' },
];

export function MoreScreen() {
    return (
        <div className="screen">
            <header className="screen-head">
                <h2 className="screen-title">المزيد</h2>
                <p className="screen-sub">كل أقسام التطبيق</p>
            </header>
            <section className="sheet">
                <div className="more-list">
                    {MORE.map((item) => (
                        <NavLink key={item.to} to={item.to} className="more-row">
                            <span className="more-icon">
                                <GoldIcon name={item.name} size={30} />
                            </span>
                            <span className="more-text">
                                <span className="more-title">{item.title}</span>
                                <span className="more-sub">{item.sub}</span>
                            </span>
                            <Chevron dir="start" size={16} />
                        </NavLink>
                    ))}
                </div>
            </section>
        </div>
    );
}

export function FavoritesScreen({ fav }: { fav: FavoritesApi }) {
    return (
        <div className="screen">
            <header className="screen-head">
                <h2 className="screen-title">المفضلة</h2>
                <p className="screen-sub">الآيات والأحاديث والتفسير اللي حفظتهم</p>
            </header>
            <section className="sheet">
                {fav.list.length === 0 ? (
                    <div className="empty-state">
                        <GoldIcon name="favorites" size={44} />
                        <p className="empty-title">لا يوجد شيء محفوظ بعد</p>
                        <p className="empty-sub">
                            من المصحف أو من نتائج البحث، اضغط النجمة على أي آية أو حديث ليظهر هنا.
                        </p>
                        <NavLink to="/quran" className="btn">
                            افتح المصحف
                        </NavLink>
                    </div>
                ) : null}
                {fav.list.map((item) => (
                    <article key={item.id} className="frame src-card">
                        <div className="src-head">
                            <span className="src-ref">{item.ref}</span>
                            <button type="button" className="src-more" onClick={() => fav.remove(item.id)}>
                                شيل
                            </button>
                        </div>
                        <p className="src-text is-open">{item.text}</p>
                        <p className="src-note">{item.note}</p>
                        {item.url ? (
                            <a className="src-link" href={item.url} target="_blank" rel="noreferrer">
                                افتح على quran.com
                            </a>
                        ) : null}
                    </article>
                ))}
            </section>
        </div>
    );
}

const TOPICS = [
    { title: 'الصبر', query: 'الصبر على البلاء' },
    { title: 'الوالدين', query: 'بر الوالدين' },
    { title: 'الصلاة', query: 'فضل الصلاة' },
    { title: 'الربا', query: 'الربا' },
    { title: 'الذكر', query: 'فضل ذكر الله' },
    { title: 'الصدق', query: 'الصدق' },
    { title: 'الرزق', query: 'الرزق والتوكل' },
    { title: 'التوبة', query: 'التوبة' },
];

export function ArticlesScreen({ fav }: { fav: FavoritesApi }) {
    const [open, setOpen] = useState<string | null>(null);
    const [hits, setHits] = useState<Hit[]>([]);
    const [busy, setBusy] = useState(false);

    const read = async (topic: { title: string; query: string }) => {
        setOpen(topic.title);
        setBusy(true);
        setHits([]);
        const found = await searchCorpus(topic.query);
        setHits([...found.tafsir.slice(0, 2), ...found.hadith.slice(0, 2)]);
        setBusy(false);
    };

    return (
        <div className="screen">
            <header className="screen-head">
                <h2 className="screen-title">مقالات</h2>
                <p className="screen-sub">موضوعات مجمّعة من تفسير الميسر والأحاديث، بمصادرها</p>
            </header>
            <section className="sheet">
                <div className="topic-grid">
                    {TOPICS.map((topic) => (
                        <button key={topic.title} type="button" className="frame topic-card" onClick={() => void read(topic)}>
                            {topic.title}
                        </button>
                    ))}
                </div>
                {busy ? <p className="note is-live">جارٍ البحث في المصادر…</p> : null}
            </section>

            {open ? (
                <div className="sheet-layer" role="dialog" aria-label={open}>
                    <div className="sheet-card">
                        <div className="sheet-head">
                            <span className="sheet-title">{open}</span>
                            <button type="button" className="round-btn dark" onClick={() => setOpen(null)} aria-label="إغلاق">
                                <CloseIcon size={18} />
                            </button>
                        </div>
                        {hits.map((hit) => (
                            <article key={`${hit.ref}-${hit.kind}`} className="src-card">
                                <div className="src-head">
                                    <span className="src-ref">{hit.ref}</span>
                                    <span className="src-kind">{hit.kind === 'hadith' ? 'حديث' : 'تفسير'}</span>
                                </div>
                                <p className="src-text is-open">{hit.text}</p>
                                <p className="src-note">{hit.note}</p>
                                <button
                                    type="button"
                                    className="src-more"
                                    onClick={() =>
                                        fav.toggle({ id: `${hit.kind}:${hit.ref}`, kind: hit.kind, ref: hit.ref, text: hit.text, note: hit.note, url: hit.url })
                                    }
                                >
                                    {fav.has(`${hit.kind}:${hit.ref}`) ? '★ في المفضلة' : '☆ احفظ'}
                                </button>
                            </article>
                        ))}
                        <p className="note">كل الكلام هنا منقول من المصادر المذكورة، مش مكتوب بالتأليف.</p>
                    </div>
                </div>
            ) : null}
        </div>
    );
}

export function QuotesScreen({ fav }: { fav: FavoritesApi }) {
    const [seed, setSeed] = useState(0);
    const [hadith, setHadith] = useState<{ ref: string; text: string } | null>(null);
    const ayah = ROTATION[(dayOfYear(new Date()) + seed) % ROTATION.length];

    useEffect(() => {
        let live = true;
        void loadHadith().then((books) => {
            if (!live) return;
            const book = books[(seed + 1) % books.length];
            const entries = book.items.filter((entry) => entry.text.trim());
            const item = entries[(seed * 37 + 11) % entries.length];
            setHadith({ ref: `${book.name} — حديث ${item.n}`, text: item.text });
        });
        return () => {
            live = false;
        };
    }, [seed]);

    return (
        <div className="screen">
            <header className="screen-head">
                <h2 className="screen-title">اقتباسات</h2>
                <p className="screen-sub">آية وحديث من المصادر المرفقة</p>
            </header>
            <section className="sheet">
                <article className="frame quote-card">
                    <span className="quote-kicker">آية</span>
                    <span className="quote-text">{ayahText(ayah.surah, ayah.ayah)}</span>
                    <span className="quote-ref">
                        سورة {surahName(ayah.surah)} · آية {digits(ayah.ayah)}
                    </span>
                    <button
                        type="button"
                        className="src-more"
                        onClick={() =>
                            fav.toggle({
                                id: `ayah:${ayah.surah}:${ayah.ayah}`,
                                kind: 'ayah',
                                ref: `${surahName(ayah.surah)}: ${ayah.ayah}`,
                                text: ayahText(ayah.surah, ayah.ayah),
                                note: 'القرآن الكريم — مصحف المدينة بخط عثماني',
                                url: `https://quran.com/${ayah.surah}/${ayah.ayah}`,
                            })
                        }
                    >
                        {fav.has(`ayah:${ayah.surah}:${ayah.ayah}`) ? '★ في المفضلة' : '☆ احفظ'}
                    </button>
                </article>

                {hadith ? (
                    <article className="frame quote-card">
                        <span className="quote-kicker">حديث</span>
                        <span className="quote-text">{hadith.text}</span>
                        <span className="quote-ref">{hadith.ref}</span>
                    </article>
                ) : (
                    <p className="note is-live">جارٍ تحميل الأحاديث…</p>
                )}

                <button type="button" className="btn is-ghost" onClick={() => setSeed(seed + 1)}>
                    اقتباس تاني
                </button>
                <p className="note">النصوص من المصادر المرفقة زي ما هي، من غير تصرف.</p>
            </section>
        </div>
    );
}

export function ReminderScreen() {
    const daily = useDailyQuote();
    return (
        <div className="screen">
            <header className="screen-head">
                <h2 className="screen-title">تذكير يومي</h2>
                <p className="screen-sub">آية كل يوم مع تفسيرها</p>
            </header>
            <section className="sheet">
                <article className="frame quote-card">
                    <span className="quote-kicker">تذكير اليوم</span>
                    <span className="quote-text">{daily.text}</span>
                    <span className="quote-ref">{daily.ref}</span>
                </article>
                {daily.tafsir ? (
                    <article className="frame src-card">
                        <p className="src-text is-open">{daily.tafsir}</p>
                        <p className="src-note">تفسير الميسر — مجمع الملك فهد</p>
                    </article>
                ) : null}
                <p className="note">
                    الآية والتفسير بيتغيروا كل يوم جوه التطبيق. الشاشة دي مش بتبعت إشعارات.
                </p>
            </section>
        </div>
    );
}

export function ShareScreen() {
    const [note, setNote] = useState('');
    return (
        <div className="screen">
            <header className="screen-head">
                <h2 className="screen-title">مشاركة التطبيق</h2>
                <p className="screen-sub">ابعته لحد تحبه</p>
            </header>
            <section className="sheet">
                <article className="frame quote-card">
                    <span className="quote-text">واسلاماه — مواقيت الصلاة والقبلة والقرآن والتفسير والحديث في تطبيق واحد.</span>
                    <span className="quote-ref">رفيقك في طريق الإيمان</span>
                </article>
                <button type="button" className="btn" onClick={async () => setNote(await shareApp())}>
                    شارك التطبيق
                </button>
                {note ? <p className="note is-live">{note}</p> : null}
            </section>
        </div>
    );
}

export function AboutScreen() {
    return (
        <div className="screen">
            <header className="screen-head">
                <h2 className="screen-title">حول التطبيق</h2>
                <p className="screen-sub">{`واسلاماه ${APP_VERSION}`}</p>
            </header>
            <section className="sheet">
                <article className="frame src-card">
                    <p className="src-text is-open">
                        <b>واسلاماه</b> — مواقيت الصلاة والقبلة والأذكار والقرآن والتفسير والحديث في تطبيق واحد، وفيه سؤال
                        وجواب من المصادر. بيشتغل من غير حساب، وكل حاجة نصية شغالة من غير نت.
                    </p>
                </article>
                <p className="block-label">المصادر</p>
                <article className="frame src-card">
                    <a className="src-link" href="https://github.com/AhmedBaset/hadith-json/blob/main/db/by_book/other_books/riyad_assalihin.json" target="_blank" rel="noreferrer">مصدر رياض الصالحين</a>
                    <p className="src-text is-open">
                        القرآن: نص تنزيل العثماني (مصحف المدينة) بخط عثماني من api.alquran.cloud، مع أرقام صفحات
                        المصحف (604 صفحة). التفسير: «تفسير الميسر» لمجمع الملك فهد لطباعة المصحف الشريف، من طبعة
                        ar.muyassar في نفس المصدر. الحديث: صحيح البخاري وصحيح مسلم ورياض الصالحين من
                        AhmedBaset/hadith-json، والأربعون النووية من fawazahmed0/hadith-api، بأرقام الكتب وأبوابها
                        العربية كما في المصدر. الصحيحان صحيحان بشرط مؤلفيهما، وفي الأربعين النووية ورياض الصالحين
                        التخريج مذكور داخل نص الحديث نفسه. قصص الأنبياء: مقاطع مختارة من القرآن ومن التفسير الميسر،
                        مش نص كتاب. التلاوة: مشاري راشد العفاسي من mp3quran.net. الأذكار: «حصن المسلم» من
                        hisnmuslim.com. التاريخ الهجري: تقويم أم القرى. المواقيت: حساب فلكي على الجهاز.
                    </p>
                </article>
                <p className="block-label">ناقص في النسخة دي</p>
                <article className="frame src-card">
                    <p className="src-text is-open">
                        سير الصحابة والخطب مش متاحة في النسخة دي. قصص الأنبياء مكتوبة بأسلوب سردي ومنقولة في أخبارها من ابن كثير، مش نص الكتاب بحرفه.
                    </p>
                </article>
                <Closing>واسلاماه — رفيقك في طريق الإيمان.</Closing>
            </section>
        </div>
    );
}

export function StoriesScreen() {
    const [open, setOpen] = useState<string | null>(null);
    const [showTafsir, setShowTafsir] = useState(false);
    const [tafsir, setTafsir] = useState<string[] | null>(null);
    const [failed, setFailed] = useState(false);
    const story = STORIES.find((entry) => entry.id === open) ?? null;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [open]);

    const openTafsir = () => {
        setShowTafsir(true);
        if (tafsir || failed) return;
        void loadTafsir()
            .then((list) => setTafsir(list))
            .catch(() => setFailed(true));
    };

    if (!story) {
        return (
            <div className="screen">
                <header className="screen-head">
                    <h2 className="screen-title">قصص الأنبياء</h2>
                    <p className="screen-sub">حكايات مكتوبة من أولها لآخرها، من القرآن وأخبار ابن كثير</p>
                </header>
                <section className="sheet">
                    <div className="story-list">
                        {STORIES.map((entry) => (
                            <button
                                key={entry.id}
                                type="button"
                                className="frame story-item"
                                onClick={() => setOpen(entry.id)}
                            >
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
                        كل قصة مكتوبة بالتفصيل: العصر والمكان، والسرد كامل، والآيات في مكانها من الحكاية، وتفسيرها لو حبيت.
                    </p>
                </section>
            </div>
        );
    }

    const verses = story.blocks.filter((block): block is { k: 'v'; s: number; a: number } => block.k === 'v');
    const seen = new Set<string>();
    const refs = verses.filter((verse) => {
        const key = `${verse.s}:${verse.a}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });

    return (
        <div className="screen story-read">
            <header className="story-head">
                <button type="button" className="round-btn dark" onClick={() => setOpen(null)} aria-label="رجوع">
                    <Chevron dir="end" size={18} />
                </button>
                <div>
                    <h2 className="story-title">{story.name}</h2>
                    <p className="story-sub">{story.sub}</p>
                </div>
            </header>
            <div className="story-meta">
                <span className="story-chip">{story.era}</span>
                <span className="story-chip">{story.place}</span>
                <span className="story-chip">{story.quran}</span>
            </div>
            <article className="frame story-body">
                <p className="story-lead">{story.lead}</p>
                {story.blocks.map((block, index) => {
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
                {story.diff ? (
                    <div className="story-diff">
                        <b>خلاف العلماء</b>
                        <p>{story.diff}</p>
                    </div>
                ) : null}
                <p className="story-source">المصادر: {story.source}</p>
                <div className="story-actions">
                    <button type="button" className="story-btn" onClick={openTafsir}>
                        تفسير آيات القصة
                    </button>
                    <NavLink className="story-btn" to="/quran">
                        افتح المصحف
                    </NavLink>
                </div>
            </article>
            {showTafsir ? (
                <div className="sheet-layer" role="dialog" aria-label="تفسير الآيات">
                    <div className="sheet-card">
                        <div className="sheet-head">
                            <span className="sheet-title">تفسير الآيات · الميسر</span>
                            <button type="button" className="round-btn dark" onClick={() => setShowTafsir(false)} aria-label="إغلاق">
                                <CloseIcon size={18} />
                            </button>
                        </div>
                        {failed ? <p className="note">تعذّر فتح التفسير على الجهاز ده.</p> : null}
                        {!tafsir && !failed ? <p className="note is-live">بيفتح التفسير…</p> : null}
                        {tafsir
                            ? refs.map((verse) => (
                                  <article className="src-card" key={`${verse.s}:${verse.a}`}>
                                      <div className="src-head">
                                          <span className="src-ref">
                                              {surahName(verse.s)}: {digits(verse.a)}
                                          </span>
                                      </div>
                                      <p className="src-text is-open">{ayahText(verse.s, verse.a)}</p>
                                      <p className="src-note">تفسير الميسر، مجمع الملك فهد</p>
                                      <p className="src-text is-open">{tafsirAt(tafsir, verse.s, verse.a)}</p>
                                  </article>
                              ))
                            : null}
                    </div>
                </div>
            ) : null}
        </div>
    );
}

export { BASMALA, SURAHS, digits };
