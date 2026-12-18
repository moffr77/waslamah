import { shareCard } from './shareCard';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { TextField } from '@instinct/files';
import { useStored } from './storage';
import { BASMALA, PAGE_COUNT, SURAHS, pageAyahs, pageSurahs, surahPage, surahView } from './quran';
import {
    RECITER,
    cachedSurahs,
    deleteSurah,
    downloadSurah,
    ensureQuranFont,
    formatTime,
    pause,
    play,
    seek,
    setRate,
    setRepeat,
    snapshot,
    subscribe,
    surahUrl,
    toggle,
    type PlayerState,
} from './quranAudio';
import { loadTafsir } from './corpus';
import { PAGE_JUZ } from './data/pageJuz';
import { bundledSeconds, isBundled } from './bundledAudio';
import { surahSeconds } from './data/surahSeconds';
import { tafsirAt } from './corpus';
import { CloseIcon, PlayIcon } from './icons';

const AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
/* أرقام لاتينية في كل الواجهة — الصفر الهندي بيتقري نقطة */

function arabicDigits(value: number): string {
    return String(value)
        .split('')
        .map((digit) => {
            const index = AR_DIGITS.indexOf(digit);
            return index >= 0 ? String(index) : digit;
        })
        .join('');
}

const JUZ_OF_PAGE = (page: number) => PAGE_JUZ[page];

/** The first mushaf page of a juz, read off the page→juz table. */
const juzFirstPage = (juz: number): number => {
    for (let page = 1; page <= PAGE_COUNT; page += 1) {
        if (PAGE_JUZ[page] === juz) return page;
    }
    return 1;
};

import type { FavoritesApi } from './favorites';

