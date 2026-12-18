import { useMemo, useRef, useState } from 'react';
import { NavLink } from '@instinct/files';
import { arDigits, localParts, type City } from './prayer';
import { useStored } from './storage';
import { Chevron } from './icons';

/* A quiet record of the five prayers: the user taps what they prayed, the app
   keeps it on the device and shows the last seven days. No streaks that shame
   anyone, no notifications about missed prayers. */

const KEYS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as const;
type Key = (typeof KEYS)[number];
type Day = Partial<Record<Key, 'done' | 'late' | 'missed'>>;
type Store = Record<string, Day>;

const NAMES: Record<Key, string> = {
    fajr: 'الفجر',
    dhuhr: 'الظهر',
    asr: 'العصر',
    maghrib: 'المغرب',
    isha: 'العشاء',
};

const dayKeyOf = (at: Date, tz: string) => {
    const parts = localParts(at, tz);
    return `${parts.y}-${String(parts.m).padStart(2, '0')}-${String(parts.d).padStart(2, '0')}`;
};

const shift = (at: Date, days: number) => new Date(at.getTime() + days * 86400000);

export function PrayerLog({ city }: { city: City }) {
    const [store, setStore, saved] = useStored<Store>('deen.prayerlog.v1', {});
    // Two taps in the same tick would otherwise both read the render-time store
    // and the second would drop the first.
    const latest = useRef<Store>(store);
    latest.current = store;
    const [offset, setOffset] = useState(0);
    const now = useMemo(() => new Date(), []);
    const at = useMemo(() => shift(now, offset), [now, offset]);
    const key = dayKeyOf(at, city.tz);
    const day = store[key] ?? {};

    const mark = (prayer: Key, state: 'done' | 'late' | 'missed') => {
        if (!saved.ready) return;
        const current = latest.current[key] ?? {};
        const next: Store = { ...latest.current, [key]: { ...current, [prayer]: current[prayer] === state ? undefined : state } };
        latest.current = next;
        setStore(next);
    };

    const week = useMemo(() => {
        const days: { key: string; count: number; label: string }[] = [];
        for (let index = 6; index >= 0; index -= 1) {
            const date = shift(now, -index);
            const id = dayKeyOf(date, city.tz);
            const entry = store[id] ?? {};
            const count = KEYS.filter((prayer) => entry[prayer] === 'done' || entry[prayer] === 'late').length;
            const weekday = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { timeZone: city.tz, weekday: 'short' }).format(date);
            days.push({ key: id, count, label: weekday });
        }
        return days;
    }, [store, city.tz, now]);

    const total = week.reduce((sum, entry) => sum + entry.count, 0);
    const todayLabel = offset === 0 ? 'اليوم' : new Intl.DateTimeFormat('ar-EG-u-nu-latn', { timeZone: city.tz, weekday: 'long', day: 'numeric', month: 'long' }).format(at);

    return (
        <div className="screen log-screen">
            <header className="screen-head">
                <NavLink to="/prayers" className="back">
                    <Chevron dir="start" size={16} />
                    رجوع للمواقيت
                </NavLink>
                <h2 className="screen-title">سجل الصلاة</h2>
                <p className="screen-sub">سجّل صلاتك لنفسك — محفوظ على جهازك ومحدش بيشوفه</p>
            </header>

            <section className="sheet">
                <div className="log-daybar">
                    <button type="button" className="log-nav" aria-label="اليوم السابق" onClick={() => setOffset(offset - 1)}>
                        <Chevron dir="end" size={15} />
                        يوم قبله
                    </button>
                    <span className="log-day">{todayLabel}</span>
                    <button
                        type="button"
                        className="log-nav"
                        aria-label="اليوم التالي"
                        disabled={offset >= 0}
                        onClick={() => setOffset(Math.min(0, offset + 1))}
                    >
                        يوم بعده
                        <Chevron dir="start" size={15} />
                    </button>
                </div>

                <ul className="log-list">
                    {KEYS.map((prayer) => {
                        const state = day[prayer];
                        return (
                            <li key={prayer} className={`log-row${state ? ` is-${state}` : ''}`}>
                                <span className="log-name">{NAMES[prayer]}</span>
                                <span className="log-actions">
                                    <button
                                        type="button"
                                        className={`log-btn${state === 'done' ? ' is-on' : ''}`}
                                        aria-pressed={state === 'done'}
                                        onClick={() => mark(prayer, 'done')}
                                    >
                                        صلّيتها
                                    </button>
                                    <button
                                        type="button"
                                        className={`log-btn is-late${state === 'late' ? ' is-on' : ''}`}
                                        aria-pressed={state === 'late'}
                                        onClick={() => mark(prayer, 'late')}
                                    >
                                        بعد الوقت
                                    </button>
                                    <button
                                        type="button"
                                        className={`log-btn is-missed${state === 'missed' ? ' is-on' : ''}`}
                                        aria-pressed={state === 'missed'}
                                        onClick={() => mark(prayer, 'missed')}
                                    >
                                        فاتتني
                                    </button>
                                </span>
                            </li>
                        );
                    })}
                </ul>

                <div className="log-week">
                    <p className="block-label">آخر 7 أيام · <bdi>{arDigits(total)}</bdi> من <bdi>{arDigits(35)}</bdi></p>
                    <div className="log-bars">
                        {week.map((entry) => (
                            <span key={entry.key} className="log-col" title={`${entry.label}: ${entry.count} من 5`}>
                                <span className={`log-bar${entry.count === 0 ? ' is-empty' : ''}`}>
                                    <span className="log-bar-fill" style={{ height: `${(entry.count / 5) * 100}%` }} />
                                    <span className="log-bar-count">{entry.count > 0 ? arDigits(entry.count) : ''}</span>
                                </span>
                                <span className="log-bar-label">{entry.label}</span>
                            </span>
                        ))}
                    </div>
                </div>

                <p className="note">التسجيل ده ليك لوحدك، ومش بيتبعت لأي حد. لو نسيت تسجّل يوم، مش مشكلة — تقدر ترجع له من السهم.</p>
                <NavLink to="/prayers" className="btn is-ghost">رجوع للمواقيت</NavLink>
            </section>
        </div>
    );
}
