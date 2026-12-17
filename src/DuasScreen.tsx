import { useEffect, useMemo, useRef, useState } from 'react';
import { NavLink } from '@instinct/files';
import { ayahText, surahName } from './corpus';
import { arDigits } from './prayer';
import { Chevron } from './icons';
import { copyText } from './clipboard';
import { shareCard } from './shareCard';

/* Duas taken from the Qur'an itself: each card prints the ayah exactly as it is
   in the bundled mushaf text and names its surah and ayah. Nothing is retyped
   and nothing is composed. Duas from the Sunnah are not in this screen yet
   because every one of them needs its text and its takhrij checked first. */

export const DUA_REFS: { surah: number; ayah: number; theme: string; from?: string }[] = [
    { surah: 2, ayah: 201, theme: 'خير الدنيا والآخرة' },
    { surah: 3, ayah: 8, theme: 'ثبات القلب' },
    { surah: 3, ayah: 16, theme: 'مغفرة الذنوب' },
    { surah: 7, ayah: 23, theme: 'التوبة والرحمة' },
    { surah: 14, ayah: 40, theme: 'الصلاة والذرية' },
    { surah: 17, ayah: 80, theme: 'التوفيق في الدخول والخروج' },
    { surah: 18, ayah: 10, theme: 'الرحمة عند الشدة' },
    { surah: 20, ayah: 25, theme: 'شرح الصدر' },
    { surah: 21, ayah: 83, theme: 'رفع الضر' },
    { surah: 21, ayah: 87, theme: 'دعاء الكرب' },
    { surah: 23, ayah: 118, theme: 'المغفرة والرحمة' },
    { surah: 25, ayah: 74, theme: 'قرة العين في الأهل' },
    { surah: 26, ayah: 83, theme: 'الحكمة والصلاح' },
    { surah: 28, ayah: 24, theme: 'الرزق والافتقار إلى الله', from: 'فَقَالَ رَبِّ' },
    { surah: 23, ayah: 97, theme: 'الاستعاذة من همزات الشياطين' },
    { surah: 59, ayah: 10, theme: 'المغفرة للمؤمنين' },
    { surah: 71, ayah: 28, theme: 'الوالدين والمؤمنين' },
];

const HARAKAT = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u0640]/g;

/* Locate `marker` inside the ayah even though the mushaf writes it with its own
   diacritics: compare both without harakat, then cut the original text at the
   position that match came from. The words shown are never edited. */
function cutFrom(text: string, marker?: string): string {
    if (!marker) return text;
    let plain = '';
    const where: number[] = [];
    for (let i = 0; i < text.length; i += 1) {
        if (!HARAKAT.test(text[i])) {
            plain += text[i];
            where.push(i);
        }
        HARAKAT.lastIndex = 0;
    }
    const at = plain.indexOf(marker.replace(HARAKAT, ''));
    if (at <= 0) return text;
    return `… ${text.slice(where[at])}`;
}

/* Reports whether the 3-line clamp actually hides part of this text, so the
   "read fully" button only shows when there is something to open. */
