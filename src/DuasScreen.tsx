import { useMemo, useState } from 'react';
import { NavLink } from '@instinct/files';
import { ayahText, surahName } from './corpus';
import { arDigits } from './prayer';
import { Chevron } from './icons';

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

export function DuasScreen() {
    const [open, setOpen] = useState<number | null>(null);
    const [note, setNote] = useState('');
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

    const share = async (text: string, ref: string) => {
        try {
            if (navigator.share) {
                await navigator.share({ title: ref, text: `${text}\n\n${ref}` });
                return;
            }
            await navigator.clipboard.writeText(`${text}\n\n${ref}`);
            setNote('اتنسخ الدعاء، الصقه في أي مكان.');
        } catch {
            setNote('مقدرناش ننسخ الدعاء دلوقتي.');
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
                                <p className={`dua-text${isOpen ? ' is-open' : ''}`}>{entry.text}</p>
                                <div className="dua-foot">
                                    <span className="dua-ref">
                                        {entry.name} · آية <bdi>{arDigits(entry.ayah)}</bdi>
                                    </span>
                                    <span className="dua-actions">
                                        {entry.text.split(/\s+/).length > 14 ? (
                                            <button type="button" className="dua-btn" onClick={() => setOpen(isOpen ? null : id)}>
                                                {isOpen ? 'اقصر' : 'اقرأ كامل'}
                                            </button>
                                        ) : null}
                                        <button type="button" className="dua-btn" onClick={() => void share(entry.text, `${entry.name} · آية ${arDigits(entry.ayah)}`)}>
                                            شارك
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
