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
import { isBundled } from './bundledAudio';
import { tafsirAt } from './corpus';
import { CloseIcon, PlayIcon } from './icons';

const AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

function arabicDigits(value: number): string {
    return String(value)
        .split('')
        .map((digit) => AR_DIGITS[Number(digit)] ?? digit)
        .join('');
}

const JUZ_OF_PAGE = (page: number) => PAGE_JUZ[page];

import type { FavoritesApi } from './favorites';

export function QuranPanel({ fav }: {fav: FavoritesApi}) {
    const [page, setPage, pageSaved] = useStored<number>('deen.quran.page.v1', 1);
    const [player, setPlayer] = useState<PlayerState>(snapshot());
    const [index, setIndex] = useState(false);
    const reading = useRef<HTMLDivElement|null>(null);
    const [query, setQuery] = useState('');
    const [open, setOpen] = useState<{ surah: number; ayah: number } | null>(null);
    const [tafsir, setTafsir] = useState<string>('');
    const [saved, setSaved] = useState<number[]>([]);
    const [dl, setDl] = useState<Record<number, number>>({});
    const [audioNote, setAudioNote] = useState('');
    const touchX = useRef<number | null>(null);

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
    const progress = player.duration > 0 ? (player.position / player.duration) * 100 : 0;

    const go = (next: number) => {
        if (!pageSaved.ready) return;
        setPage(Math.min(PAGE_COUNT, Math.max(1, next)));
    };

    const jumpToSurah = (surah: number) => {
        go(surahPage(surah));
        setIndex(false);
    };

    const moveSurah = (delta: number) => {
        const next = Math.min(114, Math.max(1, here + delta));
        go(surahPage(next));
        if (player.surah > 0) void play(next, RECITER);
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
            else setAudioNote('مقدرناش نمسح التحميل. جرب تاني.');
        } else {
            const ok = await downloadSurah(surah, (percent) => setDl((map) => ({ ...map, [surah]: percent || 1 })));
            if (ok) setSaved((list) => (list.includes(surah) ? list : [...list, surah]));
            else setAudioNote('التحميل مكملش. اتأكد من النت والمساحة على الجهاز وجرب تاني.');
        }
        setDl((map) => ({ ...map, [surah]: 0 }));
    };

    return (
        <div className="screen quran-screen">
            <header className="screen-head is-tight">
                <h2 className="screen-title">القرآن الكريم</h2>
                <p className="screen-sub">
                    {hereSurah ? `سورة ${hereSurah.name}` : 'المصحف'} · صفحة <bdi>{arabicDigits(page)}</bdi> من <bdi>{arabicDigits(PAGE_COUNT)}</bdi>
                </p>
            </header>

            <section className="sheet is-plain">
                <div className="quran-shortcuts frame">
                    <button type="button" className="btn" onClick={() => reading.current?.scrollIntoView({block:'start'})}>بدء القراءة</button>
                    <button type="button" className="mushaf-btn" onClick={() => { if (items[0]) setOpen({surah:items[0].surah,ayah:items[0].ayah}); }}>تفسير القرآن</button>
                    <button type="button" className="mushaf-btn" onClick={() => document.querySelector('.player')?.scrollIntoView({block:'start'})}>القراءة الصوتية</button>
                    <button type="button" className="mushaf-btn" onClick={() => setIndex(true)}>الانتقال إلى السورة</button>
                </div>
                <div className="player">
                    <div className="player-row">
                        <button
                            type="button"
                            className="player-btn"
                            aria-label={playingHere ? 'وقف التلاوة' : `شغّل سورة ${hereSurah?.name ?? ''}`}
                            onClick={() => toggle(here, RECITER)}
                        >
                            <PlayIcon playing={playingHere} size={22} />
                        </button>
                        <div className="player-meta">
                            <span className="player-name">سورة {hereSurah?.name ?? ''}</span>
                            <span className="player-status">
                                {player.surah !== here
                                    ? 'مشغّلة بالكامل · مشاري العفاسي'
                                    : player.loading
                                      ? 'بيحمّل…'
                                      : player.error
                                        ? player.error
                                        : player.playing
                                          ? 'بيتلا دلوقتي · مشاري العفاسي'
                                          : player.position > 0
                                            ? 'واقفة · اضغط تكمّل'
                                            : 'سورة كاملة · مشاري العفاسي'}
                            </span>
                        </div>
                        <div className="player-side">
                            <button type="button" className="player-mini" aria-label="السورة السابقة" onClick={() => moveSurah(-1)}>
                                ‹
                            </button>
                            <button type="button" className="player-mini" aria-label="السورة التالية" onClick={() => moveSurah(1)}>
                                ›
                            </button>
                        </div>
                    </div>

                    <div className="player-track">
                        <span className="player-time is-elapsed" dir="ltr">
                            <bdi>{formatTime(player.surah === here ? player.position : 0)}</bdi>
                            <span className="player-sep">/</span>
                            <bdi>{formatTime(player.surah === here ? player.duration : 0)}</bdi>
                        </span>
                        <input
                            className="player-range"
                            type="range"
                            min={0}
                            max={Math.max(1, Math.floor(player.duration))}
                            value={Math.floor(player.surah === here ? player.position : 0)}
                            aria-label="موضع التلاوة"
                            onChange={(event) => {
                                if (player.surah === here) seek(Number(event.target.value));
                            }}
                            style={{ ['--progress' as string]: `${player.surah === here ? progress : 0}%` }}
                        />
                    </div>
                    <p className="player-hint">الوقت المنقضي من إجمالي السورة</p>

                    <div className="player-extra">
                        <button
                            type="button"
                            className={`chip${player.repeat ? ' is-on' : ''}`}
                            aria-pressed={player.repeat}
                            onClick={() => setRepeat(!player.repeat)}
                        >
                            تكرار
                        </button>
                        {[0.75, 1, 1.25, 1.5].map((rate) => (
                            <button
                                key={rate}
                                type="button"
                                className={`chip${player.rate === rate ? ' is-on' : ''}`}
                                aria-pressed={player.rate === rate}
                                onClick={() => setRate(rate)}
                            >
                                <bdi>{rate}×</bdi>
                            </button>
                        ))}
                        {isBundled(here) ? (
                            <span className="chip is-done">✓ صوتها مع التطبيق</span>
                        ) : (
                            <button
                                type="button"
                                className={`chip${saved.includes(here) ? ' is-done' : ''}`}
                                disabled={Boolean(dl[here])}
                                onClick={() => void changeDownload(here)}
                            >
                                {saved.includes(here)
                                    ? '✓ محفوظة · امسح'
                                    : dl[here]
                                      ? `بيحمّل ${arabicDigits(dl[here])}%`
                                      : 'حمّل السورة'}
                            </button>
                        )}
                    </div>
                </div>

                {audioNote && !index ? <p role="status" className="note">{audioNote}</p> : null}
                <div className="mushaf" ref={reading}>
                    <button
                        type="button"
                        className="mushaf-edge is-next"
                        aria-label="الصفحة اللي بعدها"
                        onClick={() => go(page + 1)}
                    />
                    <div
                        className="mushaf-page"
                        onTouchStart={onTouchStart}
                        onTouchEnd={onTouchEnd}
                        role="group"
                        aria-label={`صفحة ${page} من المصحف`}
                    >
                        <div className="mushaf-body">
                            {items.map((entry) => {
                                const surah = SURAHS.find((item) => item.n === entry.surah);
                                const view = surah ? surahView(surah) : null;
                                return (
                                    <React.Fragment key={`${entry.surah}:${entry.ayah}`}>
                                        {entry.startOfSurah ? (
                                            <>
                                                <span className="mushaf-banner">
                                                    <span className="mushaf-banner-inner">
                                                        سورة {surah?.name}
                                                    </span>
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
                            <span className="mushaf-foot-name">
                                {surahsHere.map((n) => `سورة ${SURAHS.find((entry) => entry.n === n)?.name ?? ''}`).join(' · ')}
                            </span>
                            <span className="mushaf-foot-page">
                                <bdi>{arabicDigits(page)}</bdi>
                            </span>
                        </div>
                    </div>
                    <button
                        type="button"
                        className="mushaf-edge is-prev"
                        aria-label="الصفحة اللي قبلها"
                        onClick={() => go(page - 1)}
                    />
                </div>

                <div className="mushaf-nav">
                    <button type="button" className="mushaf-btn" onClick={() => go(page - 1)} disabled={page <= 1}>
                        السابقة
                    </button>
                    <span className="mushaf-count">
                        الجزء <bdi>{arabicDigits(JUZ_OF_PAGE(page))}</bdi>
                    </span>
                    <button type="button" className="mushaf-btn" onClick={() => setIndex(true)}>
                        فهرس السور
                    </button>
                    <button type="button" className="mushaf-btn" onClick={() => go(page + 1)} disabled={page >= PAGE_COUNT}>
                        التالية
                    </button>
                </div>

                <p className="note">
                    دوس على أي آية تشوف تفسيرها. النص من مصحف المدينة بخط عثماني (api.alquran.cloud)، والتلاوة بصوت مشاري راشد
                    العفاسي سورة كاملة من mp3quran.net، دوس «حمّل» عشان تحفظ السورة على الموبايل وتشغّلها بعدها من غير نت.
                </p>
            </section>

            {index ? (
                <div className="sheet-layer" role="dialog" aria-label="فهرس السور">
                    <div className="sheet-card">
                        <div className="sheet-head">
                            <span className="sheet-title">فهرس السور</span>
                            <button type="button" className="round-btn dark" onClick={() => setIndex(false)} aria-label="إغلاق">
                                <CloseIcon size={18} />
                            </button>
                        </div>
                        <TextField label="دوّر على سورة" value={query} onChange={setQuery} />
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
                                            {isSaved ? '✓ محفوظة · امسح' : pct ? `بيحمّل ${arabicDigits(pct)}%` : 'حمّل'}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                        {filtered.length === 0 ? <p className="note">مفيش سورة بالاسم ده.</p> : null}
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
                        <p className="block-label">تفسير الميسر</p>
                        <button type="button" className="btn is-ghost" aria-pressed={fav.has(`ayah:${open.surah}:${open.ayah}`)} onClick={() => {
                            const surah = SURAHS.find((entry) => entry.n === open.surah);
                            if (!surah) return;
                            fav.toggle({id:`ayah:${open.surah}:${open.ayah}`,kind:'ayah',ref:`${surah.name}: ${open.ayah}`,text:surah.ayahs[open.ayah - 1],note:'القرآن الكريم',url:`https://quran.com/${open.surah}/${open.ayah}`});
                        }}>{fav.has(`ayah:${open.surah}:${open.ayah}`) ? '★ محفوظة' : '☆ احفظ الآية'}</button>
                        {tafsir ? (
                            <p className="tafsir-text">{tafsir}</p>
                        ) : (
                            <p className="note">بيجيب التفسير…</p>
                        )}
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