function DuaText({ text, open, id, onOverflow }: { text: string; open: boolean; id: number; onOverflow: (next: (prev: Set<number>) => Set<number>) => void }) {
    const ref = useRef<HTMLParagraphElement | null>(null);
    useEffect(() => {
        if (open) return;
        const el = ref.current;
        if (!el) return;
        const measure = () => {
            // A -webkit-box clamp reports scrollHeight === clientHeight, so the
            // only reliable test is to unclamp this node for one measurement and
            // put it straight back.
            const shown = el.getBoundingClientRect().height;
            const before = el.getAttribute('style') ?? '';
            el.style.display = 'block';
            el.style.webkitLineClamp = 'unset';
            el.style.overflow = 'visible';
            const full = el.getBoundingClientRect().height;
            el.setAttribute('style', before);
            const cut = full > shown + 2;
            onOverflow((prev) => {
                const next = new Set(prev);
                if (cut) next.add(id);
                else next.delete(id);
                return next;
            });
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(el);
        return () => observer.disconnect();
    }, [id, open, text, onOverflow]);
    return (
        <p ref={ref} className={`dua-text${open ? ' is-open' : ''}`}>
            {text}
        </p>
    );
}

export function DuasScreen() {
    const [open, setOpen] = useState<number | null>(null);
    const [note, setNote] = useState('');
    // Only cards whose text is really clamped by the 3-line rule get the button.
    const [overflow, setOverflow] = useState<Set<number>>(new Set());
    const rows = useMemo(
        () =>
            DUA_REFS.map((entry) => ({
                ...entry,
                // `from` shows only the du'a part of a longer ayah: the words are
                // untouched and the ellipsis says the beginning was skipped.
                text: cutFrom(ayahText(entry.surah, entry.ayah), entry.from),
                name: surahName(entry.surah),
            })).filter((entry) => entry.text),
        [],
    );

    const copy = async (text: string, ref: string) => {
        const ok = await copyText(`${text}\n\n${ref}`);
        setNote(ok ? 'تم نسخ الدعاء، الصقه في أي مكان.' : 'تعذّر نسخ الدعاء الآن.');
    };

    const share = async (text: string, ref: string) => {
        try {
            if (!navigator.share) {
                await copy(text, ref);
                return;
            }
            await navigator.share({ title: ref, text: `${text}\n\n${ref}` });
        } catch {
            setNote('تعذّرت مشاركة الدعاء الآن.');
        }
    };

    return (
        <div className="screen">
            <header className="screen-head">
                <NavLink to="/more" className="back">
                    <Chevron dir="start" size={16} />
                    رجوع
                </NavLink>
                <h2 className="screen-title">أدعية من القرآن</h2>
                <p className="screen-sub">
                    <bdi>{arDigits(rows.length)}</bdi> دعاء — النص من المصحف كما هو، ومكتوب مع كل دعاء سورته وآيته
                </p>
            </header>

            <section className="sheet">
                {note ? <p className="note is-live">{note}</p> : null}
                <ul className="dua-list">
                    {rows.map((entry) => {
                        const id = entry.surah * 1000 + entry.ayah;
                        const isOpen = open === id;
                        return (
                            <li key={id} className={`dua-card${isOpen ? ' is-open' : ''}`}>
                                <p className="dua-theme">{entry.theme}</p>
                                <DuaText text={entry.text} open={isOpen} onOverflow={setOverflow} id={id} />
                                <div className="dua-foot">
                                    <span className="dua-ref">
                                        {entry.name} · آية <bdi>{arDigits(entry.ayah)}</bdi>
                                    </span>
                                    <span className="dua-actions">
                                        {overflow.has(id) ? (
                                            <button type="button" className="dua-btn" onClick={() => setOpen(isOpen ? null : id)}>
                                                {isOpen ? 'اقصر' : 'اقرأ كامل'}
                                            </button>
                                        ) : null}
                                        <button type="button" className="dua-btn" onClick={() => void copy(entry.text, `${entry.name} · آية ${arDigits(entry.ayah)}`)}>
                                            نسخ
                                        </button>
                                        <button type="button" className="dua-btn" onClick={() => void share(entry.text, `${entry.name} · آية ${arDigits(entry.ayah)}`)}>
                                            شارك
                                        </button>
                                        <button
                                            type="button"
                                            className="dua-btn"
                                            onClick={() => {
                                                void shareCard({
                                                    text: entry.text,
                                                    ref: `${entry.name} · آية ${arDigits(entry.ayah)}`,
                                                    kicker: entry.theme,
                                                }).then((outcome) =>
                                                    setNote(
                                                        outcome === 'shared'
                                                            ? 'اتفتحت المشاركة بالكارت.'
                                                            : outcome === 'downloaded'
                                                              ? 'تم تنزيل كارت الدعاء.'
                                                              : 'تعذّر إنشاء الكارت.',
                                                    ),
                                                );
                                            }}
                                        >
                                            كارت
                                        </button>
                                    </span>
                                </div>
                            </li>
                        );
                    })}
                </ul>
                <p className="note">
                    الأدعية هنا كلها من القرآن الكريم، ونصها من نفس المصحف الموجود في التطبيق. أدعية السنة هتتضاف لما
                    نراجع نص كل دعاء وتخريجه من مصدره قبل عرضه.
                </p>
            </section>
        </div>
    );
}
