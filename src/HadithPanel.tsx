import { ClampText } from './ClampText';
import type { FavoritesApi } from './favorites';
import { copyText } from './clipboard';
import { shareCard } from './shareCard';
import { matnText } from './matn';
import { hadithPreview } from './preview';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { TextField } from '@instinct/files';
import { loadHadith, type HadithBook } from './corpus';
import { normalizeAr } from './search';
import { normalizeAr } from './search';
import type { HadithBook } from './corpus';
import { arDigits } from './prayer';

const PAGE = 40;

export function HadithPanel({ fav }: { fav: FavoritesApi }) {
    const [books, setBooks] = useState<HadithBook[] | null>(null);
    const [norm, setNorm] = useState<Map<string, string[]>>(new Map());
    const [busy, setBusy] = useState(false);
    const [stage, setStage] = useState('جارٍ تحميل الأحاديث…');
    const [bookId, setBookId] = useState('all');
    const [typed, setTyped] = useState('');
    const [query, setQuery] = useState('');
    useEffect(() => {
        const timer = window.setTimeout(() => setQuery(typed), 180);
        return () => window.clearTimeout(timer);
    }, [typed]);
    const [shown, setShown] = useState(PAGE);
    const [open, setOpen] = useState<string | null>(null);
    // Ids whose text is really cut by the clamp; only those get "read fully".
    const [cut, setCut] = useState<Set<string>>(new Set());
    const [note, setNote] = useState('');
    const markCut = useCallback((id: string, isCut: boolean) => {
        setCut((prev) => {
            if (prev.has(id) === isCut) return prev;
            const next = new Set(prev);
            if (isCut) next.add(id);
            else next.delete(id);
            return next;
        });
    }, []);

    useEffect(() => {
        let live = true;
        void loadHadith().then((list) => {
            if (!live) return;
            setBooks(list);
            setStage('');
        });
        return () => {
            live = false;
        };
    }, []);

    // Normalising 16,674 texts is the expensive part of a search, so it happens
    // for one book at a time and only once a search is actually typed.
    const terms = useMemo(() => normalizeAr(query).split(' ').filter((word) => word.length >= 3), [query]);
    // Build the search index as soon as the corpus is in memory, not when the
    // reader types the first letter.
    useEffect(() => {
        if (!books || norm.size > 0) return;
        let live = true;
        setBusy(true);
        void (async () => {
            const next = new Map<string, string[]>();
            for (const book of books) {
                next.set(book.id, book.items.map((item) => normalizeAr(item.text)));
                if (!live) return;
                await new Promise((resolve) => window.setTimeout(resolve, 0));
            }
            if (!live) return;
            setNorm(next);
            setBusy(false);
        })();
        return () => {
            live = false;
        };
    }, [books, terms, norm]);

    const copyHadith = async (text: string, ref: string) => {
        const ok = await copyText(`${text}\n\n${ref}`);
        setNote(ok ? 'تم نسخ الحديث.' : 'تعذّر نسخ الحديث الآن.');
    };

    const rows = useMemo(() => {
        if (!books) return [];
        if (terms.length > 0 && norm.size === 0) return [];
        const out: { book: string; id: string; n: number; text: string; grade?: string; chapter?: string; matn: number }[] = [];
        for (const book of books) {
            if (bookId !== 'all' && book.id !== bookId) continue;
            const list = norm.get(book.id);
            if (terms.length > 0 && !list) continue;
            for (let index = 0; index < book.items.length; index += 1) {
                if (terms.length > 0 && !terms.every((term) => list?.[index]?.includes(term))) continue;
                const item = book.items[index];
                if (!item.text.trim()) continue;
                out.push({
                    book: book.name,
                    id: `${book.id}-${item.n}`,
                    n: item.n,
                    text: item.text,
                    grade: item.grade,
                    chapter: item.chapter,
                    matn: item.matn,
                });

            }
        }
        return out;
    }, [books, norm, bookId, query]);

    return (
        <div className="screen">
            <header className="screen-head">
                <h2 className="screen-title">الحديث</h2>
                <p className="screen-sub">
                    {books ? `${arDigits(books.map((book) => book.items.filter((item) => item.text.trim()).length).reduce((a, b) => a + b, 0))} حديث` : 'جارٍ التحميل…'} — البخاري ومسلم ورياض الصالحين والأربعون النووية بالنص الكامل
                </p>
            </header>

            <section className="sheet">
                {stage ? (
                    <div className="hadith-skeleton" aria-hidden="true">
                        <span className="skeleton-line" />
                        <span className="skeleton-line short" />
                        <span className="skeleton-line" />
                        <span className="skeleton-line short" />
                        <p className="note is-live">{stage}</p>
                    </div>
                ) : null}
                {note ? <p className="note is-live">{note}</p> : null}

                <div className="chips-row">
                    <button type="button" className={`chip${bookId === 'all' ? ' is-on' : ''}`} onClick={() => { setBookId('all'); setShown(PAGE); }}>
                        الكل
                    </button>
                    {(books ?? []).map((book) => (
                        <button
                            key={book.id}
                            type="button"
                            className={`chip${bookId === book.id ? ' is-on' : ''}`}
                            onClick={() => { setBookId(book.id); setShown(PAGE); }}
                        >
                            {book.name}
                        </button>
                    ))}
                </div>

                <div className="search-box">
                    <span className="search-icon" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="7" />
                            <line x1="16.5" y1="16.5" x2="21" y2="21" />
                        </svg>
                    </span>
                    <input
                        className="search-input has-icon"
                        type="search"
                        value={typed}
                        onChange={(event) => { setTyped(event.target.value); setShown(PAGE); }}
                        placeholder="اكتب كلمة…"
                        aria-label="ابحث في الحديث"
                    />
                </div>
                <p className="note">
                    {terms.length > 0 && norm.size === 0
                        ? 'جارٍ البحث…'
                        : <><bdi>{arDigits(rows.length)}</bdi> نتيجة</>}
                </p>

                <div className="hadith-list">
                    {rows.slice(0, shown).map((row) => {
                        const preview = hadithPreview(row.text, row.matn);
                        return (
                        <article key={row.id} id={`h-${row.id}`} className="hadith-card">
                            <div className="src-head">
                                <span className="src-ref">
                                    {row.book} — حديث <bdi>{arDigits(row.n)}</bdi>
                                    {row.chapter ? <span className="src-chapter">{row.chapter}</span> : null}
                                </span>
                                {open === row.id || cut.has(row.id) || preview.text !== row.text ? (
                                    <button
                                        type="button"
                                        className="src-more is-action"
                                        onClick={() => {
                                            const next = open === row.id ? null : row.id;
                                            setOpen(next);
                                            if (next) {
                                                window.setTimeout(() => {
                                                    document.getElementById(`h-${row.id}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' });
                                                }, 60);
                                            }
                                        }}
                                    >
                                        {open === row.id ? 'اقصر' : 'اقرأ كامل'}
                                    </button>
                                ) : null}
                            </div>
                            <ClampText
                                text={open === row.id ? row.text : preview.text}
                                open={open === row.id}
                                id={row.id}
                                className={open === row.id || !preview.isnad ? 'src-text' : 'src-text is-isnad'}
                                onOverflow={markCut}
                            />
                            {row.grade ? <p className="src-note">الدرجة كما في المصدر: {row.grade}</p> : null}
                            <div className="src-actions">
                                <button
                                    type="button"
                                    className="src-more"
                                    onClick={() => {
                                        void copyHadith(row.text, `${row.book} — حديث ${arDigits(row.n)}`);
                                    }}
                                >
                                    نسخ
                                </button>
                                <button
                                    type="button"
                                    className="src-more"
                                    onClick={() => {
                                        void shareCard({
                                            text: matnText(row.text, row.matn),
                                            ref: `${row.book} — حديث ${arDigits(row.n)}`,
                                            kicker: row.chapter,
                                        }).then((outcome) =>
                                            setNote(
                                                outcome === 'shared'
                                                    ? 'اتفتحت المشاركة بالكارت.'
                                                    : outcome === 'downloaded'
                                                      ? 'تم تنزيل كارت الحديث.'
                                                      : outcome === 'too-long'
                                                        ? 'الحديث أطول من إنه يتحوّل لكارت مقروء — انسخه أو شاركه نصًا.'
                                                        : 'تعذّر إنشاء الكارت.',
                                            ),
                                        );
                                    }}
                                >
                                    كارت
                                </button>
                                {row.matn > 0 ? (
                                    <button
                                        type="button"
                                        className="src-more"
                                        onClick={() => {
                                            void shareCard({
                                                text: row.text,
                                                ref: `${row.book} — حديث ${arDigits(row.n)}`,
                                                kicker: row.chapter,
                                            }).then((outcome) =>
                                                setNote(
                                                    outcome === 'shared'
                                                        ? 'اتفتحت المشاركة بالكارت الكامل.'
                                                        : outcome === 'downloaded'
                                                          ? 'تم تنزيل كارت الحديث الكامل.'
                                                          : outcome === 'too-long'
                                                            ? 'الحديث أطول من إنه يتحوّل لكارت مقروء — انسخه أو شاركه نصًا.'
                                                            : 'تعذّر إنشاء الكارت.',
                                                ),
                                            );
                                        }}
                                    >
                                        كارت كامل
                                    </button>
                                ) : null}
                                <button
                                    type="button"
                                    className="src-more"
                                    aria-pressed={fav.has(row.id)}
                                    onClick={() =>
                                        fav.toggle({
                                            id: row.id,
                                            kind: 'hadith',
                                            ref: `${row.book} — حديث ${arDigits(row.n)}`,
                                            text: row.text,
                                            note: row.chapter ? `الباب: ${row.chapter}` : 'الحديث',
                                        })
                                    }
                                >
                                    {fav.has(row.id) ? '★ محفوظ' : '☆ احفظ'}
                                </button>
                            </div>
                        </article>
                        );
                    })}
                </div>

                {rows.length > shown ? (
                    <button type="button" className="btn is-ghost" onClick={() => setShown(shown + PAGE)}>
                        المزيد
                    </button>
                ) : null}

                {books && rows.length === 0 ? <p className="note">مفيش حديث فيه الكلمة دي. جرّب كلمة تانية.</p> : null}

                <p className="note">
                    النصوص من مجموعة hadith-api (صحيح البخاري، صحيح مسلم، الأربعون النووية) بالنص الكامل بالإسناد زي ما هي،
                    والأرقام والدرجات مش متغيّرة.
                </p>
            </section>
        </div>
    );
}
