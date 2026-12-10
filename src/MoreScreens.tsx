import { useEffect, useMemo, useState } from 'react';
import { Closing, NavLink } from '@instinct/files';
import { BASMALA, SURAHS } from './quran';
import { ayahText, loadHadith, loadTafsir, surahName, tafsirAt } from './corpus';
import { searchCorpus, type Hit } from './search';
import type { FavoritesApi } from './favorites';
import { GoldIcon } from './GoldIcon';
import { Chevron, CloseIcon } from './icons';

const AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
const digits = (value: number) =>
    String(value)
        .split('')
        .map((digit) => AR[Number(digit)] ?? digit)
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
        ref: `${surahName(pick.surah)}: ${pick.ayah}`,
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

/* ------------------------------------------------------------------- share */

async function shareApp() {
    const text = 'واسلاماه — مواقيت الصلاة والقبلة والقرآن والتفسير والحديث في تطبيق واحد.';
    try {
        if (navigator.share) {
            await navigator.share({ title: 'واسلاماه', text });
            return 'اتفتح قائمة المشاركة.';
        }
        await navigator.clipboard.writeText(text);
        return 'اتنسخ كلام التطبيق، الصقه في أي مكان.';
    } catch {
        return 'مش قادر يشارك من المتصفح ده.';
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
    { to: '/stories', name: 'quran', title: 'قصص الأنبياء', sub: 'قصص من القرآن مع تفسير الميسر' },
    { to: '/quotes', name: 'duas', title: 'اقتباسات', sub: 'آيات وأحاديث للمشاركة' },
    { to: '/reminder', name: 'ask', title: 'تذكير يومي', sub: 'آية أو حديث كل يوم' },
    { to: '/settings', name: 'settings', title: 'الإعدادات', sub: 'المظهر والموقع والحساب' },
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
                    <p className="note">
                        لسه مفيش حاجة محفوظة. من القرآن أو من نتايج البحث، دوس النجمة على أي آية أو حديث وهتلاقيه هنا.
                    </p>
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
                {busy ? <p className="note is-live">بيدوّر في المصادر…</p> : null}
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
                    <p className="note is-live">بيحمّل الأحاديث…</p>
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
                    <span className="quote-kicker">تذكير النهاردة</span>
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
                <p className="screen-sub">واسلاماه 1.3</p>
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
                        القرآن: مصحف المدينة بخط عثماني من api.alquran.cloud، مع أرقام صفحات المصحف (٦٠٤ صفحة). التفسير:
                        «تفسير الميسر» لمجمع الملك فهد لطباعة المصحف الشريف. الحديث: صحيح البخاري وصحيح مسلم والأربعون
                        النووية من مجموعة hadith-api، ورياض الصالحين للنووي من AhmedBaset/hadith-json بالأرقام الخاصة بالفهرس الرقمي. قصص الأنبياء: مختارات من القرآن وتفسير الميسر. التلاوة: مشاري راشد العفاسي من
                        mp3quran.net. الأذكار: «حصن المسلم» من hisnmuslim.com. التاريخ الهجري: تقويم أم القرى. المواقيت:
                        حساب فلكي على الجهاز.
                    </p>
                </article>
                <p className="block-label">ناقص في النسخة دي</p>
                <article className="frame src-card">
                    <p className="src-text is-open">
                        سير الصحابة والخطب مش متاحة في النسخة دي. قصص الأنبياء مختارات من القرآن، مش نسخة من كتاب ابن كثير.
                    </p>
                </article>
                <Closing>واسلاماه — رفيقك في طريق الإيمان.</Closing>
            </section>
        </div>
    );
}

const STORIES = [
    {title:'آدم عليه السلام', surah:2, first:30, last:39},
    {title:'نوح عليه السلام', surah:11, first:25, last:49},
    {title:'إبراهيم عليه السلام', surah:21, first:51, last:73},
    {title:'يوسف عليه السلام', surah:12, first:4, last:101},
    {title:'موسى عليه السلام', surah:28, first:3, last:46},
    {title:'عيسى عليه السلام', surah:19, first:16, last:36},
];

export function StoriesScreen() {
    const [pick,setPick] = useState<number|null>(null);
    const [tafsir,setTafsir] = useState<string[]|null>(null);
    const [failed,setFailed] = useState(false);
    useEffect(() => {
        let live = true;
        void loadTafsir().then((list) => {if (live) setTafsir(list);}).catch(() => {if (live) setFailed(true);});
        return () => {live = false;};
    },[]);
    const story = pick === null ? null : STORIES[pick];
    return <div className="screen">
        <header className="screen-head"><h2 className="screen-title">قصص الأنبياء</h2><p className="screen-sub">مختارات من القرآن الكريم، جنب تفسير الميسر</p></header>
        <section className="sheet"><div className="topic-grid">{STORIES.map((entry, i) => <button key={entry.title} className="frame topic-card" type="button" aria-pressed={i===pick} onClick={() => setPick(i)}>{entry.title}</button>)}</div>
        {story ? <><p className="block-label">سورة {surahName(story.surah)} · الآيات {digits(story.first)} إلى {digits(story.last)}</p>
        {failed ? <p className="note">مقدرناش نفتح التفسير على الجهاز ده.</p> : null}
        {Array.from({length:story.last-story.first+1},(_,i) => {
            const n = story.first+i;
            return <article className="frame src-card" key={`${story.surah}:${n}`}><p className="src-ref">{surahName(story.surah)}: {digits(n)}</p><p className="src-text is-open">{ayahText(story.surah,n)}</p>{tafsir ? <><p className="src-note">تفسير الميسر، مجمع الملك فهد</p><p className="src-text is-open">{tafsirAt(tafsir,story.surah,n)}</p></> : null}</article>;
        })}</> : null}</section></div>;
}

export { BASMALA, SURAHS, digits };