export function QuranPanel({ fav }: {fav: FavoritesApi}) {
    const [page, setPage, pageSaved] = useStored<number>('deen.quran.page.v1', 1);
    const [player, setPlayer] = useState<PlayerState>(snapshot());
    const [index, setIndex] = useState(false);
    const [more, setMore] = useState(false);
    const reading = useRef<HTMLDivElement|null>(null);
    const [query, setQuery] = useState('');
    const [open, setOpen] = useState<{ surah: number; ayah: number } | null>(null);
    const [tafsir, setTafsir] = useState<string>('');
    const [saved, setSaved] = useState<number[]>([]);
    const [dl, setDl] = useState<Record<number, number>>({});
    const [audioNote, setAudioNote] = useState('');
    const touchX = useRef<number | null>(null);
    const [scale, setScale] = useStored<number>('deen.quran.scale.v1', 1);
    const [marks, setMarks] = useStored<number[]>('deen.quran.marks.v1', []);
    const [juzOpen, setJuzOpen] = useState(false);
    const [marksOpen, setMarksOpen] = useState(false);

    useEffect(() => {
        // The reading screen hides the global bar so the page gets the whole screen.
        document.documentElement.classList.add('is-reading');
        return () => document.documentElement.classList.remove('is-reading');
    }, []);

    useEffect(() => {
        ensureQuranFont();
        void cachedSurahs().then(setSaved);
    }, []);

    useEffect(() => subscribe(() => setPlayer(snapshot())), []);

    useEffect(() => {
        if (!open) {
            setTafsir('');
            return;
        }
        let live = true;
        setTafsir('');
        void loadTafsir().then((list) => {
            if (live) setTafsir(tafsirAt(list, open.surah, open.ayah));
        });
        return () => {
            live = false;
        };
    }, [open]);

    const items = useMemo(() => pageAyahs(page), [page]);
    const surahsHere = useMemo(() => pageSurahs(page), [page]);
    const here = surahsHere[0] ?? 1;
    const hereSurah = SURAHS.find((entry) => entry.n === here);
    const playingHere = player.surah === here && player.playing;
    // The length is known before playback starts (bundled files carry their own
    // exact length, the streamed ones come from the table), so the clock never
    // sits at 0:00 and the bar can be dragged straight away.
    const knownTotal = isBundled(here) ? bundledSeconds(here) : surahSeconds(here);
    const totalSeconds = player.surah === here && player.duration > 0 ? player.duration : knownTotal;
    const elapsed = player.surah === here ? Math.min(player.position, totalSeconds || player.position) : 0;
    const progress = totalSeconds > 0 ? (elapsed / totalSeconds) * 100 : 0;

    const go = (next: number) => {
        if (!pageSaved.ready) return;
        setPage(Math.min(PAGE_COUNT, Math.max(1, next)));
    };

    const jumpToSurah = (surah: number) => {
        go(surahPage(surah));
        setIndex(false);
    };

    const onTouchStart = (event: React.TouchEvent) => {
        touchX.current = event.touches[0]?.clientX ?? null;
    };

    const onTouchEnd = (event: React.TouchEvent) => {
        const start = touchX.current;
        touchX.current = null;
        const end = event.changedTouches[0]?.clientX ?? null;
        if (start === null || end === null) return;
        const delta = end - start;
        if (Math.abs(delta) < 45) return;
        if (delta < 0) go(page + 1);
        else go(page - 1);
    };

    const filtered = query.trim()
        ? SURAHS.filter((entry) => entry.name.includes(query.trim()) || String(entry.n) === query.trim())
        : SURAHS;

    const changeDownload = async (surah: number) => {
        if (dl[surah]) return;
        setAudioNote('');
        setDl((map) => ({ ...map, [surah]: 1 }));
        if (saved.includes(surah)) {
            const ok = await deleteSurah(surah);
            if (ok) setSaved((list) => list.filter((n) => n !== surah));
            else setAudioNote('تعذّر حذف التحميل. أعد المحاولة.');
        } else {
            const ok = await downloadSurah(surah, (percent) => setDl((map) => ({ ...map, [surah]: percent || 1 })));
            if (ok) setSaved((list) => (list.includes(surah) ? list : [...list, surah]));
            else setAudioNote('التحميل مكملش. اتأكد من النت والمساحة على الجهاز وجرب تاني.');
        }
        setDl((map) => ({ ...map, [surah]: 0 }));
    };

    return (
        <div className="screen quran-screen is-reader">
            <header className="reader-bar">
                <button type="button" className="round-btn" aria-label="فهرس السور" onClick={() => setIndex(true)}>
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                        <path d="M4 7h16M4 12h16M4 17h10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                </button>
                <div className="reader-title">
                    <span className="reader-surah">{hereSurah ? `سورة ${hereSurah.name}` : 'المصحف'}</span>
                    <span className="reader-page">
                        صفحة <bdi>{arabicDigits(page)}</bdi> من <bdi>{arabicDigits(PAGE_COUNT)}</bdi> · الجزء <bdi>{arabicDigits(JUZ_OF_PAGE(page))}</bdi>
                    </span>
                </div>
                <button
                    type="button"
                    className={`round-btn${marks.includes(page) ? ' is-marked' : ''}`}
                    aria-label={marks.includes(page) ? 'امسح العلامة' : 'احفظ علامة على الصفحة'}
                    aria-pressed={marks.includes(page)}
                    onClick={() => setMarks(marks.includes(page) ? marks.filter((entry) => entry !== page) : [...marks, page].slice(-40))}
                >
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                        <path
                            d="M12 4.2l2.3 4.9 5.2.7-3.8 3.7.9 5.3-4.6-2.6-4.6 2.6.9-5.3L4.5 9.8l5.2-.7Z"
                            fill={marks.includes(page) ? 'currentColor' : 'none'}
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
                <button type="button" className="round-btn" aria-label="خيارات القراءة" onClick={() => setMore(true)}>
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                        <circle cx="6" cy="12" r="1.7" fill="currentColor" />
                        <circle cx="12" cy="12" r="1.7" fill="currentColor" />
                        <circle cx="18" cy="12" r="1.7" fill="currentColor" />
                    </svg>
                </button>
            </header>

            <div className="reader-scroll" ref={reading} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} style={{ ['--quran-scale' as string]: String(scale) }}>
                <div className="mushaf-page" role="group" aria-label={`صفحة ${page} من المصحف`}>
                    <div className="mushaf-body">
                        {items.map((entry) => {
                            const surah = SURAHS.find((item) => item.n === entry.surah);
                            const view = surah ? surahView(surah) : null;
                            return (
                                <React.Fragment key={`${entry.surah}:${entry.ayah}`}>
                                    {entry.startOfSurah ? (
                                        <>
                                            <span className="mushaf-banner">
                                                <span className="mushaf-banner-inner">{surah ? `سورة ${surah.name}` : ''}</span>
                                            </span>
                                            {view?.basmala ? <span className="mushaf-basmala">{BASMALA}</span> : null}
                                        </>
                                    ) : null}
                                    <span
                                        className="mushaf-ayah"
                                        role="button"
                                        tabIndex={0}
                                        onClick={() => setOpen({ surah: entry.surah, ayah: entry.ayah })}
                                        onKeyDown={(event) => {
                                            if (event.key === 'Enter' || event.key === ' ') setOpen({ surah: entry.surah, ayah: entry.ayah });
                                        }}
                                    >
                                        {entry.text}
                                        <span className="mushaf-num" aria-hidden="true">
                                            {arabicDigits(entry.ayah)}
                                        </span>
                                    </span>
                                </React.Fragment>
                            );
                        })}
                    </div>
                    <div className="mushaf-foot">
                        <button
                            type="button"
                            className="foot-turn"
                            aria-label="الصفحة السابقة"
                            onClick={() => go(page - 1)}
                            disabled={page <= 1}
                        >
                            ›
                        </button>
                        <span className="mushaf-foot-name">{hereSurah ? `سورة ${hereSurah.name}` : ''}</span>
                        <span className="mushaf-foot-page">
                            <bdi>{arabicDigits(page)}</bdi>
                        </span>
                        <button
                            type="button"
                            className="foot-turn"
                            aria-label="الصفحة التالية"
                            onClick={() => go(page + 1)}
                            disabled={page >= PAGE_COUNT}
                        >
                            ‹
                        </button>
                    </div>
                </div>

            </div>

            <div className="reader-dock">
                <button
                    type="button"
                    className="dock-play"
                    aria-label={playingHere ? 'وقف التلاوة' : `شغّل سورة ${hereSurah?.name ?? ''}`}
                    onClick={() => toggle(here, RECITER)}
                >
                    <PlayIcon playing={playingHere} size={20} />
                </button>
                <div className="dock-meta">
                    <span className="dock-name">
                        {player.surah === here && player.error
                            ? player.error
                            : playingHere
                              ? 'يُتلى الآن · العفاسي'
                              : isBundled(here)
                                ? 'العفاسي · الصوت جوه التطبيق'
                                : saved.includes(here)
                                  ? 'العفاسي · محفوظة على الموبايل'
                                  : 'العفاسي · السورة كاملة'}
                    </span>
                    <span className="dock-track">
                        <input
                            className="player-range"
                            type="range"
                            min={0}
                            max={Math.max(1, Math.floor(totalSeconds || 0))}
                            value={Math.floor(elapsed)}
                            aria-label="موضع التلاوة"
                            disabled={player.surah !== here}
                            onChange={(event) => {
                                if (player.surah === here) seek(Number(event.target.value));
                            }}
                            style={{ ['--progress' as string]: `${player.surah === here ? progress : 0}%` }}
                        />
                    </span>
                </div>
                <span className="dock-time" dir="ltr">
                    <bdi>{formatTime(elapsed)}</bdi>
                    <span>/</span>
                    <bdi>{formatTime(totalSeconds)}</bdi>
                </span>
            </div>

            {audioNote ? (
                <p role="status" className="note reader-note">
                    {audioNote}
                </p>
            ) : null}

            {more ? (
                <div className="sheet-layer" role="dialog" aria-label="خيارات القراءة">
                    <div className="sheet-card">
                        <div className="sheet-head">
                            <span className="sheet-title">خيارات القراءة</span>
                            <button type="button" className="round-btn dark" onClick={() => setMore(false)} aria-label="إغلاق">
                                <CloseIcon size={18} />
                            </button>
                        </div>
                        <div className="more-list">
                            <button type="button" className="more-row" onClick={() => { setMore(false); setIndex(true); }}>
                                <span className="more-text"><span className="more-title">الانتقال إلى سورة</span><span className="more-sub">فهرس السور الـ 114</span></span>
                            </button>
                            <button type="button" className="more-row" onClick={() => { setMore(false); setJuzOpen(true); }}>
                                <span className="more-text"><span className="more-title">الانتقال إلى جزء</span><span className="more-sub">الأجزاء الـ 30</span></span>
                            </button>
                            <button type="button" className="more-row" onClick={() => { setMore(false); setMarksOpen(true); }}>
                                <span className="more-text">
                                    <span className="more-title">العلامات المرجعية</span>
                                    <span className="more-sub">{marks.length ? `${arabicDigits(marks.length)} علامة محفوظة` : 'احفظ صفحتك الحالية'}</span>
                                </span>
                            </button>
                            <button type="button" className="more-row" onClick={() => { setMore(false); if (items[0]) setOpen({ surah: items[0].surah, ayah: items[0].ayah }); }}>
                                <span className="more-text"><span className="more-title">تفسير هذه الصفحة</span><span className="more-sub">تفسير الميسر لكل آية</span></span>
                            </button>
                            <button type="button" className="more-row" onClick={() => { setMore(false); setOpen(null); }}>
                                <span className="more-text"><span className="more-title">إغلاق التفسير</span><span className="more-sub">رجوع للنص بس</span></span>
                            </button>
                            {isBundled(here) ? (
                                <span className="more-row is-static">
                                    <span className="more-text"><span className="more-title">الصوت</span><span className="more-sub">محفوظ مع التطبيق، بيشتغل من غير نت</span></span>
                                </span>
                            ) : (
                                <button type="button" className="more-row" onClick={() => void changeDownload(here)} disabled={Boolean(dl[here])}>
                                    <span className="more-text">
                                        <span className="more-title">{saved.includes(here) ? 'امسح التحميل' : 'حمّل الصوت'}</span>
                                        <span className="more-sub">
                                            {dl[here] ? `جارٍ التحميل ${arabicDigits(dl[here])}%` : saved.includes(here) ? 'يمسح الملف من الموبايل' : 'تُنزّل السورة وتعمل دون إنترنت بعد ذلك'}
                                        </span>
                                    </span>
                                </button>
                            )}
                        </div>
                        <p className="set-note">حجم الخط</p>
                        <div className="chips-row">
                            {[
                                { value: 0.9, label: 'صغير' },
                                { value: 1, label: 'متوسط' },
                                { value: 1.15, label: 'كبير' },
                                { value: 1.3, label: 'أكبر' },
                            ].map((entry) => (
                                <button
                                    key={entry.value}
                                    type="button"
                                    className={`chip${Math.abs(scale - entry.value) < 0.01 ? ' is-on' : ''}`}
                                    aria-pressed={Math.abs(scale - entry.value) < 0.01}
                                    onClick={() => setScale(entry.value)}
                                >
                                    {entry.label}
                                </button>
                            ))}
                        </div>
                        <p className="set-note">التلاوة</p>
                        <div className="chips-row">
                            <button type="button" className={`chip${player.repeat ? ' is-on' : ''}`} aria-pressed={player.repeat} onClick={() => setRepeat(!player.repeat)}>
                                تكرار
                            </button>
                            {[0.75, 1, 1.25, 1.5].map((rate) => (
                                <button key={rate} type="button" className={`chip${player.rate === rate ? ' is-on' : ''}`} aria-pressed={player.rate === rate} onClick={() => setRate(rate)}>
                                    <bdi>{rate}×</bdi>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            ) : null}

            {index ? (
                <div className="sheet-layer" role="dialog" aria-label="فهرس السور">
                    <div className="sheet-card">
                        <div className="sheet-head">
                            <span className="sheet-title">فهرس السور</span>
                            <button type="button" className="round-btn dark" onClick={() => setIndex(false)} aria-label="إغلاق">
                                <CloseIcon size={18} />
                            </button>
                        </div>
                        <TextField label="ابحث عن سورة" value={query} onChange={setQuery} />
                        {audioNote ? <p role="status" className="note">{audioNote}</p> : null}
                        <div className="surah-list">
                            {filtered.map((entry) => {
                                const isSaved = saved.includes(entry.n);
                                const pct = dl[entry.n];
                                return (
                                    <div key={entry.n} className="surah-item">
                                        <button type="button" className="surah-row" onClick={() => jumpToSurah(entry.n)}>
                                            <span className="surah-no">
                                                <bdi>{arabicDigits(entry.n)}</bdi>
                                            </span>
                                            <span className="surah-name">{entry.name}</span>
                                            <span className="surah-meta">
                                                <bdi>{arabicDigits(entry.ayahs.length)}</bdi> آية · {entry.type}
                                            </span>
                                        </button>
                                        <button
                                            type="button"
                                            className={`surah-audio${isSaved ? ' is-saved' : ''}`}
                                            onClick={() => void changeDownload(entry.n)}
                                        >
                                            {isSaved ? '✓ محفوظة · امسح' : pct ? `جارٍ التحميل ${arabicDigits(pct)}%` : 'حمّل'}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                        {filtered.length === 0 ? <p className="note">مفيش سورة بالاسم ده.</p> : null}
                    </div>
                </div>
            ) : null}

            {juzOpen ? (
                <div className="sheet-layer" role="dialog" aria-label="فهرس الأجزاء">
                    <div className="sheet-card">
                        <div className="sheet-head">
                            <span className="sheet-title">الأجزاء الـ 30</span>
                            <button type="button" className="round-btn dark" onClick={() => setJuzOpen(false)} aria-label="إغلاق">
                                <CloseIcon size={18} />
                            </button>
                        </div>
                        <div className="juz-grid">
                            {Array.from({ length: 30 }, (_, index) => index + 1).map((juz) => {
                                const first = juzFirstPage(juz);
                                const active = JUZ_OF_PAGE(page) === juz;
                                return (
                                    <button
                                        key={juz}
                                        type="button"
                                        className={`juz-cell${active ? ' is-on' : ''}`}
                                        onClick={() => {
                                            go(first);
                                            setJuzOpen(false);
                                        }}
                                    >
                                        <span className="juz-no">{arabicDigits(juz)}</span>
                                        <span className="juz-page">صفحة {arabicDigits(first)}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            ) : null}

            {marksOpen ? (
                <div className="sheet-layer" role="dialog" aria-label="العلامات المرجعية">
                    <div className="sheet-card">
                        <div className="sheet-head">
                            <span className="sheet-title">العلامات المرجعية</span>
                            <button type="button" className="round-btn dark" onClick={() => setMarksOpen(false)} aria-label="إغلاق">
                                <CloseIcon size={18} />
                            </button>
                        </div>
                        {marks.length === 0 ? (
                            <p className="note">لا توجد علامات بعد. اضغط النجمة في شريط القراءة لحفظ صفحتك.</p>
                        ) : (
                            <div className="marks-list">
                                {[...marks].reverse().map((entry) => (
                                    <div key={entry} className="mark-row">
                                        <button
                                            type="button"
                                            className="mark-open"
                                            onClick={() => {
                                                go(entry);
                                                setMarksOpen(false);
                                            }}
                                        >
                                            <span className="mark-page">صفحة {arabicDigits(entry)}</span>
                                            <span className="mark-surah">
                                                {SURAHS.find((item) => item.n === (pageSurahs(entry)[0] ?? 1))?.name ?? ''} · الجزء {arabicDigits(JUZ_OF_PAGE(entry))}
                                            </span>
                                        </button>
                                        <button
                                            type="button"
                                            className="mark-del"
                                            aria-label={`امسح علامة صفحة ${arabicDigits(entry)}`}
                                            onClick={() => setMarks(marks.filter((value) => value !== entry))}
                                        >
                                            ✕
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            ) : null}

            {open ? (
                <div className="sheet-layer" role="dialog" aria-label="تفسير الآية">
                    <div className="sheet-card">
                        <div className="sheet-head">
                            <span className="sheet-title">
                                {SURAHS.find((entry) => entry.n === open.surah)?.name}: {arabicDigits(open.ayah)}
                            </span>
                            <button type="button" className="round-btn dark" onClick={() => setOpen(null)} aria-label="إغلاق">
                                <CloseIcon size={18} />
                            </button>
                        </div>
                        <p className="tafsir-ayah">{SURAHS.find((entry) => entry.n === open.surah)?.ayahs[open.ayah - 1]}</p>
                        <div className="tafsir-block">
                            <p className="block-label">تفسير الميسر</p>
                            {tafsir ? (
                                <p className="tafsir-text">{tafsir}</p>
                            ) : (
                                <p className="note">بيجيب التفسير…</p>
                            )}
                        </div>
                        <div className="sheet-actions">
                            <button type="button" className="btn is-ghost" aria-pressed={fav.has(`ayah:${open.surah}:${open.ayah}`)} onClick={() => {
                                const surah = SURAHS.find((entry) => entry.n === open.surah);
                                if (!surah) return;
                                fav.toggle({id:`ayah:${open.surah}:${open.ayah}`,kind:'ayah',ref:`${surah.name}: ${open.ayah}`,text:surah.ayahs[open.ayah - 1],note:'القرآن الكريم',url:`https://quran.com/${open.surah}/${open.ayah}`});
                            }}>{fav.has(`ayah:${open.surah}:${open.ayah}`) ? '★ محفوظة' : '☆ احفظ الآية'}</button>
                            <button
                                type="button"
                                className="btn is-ghost"
                                onClick={async () => {
                                    const surah = SURAHS.find((entry) => entry.n === open.surah);
                                    if (!surah) return;
                                    const text = `${surah.ayahs[open.ayah - 1]}\n\nسورة ${surah.name} · آية ${arabicDigits(open.ayah)}`;
                                    try {
                                        if (navigator.share) {
                                            await navigator.share({ title: `سورة ${surah.name}`, text });
                                        } else {
                                            await navigator.clipboard.writeText(text);
                                            setAudioNote('تم نسخ الآية، الصقها في أي مكان.');
                                        }
                                    } catch {
                                        setAudioNote('تعذّرت مشاركة الآية الآن.');
                                    }
                                }}
                            >
                                شارك الآية
                            </button>
                            <button
                                type="button"
                                className="btn is-ghost"
                                onClick={async () => {
                                    const surah = SURAHS.find((entry) => entry.n === open.surah);
                                    if (!surah) return;
                                    const outcome = await shareCard({
                                        text: surah.ayahs[open.ayah - 1],
                                        ref: `سورة ${surah.name} — آية ${arabicDigits(open.ayah)}`,
                                    });
                                    setAudioNote(
                                        outcome === 'shared'
                                            ? 'اتفتحت المشاركة بالكارت.'
                                            : outcome === 'downloaded'
                                              ? 'تم تنزيل كارت الآية.'
                                              : outcome === 'too-long'
                                                ? 'الآية أطول من إنها تتحوّل لكارت مقروء — شاركها نصًا.'
                                                : 'تعذّر إنشاء الكارت.',
                                    );
                                }}
                            >
                                كارت الآية
                            </button>
                        </div>
                        <p className="note">
                            التفسير من «الميسر» لمجمع الملك فهد لطباعة المصحف الشريف. الآية على{' '}
                            <a className="link" href={`https://quran.com/${open.surah}/${open.ayah}`} target="_blank" rel="noreferrer">
                                quran.com
                            </a>
                        </p>
                    </div>
                </div>
            ) : null}
        </div>
    );
}

export { surahUrl, pause, seek };
