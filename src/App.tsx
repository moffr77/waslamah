import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Closing, FileCard, Header, NavLink, Route, Routes, useNavigate } from '@instinct/files';
import { CITIES, DEFAULT_CITY, type City } from './cities';
import { arCount } from './num';
import { SETS, type DhikrSetId } from './adhkar';
import { QuranPanel } from './QuranPanel';
import { AskPanel } from './AskPanel';
import { HadithPanel } from './HadithPanel';
import { BackupScreen } from './BackupScreen';
import { ZakatScreen } from './ZakatScreen';
import { SettingsPanel } from './SettingsPanel';
import { KhatmaScreen, QuizScreen, SahabaScreen, SearchScreen } from './MorePanels';
import { useFavorites } from './favorites';
import {
    AboutScreen,
    ArticlesScreen,
    FavoritesScreen,
    AdhkarNow,
    ContinueReading,
    DailyCards,
    QuickRow,
    SectionGrid,
    MoreScreen,
    QuotesScreen,
    ReminderScreen,
    RotatingAyah,
    ShareScreen,
    Splash,
    StoriesScreen,
} from './MoreScreens';
import { placeFromFix, useDeviceLocation, type LocProps, type Place } from './location';
import { buildSchedule, publishSchedule } from './schedule';
import { useStored } from './storage';
import { publishReminders } from './reminders';

// The APK polls window.waslamahReminders(); define it as soon as the bundle loads.
publishReminders();
import { MapStrip, MosqueScene, MosqueSkyline, PatternBackdrop } from './art';
import { BellIcon, Chevron, CloseIcon, PrayerGlyph, TabIcon, TileGlyph, type TabName } from './icons';
import { BrandMark, Splash } from './brand';
import { PrayerLog } from './PrayerLog';
import { DuasScreen } from './DuasScreen';
import { hijriLabel, hijriOf } from './hijri';
import {
    METHODS,
    arabicClock,
    arDigits,
    dayKey,
    distanceToKaaba,
    formatClock,
    formatCountdown,
    localParts,
    ROUNDINGS,
    qiblaBearing,
    timingsFor,
    type DayParts,
    type MethodId,
    type PrayerKey,
    type Rounding,
    type Timing,
} from './prayer';

/** Screenshot and preview override: ?theme=dark or ?theme=light. */
function forcedTheme(): Theme | null {
    try {
        const value = new URLSearchParams(window.location.search).get('theme');
        return value === 'dark' || value === 'light' ? value : null;
    } catch {
        return null;
    }
}

const REMINDABLE: PrayerKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
const PHRASES = ['سُبْحَانَ اللَّهِ', 'الْحَمْدُ لِلَّهِ', 'اللَّهُ أَكْبَرُ', 'لَا إِلَهَ إِلَّا اللَّهُ'];
const TARGETS = [33, 99, 100, 0];
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const SHORT_WEEKDAYS: Record<string, string> = {
    Sun: 'أحد',
    Mon: 'اثنين',
    Tue: 'ثلاثاء',
    Wed: 'أربعاء',
    Thu: 'خميس',
    Fri: 'جمعة',
    Sat: 'سبت',
};
const WEEKDAYS: Record<string, string> = {
    Sun: 'الأحد',
    Mon: 'الاثنين',
    Tue: 'الثلاثاء',
    Wed: 'الأربعاء',
    Thu: 'الخميس',
    Fri: 'الجمعة',
    Sat: 'السبت',
};

import type { Theme } from './theme';
type Method = (typeof METHODS)[number];

function clock12(at: Date, timeZone: string): { time: string; suffix: string } {
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    }).formatToParts(at);
    const hour = String(Number(parts.find((part) => part.type === 'hour')?.value ?? '0'));
    const minute = parts.find((part) => part.type === 'minute')?.value ?? '00';
    const period = (parts.find((part) => part.type === 'dayPeriod')?.value ?? 'am').toLowerCase();
    return { time: arDigits(`${hour}:${minute}`), suffix: period.startsWith('p') ? 'م' : 'ص' };
}

function dayLabel(at: Date, timeZone: string): string {
    const parts = localParts(at, timeZone);
    const weekday = new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'short' }).format(at);
    return `${WEEKDAYS[weekday] ?? ''} ${arDigits(parts.d)} ${MONTHS[parts.m - 1]}`;
}

function shiftParts(parts: DayParts, days: number): DayParts {
    const next = new Date(Date.UTC(parts.y, parts.m - 1, parts.d + days));
    return { y: next.getUTCFullYear(), m: next.getUTCMonth() + 1, d: next.getUTCDate() };
}

function Chips<T extends string | number>({
    options,
    value,
    onChange,
    label,
}: {
    options: { value: T; label: string }[];
    value: T;
    onChange: (next: T) => void;
    label?: string;
}) {
    return (
        <div className="chips" role="group" aria-label={label}>
            {options.map((option) => (
                <button
                    key={String(option.value)}
                    type="button"
                    className={`chip${option.value === value ? ' is-on' : ''}`}
                    aria-pressed={option.value === value}
                    onClick={() => onChange(option.value)}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
}

function ScreenHead({ title, subtitle, art }: { title: string; subtitle: string; art?: boolean }) {
    return (
        <header className="screen-head">
            {art ? <span className="screen-art" aria-hidden="true" /> : null}
            <h2 className="screen-title">{title}</h2>
            <p className="screen-sub">{subtitle}</p>
        </header>
    );
}

/* ---------------------------------------------------------------- home */

function HijriPill({
    hijri,
    offset,
    onShift,
}: {
    hijri: { label: string; sub: string };
    offset: number;
    onShift: (next: number) => void;
}) {
    return (
        <div className="hijri-pill">
            <button
                type="button"
                className="hijri-arrow"
                onClick={() => onShift(offset + 1)}
                aria-label="اليوم التالي"
                disabled={offset >= 7}
            >
                <Chevron dir="start" size={16} />
            </button>
            <span className="hijri-text">
                <span className="hijri-main">{hijri.label}</span>
                <span className="hijri-sub">{hijri.sub}</span>
            </span>
            <button
                type="button"
                className="hijri-arrow"
                onClick={() => onShift(offset - 1)}
                aria-label="اليوم السابق"
                disabled={offset <= -7}
            >
                <Chevron dir="end" size={16} />
            </button>
        </div>
    );
}

function PrayerTimesPanel({
    city,
    method,
    asrHanafi,
    rounding,
    now,
    reminders,
    setReminders,
    reminderReady,
    loc,
}: {
    city: City;
    method: Method;
    asrHanafi: boolean;
    rounding: Rounding;
    now: Date;
    reminders: Record<string, boolean>;
    setReminders: (next: Record<string, boolean>) => void;
    reminderReady: boolean;
    loc: LocProps;
}) {
    const [offset, setOffset] = useState(0);
    const [showTimes, setShowTimes] = useState(true);
    const today = localParts(now, city.tz);
    const todayKey = dayKey(today);

    const viewParts = useMemo(() => shiftParts(today, offset), [todayKey, offset]);
    const viewTimings = useMemo(
        () => timingsFor(city.lat, city.lng, method, asrHanafi, viewParts, rounding),
        [city.lat, city.lng, method.id, asrHanafi, rounding, viewParts.y, viewParts.m, viewParts.d],
    );

    const todayTimings = useMemo(
        () => (offset === 0 ? viewTimings : timingsFor(city.lat, city.lng, method, asrHanafi, today, rounding)),
        [offset, viewTimings, city.lat, city.lng, method.id, asrHanafi, rounding, todayKey],
    );

    const upcoming = useMemo(() => {
        const list = [...todayTimings, ...timingsFor(city.lat, city.lng, method, asrHanafi, shiftParts(today, 1), rounding)];
        return list.find((timing) => timing.at.getTime() > now.getTime()) ?? list[list.length - 1];
    }, [todayTimings, city.lat, city.lng, method.id, asrHanafi, rounding, todayKey, now]);

    const after = useMemo(() => {
        const list = [...todayTimings, ...timingsFor(city.lat, city.lng, method, asrHanafi, shiftParts(today, 1), rounding)];
        const index = list.findIndex((timing) => timing.at.getTime() === upcoming.at.getTime());
        return list[index + 1] ?? list[0];
    }, [todayTimings, upcoming.at, city.lat, city.lng, method.id, asrHanafi, rounding, todayKey]);

    const passed = todayTimings.filter((timing) => timing.at.getTime() <= now.getTime());
    const previous = passed.length ? passed[passed.length - 1] : timingsFor(city.lat, city.lng, method, asrHanafi, shiftParts(today, -1), rounding)[5];
    const span = upcoming.at.getTime() - previous.at.getTime();
    const progress = span > 0 ? Math.min(1, Math.max(0, (now.getTime() - previous.at.getTime()) / span)) : 0;
    const remaining = upcoming.at.getTime() - now.getTime();

    const hijri = hijriOf(now, city.tz);
    const viewDate = new Date(Date.UTC(viewParts.y, viewParts.m - 1, viewParts.d, 12));

    const toggle = (key: PrayerKey) => {
        if (!reminderReady) return;
        setReminders({ ...reminders, [key]: !reminders[key] });
    };

    const clock = clock12(upcoming.at, city.tz);
    const afterClock = clock12(after.at, city.tz);

    return (
        <div className="screen">
            <ScreenHead title="مواقيت الصلاة" subtitle={city.name} />
            {loc.showPrompt ? (
                <section className="loc-card">
                    <p className="loc-title">فعّل موقعك يظبط المواقيت على مكانك</p>
                    <p className="loc-body">
                        {loc.status === 'asking'
                            ? 'بنجيب موقعك من الموبايل…'
                            : 'واسلاماه يحسب المواقيت والقبلة على إحداثيات موبايلك بدل ما تختار مدينة. المدينة تفضل موجودة كاحتياطي في أي وقت.'}
                    </p>
                    {loc.message && loc.status !== 'device' ? <p className="loc-error">{loc.message}</p> : null}
                    <div className="loc-actions">
                        <button type="button" className="btn" disabled={loc.status === 'asking'} onClick={loc.onAsk}>
                            اسمح بالموقع
                        </button>
                        <button type="button" className="btn is-ghost" onClick={loc.onDismiss}>
                            ليس الآن
                        </button>
                    </div>
                </section>
            ) : null}
            <section className="home-hero">
                <div className="hero-top">
                    <span className="hero-kicker">الصلاة الجاية{dayKey(localParts(upcoming.at, city.tz)) !== todayKey ? ' · بكرة' : ''}</span>
                </div>
                <div className="hero-name">
                    <PrayerGlyph kind={upcoming.key} size={20} />
                    <span>{upcoming.name}</span>
                </div>
                <p className="hero-time">
                    <bdi>{clock.time}</bdi>
                    <span className="hero-suffix">{clock.suffix}</span>
                </p>
                <p className="hero-sub">
                    باقي <bdi>{arabicClock(remaining)}</bdi> · بعدها {after.name} {afterClock.time} {afterClock.suffix}
                </p>
                <div className="hero-bar" aria-hidden="true">
                    <span style={{ width: `${Math.round(progress * 100)}%` }} />
                </div>
                <div className="hero-art" aria-hidden="true">
                    <MosqueSkyline />
                </div>
            </section>

            <section className="sheet">
                <button type="button" className="btn is-ghost" aria-expanded={showTimes} onClick={() => setShowTimes(!showTimes)}>{showTimes ? 'اخفي باقي الأوقات' : 'عرض باقي الأوقات'}</button>
                {showTimes ? <>
                <HijriPill
                    hijri={{
                        label: hijriLabel(hijriOf(viewDate, city.tz)),
                        sub: offset === 0 ? 'اليوم' : dayLabel(viewDate, city.tz),
                    }}
                    offset={offset}
                    onShift={setOffset}
                />

                <ul className="prayers">
                    {viewTimings.map((timing) => {
                        const isCurrent = offset === 0 && timing.at.getTime() <= now.getTime() && viewTimings[viewTimings.indexOf(timing) + 1]?.at.getTime() > now.getTime();
                        const isNext = offset === 0 && upcoming.at.getTime() === timing.at.getTime();
                        const on = Boolean(reminders[timing.key]);
                        const view = clock12(timing.at, city.tz);
                        return (
                            <li key={timing.key} className={`prow${isCurrent ? ' is-now' : ''}${isNext ? ' is-next' : ''}`}>
                                <span className="prow-name">
                                    <PrayerGlyph kind={timing.key} />
                                    <span>{timing.name}</span>
                                </span>
                                <span className="prow-time">
                                    <bdi>{view.time}</bdi>
                                    <span className="prow-suffix">{view.suffix}</span>
                                </span>
                                {REMINDABLE.includes(timing.key) ? (
                                    <button
                                        type="button"
                                        className={`toggle${on ? ' is-on' : ''}`}
                                        role="switch"
                                        aria-checked={on}
                                        aria-label={`تنبيه صلاة ${timing.name}`}
                                        onClick={() => toggle(timing.key)}
                                    >
                                        <BellIcon on={on} size={15} />
                                    </button>
                                ) : (
                                    <span className="toggle is-blank" aria-hidden="true" />
                                )}
                            </li>
                        );
                    })}
                </ul>

                <p className="sheet-caption">
                    {offset === 0 ? 'اضغط على الجرس لتشغيل تنبيه الصلاة' : `مواقيت ${dayLabel(viewDate, city.tz)}`}
                </p>
                <NavLink to="/log" className="log-link">
                    سجل صلاتك · تابع الخمس صلوات
                </NavLink>
                <p className="sheet-caption">
                    {method.label} · العصر {asrHanafi ? 'على مذهب الحنفي' : 'على مذهب الجمهور'} ·{' '}
                    {rounding === 'nearest' ? 'تقريب زي جوجل' : 'تقريب زي تقويم الهيئة'}
                </p>
                </> : null}
            </section>
        </div>
    );
}

function HomePanel({
    city,
    method,
    asrHanafi,
    rounding,
    now,
    loc,
}: {
    city: City;
    method: Method;
    asrHanafi: boolean;
    rounding: Rounding;
    now: Date;
    loc: LocProps;
}) {
    const navigate = useNavigate();
    const today = localParts(now, city.tz);
    const timings = useMemo(
        () => timingsFor(city.lat, city.lng, method, asrHanafi, today, rounding),
        [city.lat, city.lng, method.id, asrHanafi, rounding, today.y, today.m, today.d],
    );
    const tomorrow = useMemo(() => timingsFor(city.lat, city.lng, method, asrHanafi, shiftParts(today, 1), rounding), [city.lat, city.lng, method.id, asrHanafi, rounding, today.y, today.m, today.d]);
    const next = timings.find((timing) => timing.at.getTime() > now.getTime()) ?? tomorrow[0];
    const clock = clock12(next.at, city.tz);

    return (
        <div className="screen home-screen">
            {loc.showPrompt ? (
                <section className="loc-card">
                    <p className="loc-title">فعّل موقعك يظبط المواقيت على مكانك</p>
                    <p className="loc-body">
                        {loc.status === 'asking'
                            ? 'بنجيب موقعك من الموبايل…'
                            : 'واسلاماه يحسب المواقيت والقبلة على إحداثيات موبايلك بدل ما تختار مدينة. المدينة تفضل احتياطي في أي وقت.'}
                    </p>
                    {loc.message && loc.status !== 'device' ? <p className="loc-error">{loc.message}</p> : null}
                    <div className="loc-actions">
                        <button type="button" className="btn" disabled={loc.status === 'asking'} onClick={loc.onAsk}>
                            اسمح بالموقع
                        </button>
                        <button type="button" className="btn is-ghost" onClick={loc.onDismiss}>
                            ليس الآن
                        </button>
                    </div>
                </section>
            ) : null}

            <section className="home-greet">
                <p className="greet-hi">السلام عليكم</p>
                <p className="greet-date">
                    {hijriLabel(hijriOf(now, city.tz))} · {dayLabel(now, city.tz)}
                </p>
            </section>

            <NavLink to="/prayers" className="frame next-hero">
                <span className="next-hero-art" aria-hidden="true">
                    <MosqueSkyline />
                </span>
                <span className="next-hero-label">الصلاة الجاية{dayKey(localParts(next.at, city.tz)) !== dayKey(today) ? ' · بكرة' : ''}</span>
                <span className="next-hero-name">{next.name}</span>
                <span className="next-hero-time">
                    <bdi>{clock.time}</bdi>
                    <span>{clock.suffix}</span>
                </span>
                <span className="next-hero-left">باقي {arabicClock(next.at.getTime() - now.getTime())} · اضغط للمواقيت كلها</span>
            </NavLink>

            <AdhanHealthChip />

            <DailyCards onOpen={navigate} />

            <ContinueReading />

            <AdhkarNow />

            <SectionGrid />

        </div>
    );
}

/* ---------------------------------------------------------------- qibla */

function QiblaPanel({ city }: { city: City }) {
    const [heading, setHeading] = useState<number | null>(null);
    const [accuracy, setAccuracy] = useState<number | null>(null);
    const [state, setState] = useState<'idle' | 'on' | 'blocked'>('idle');
    const bearing = qiblaBearing(city.lat, city.lng);
    const distance = distanceToKaaba(city.lat, city.lng);
    const listening = useRef(false);

    useEffect(() => {
        if (!listening.current) return;
        const onOrientation = (event: DeviceOrientationEvent & { webkitCompassHeading?: number; webkitCompassAccuracy?: number }) => {
            const compass = typeof event.webkitCompassHeading === 'number' ? event.webkitCompassHeading : null;
            if (typeof event.webkitCompassAccuracy === 'number') setAccuracy(event.webkitCompassAccuracy);
            const alpha = event.alpha;
            if (compass !== null) {
                setHeading(compass);
                return;
            }
            if (alpha === null) return;
            setHeading(360 - alpha);
        };
        window.addEventListener('deviceorientationabsolute', onOrientation as EventListener, true);
        window.addEventListener('deviceorientation', onOrientation as EventListener, true);
        return () => {
            window.removeEventListener('deviceorientationabsolute', onOrientation as EventListener, true);
            window.removeEventListener('deviceorientation', onOrientation as EventListener, true);
        };
    }, [state]);

    const start = async () => {
        type Requestable = { requestPermission?: () => Promise<string> };
        const orientation = (window as unknown as { DeviceOrientationEvent?: Requestable }).DeviceOrientationEvent;
        try {
            if (orientation?.requestPermission) {
                const answer = await orientation.requestPermission();
                if (answer !== 'granted') {
                    setState('blocked');
                    return;
                }
            }
            listening.current = true;
            setState('on');
        } catch {
            setState('blocked');
        }
    };

    // The dial stays north-up. The golden needle shows where the phone points,
    // the kaaba marker sits at the qibla bearing, and "aligned" is the gap
    // between them.
    const deviceAngle = heading ?? 0;
    const delta = heading === null ? null : ((bearing - deviceAngle + 540) % 360) - 180;
    const offBy = delta === null ? null : Math.abs(delta);
    const aligned = offBy !== null && offBy <= 5;
    const near = offBy !== null && offBy > 5 && offBy <= 15;
    const weak = accuracy !== null && accuracy > 25;

    return (
        <div className="screen">
            <ScreenHead title="القبلة" subtitle="اتجاه الكعبة من مكانك" art />
            <section className="sheet qibla-sheet">
                <div className="map-card">
                    <MapStrip cityName={city.name} km={distance} bearing={bearing} />
                </div>

                <div className="facts">
                    <div className="fact">
                        <span className="fact-value">
                            <bdi>{arDigits(Math.round(distance).toLocaleString('en-US'))}</bdi> كم
                        </span>
                        <span className="fact-label">المسافة للكعبة</span>
                    </div>
                    <div className="fact">
                        <span className="fact-value">
                            <bdi>{arDigits(Math.round(bearing))}°</bdi>
                        </span>
                        <span className="fact-label">اتجاه القبلة</span>
                    </div>
                    <div className="fact">
                        <span className="fact-value">
                            <bdi>{heading === null ? '—' : `${arDigits(Math.round(heading))}°`}</bdi>
                        </span>
                        <span className="fact-label">زاوية الجهاز</span>
                    </div>
                </div>

                <p className={`qibla-state${aligned ? ' is-aligned' : near ? ' is-near' : ''}`}>
                    {state !== 'on'
                        ? 'شغّل البوصلة ليتحرك السهم مع هاتفك'
                        : aligned
                          ? 'أنت في اتجاه القبلة ✓'
                          : offBy === null
                            ? 'جارٍ قراءة البوصلة…'
                            : near
                              ? `قريب جدًا · ${arDigits(Math.round(offBy))}° ${(delta ?? 0) > 0 ? 'يمين' : 'شمال'}`
                              : `لف الموبايل ${arDigits(Math.round(offBy))}° ${(delta ?? 0) > 0 ? 'يمين' : 'شمال'}`}
                </p>
                {state === 'on' && (weak || accuracy === null) ? (
                    <p className="qibla-hint">
                        {weak ? 'دقة البوصلة ضعيفة. ' : ''}
                        حرّك الموبايل على شكل رقم ٨ كام مرة بعيد عن أي حديد أو مغناطيس، وبعدها استنى ثانية — كده البوصلة بتتعاير.
                    </p>
                ) : null}

                <div className="dial-card">
                    <svg viewBox="0 0 240 240" className="dial" role="img" aria-label={`اتجاه القبلة ${Math.round(bearing)} درجة من الشمال`}>
                        <circle cx="120" cy="120" r="116" className="dial-face" />
                        <circle cx="120" cy="120" r="104" className="dial-inner" />
                        {Array.from({ length: 60 }, (_, index) => {
                            const major = index % 5 === 0;
                            return (
                                <line
                                    key={index}
                                    x1="120"
                                    y1={major ? 14 : 18}
                                    x2="120"
                                    y2={major ? 26 : 23}
                                    className={major ? 'dial-tick is-major' : 'dial-tick'}
                                    transform={`rotate(${index * 6} 120 120)`}
                                />
                            );
                        })}
                        <text x="120" y="46" className="dial-word">شمال</text>
                        <text x="196" y="124" className="dial-word">شرق</text>
                        <text x="120" y="206" className="dial-word">جنوب</text>
                        <text x="44" y="124" className="dial-word">غرب</text>

                        {/* where the phone is pointing right now (under the marker) */}
                        <g transform={`rotate(${deviceAngle} 120 120)`} className={aligned ? 'dial-needle is-aligned' : 'dial-needle'}>
                            <path d="M120 62 131 124 120 116 109 124Z" />
                        </g>

                        {/* the qibla marker stays put at the true bearing, on top */}
                        <g transform={`rotate(${bearing} 120 120)`} className="dial-qibla">
                            <path d="M120 12 130 32 110 32Z" className="dial-qibla-arrow" />
                            <rect x="112" y="32" width="16" height="15" rx="2" className="dial-kaaba" />
                            <path d="M112 37h16" className="dial-kaaba-band" />
                        </g>
                        <text
                            x="120"
                            y="120"
                            className="dial-qibla-label"
                            transform={`rotate(${bearing} 120 120) translate(0 -60) rotate(${-bearing} 120 120)`}
                        >
                            القبلة
                        </text>
                        <circle cx="120" cy="120" r="10" className="dial-hub" />
                        <circle cx="120" cy="120" r="4" className="dial-hub-dot" />
                    </svg>
                    <p className="dial-hint">
                        {state === 'on' && heading !== null
                            ? 'السهم الذهبي يشير إلى اتجاه هاتفك. أدر الهاتف ببطء حتى يلامس السهم علامة القبلة.'
                            : 'علامة القبلة ثابتة على اتجاهها. شغّل البوصلة ليتحرك السهم الذهبي مع هاتفك.'}
                    </p>
                </div>

                <button
                    type="button"
                    className="btn"
                    onClick={() => {
                        if (state === 'on') {
                            // Re-reading the sensor is the calibration: clear the old
                            // reading so the hint shows until a fresh one arrives.
                            setAccuracy(null);
                            setHeading(null);
                            start();
                            return;
                        }
                        void start();
                    }}
                >
                    {state === 'blocked'
                        ? 'البوصلة غير متاحة، استخدم الزاوية'
                        : state === 'on'
                          ? 'معايرة البوصلة'
                          : 'شغّل بوصلة الموبايل'}
                </button>
                <p className="note">
                    الزاوية محسوبة من الشمال الحقيقي بخط الدائرة العظمى بين مكانك والكعبة، ومش محتاجة نت.
                </p>
            </section>
        </div>
    );
}

/* ---------------------------------------------------------------- adhkar */

type AdhkarStore = Record<string, { day: string; counts: Record<string, number> }>;

function AdhkarPanel({ city }: { city: City }) {
    const [store, setStore, saved] = useStored<AdhkarStore>('deen.adhkar.v1', {});
    const [openSet, setOpenSet] = useState<DhikrSetId | null>(null);
    const today = dayKey(localParts(new Date(), city.tz));
    // Taps land faster than React re-renders, so every write reads the newest
    // store from here instead of the one captured when the card was drawn.
    const storeRef = useRef(store);
    storeRef.current = store;

    const progressOf = (id: DhikrSetId) => {
        const set = SETS.find((entry) => entry.id === id) ?? SETS[0];
        const stored = store[id];
        const counts = stored && stored.day === today ? stored.counts : {};
        const done = set.items.filter((item) => (counts[String(item.id)] ?? 0) >= item.repeat).length;
        return { done, total: set.items.length, counts };
    };

    const bump = (id: DhikrSetId, itemId: number, repeat: number) => {
        if (!saved.ready) return;
        const current = storeRef.current;
        const entry = current[id];
        const counts = entry && entry.day === today ? entry.counts : {};
        const base = counts[String(itemId)] ?? 0;
        const next: AdhkarStore = {
            ...current,
            [id]: { day: today, counts: { ...counts, [String(itemId)]: Math.min(repeat, base + 1) } },
        };
        storeRef.current = next;
        setStore(next);
    };

    const reset = (id: DhikrSetId) => {
        if (!saved.ready) return;
        const next: AdhkarStore = { ...storeRef.current, [id]: { day: today, counts: {} } };
        storeRef.current = next;
        setStore(next);
    };

    if (openSet) {
        const set = SETS.find((entry) => entry.id === openSet) ?? SETS[0];
        const { done, total, counts } = progressOf(openSet);
        return (
            <div className="screen">
                <ScreenHead
                    title={set.name}
                    subtitle={`${arDigits(set.items.length)} ذكر · ${arDigits(set.items.reduce((sum, item) => sum + item.repeat, 0))} تكرار`}
                />
                <section className="sheet">
                    <button type="button" className="back" onClick={() => setOpenSet(null)}>
                        <Chevron dir="end" size={16} />
                        كل الأذكار
                    </button>
                    <div className="progress-row">
                        <span className="progress-bar" aria-hidden="true">
                            <span className="progress-fill" style={{ width: `${Math.round((done / total) * 100)}%` }} />
                        </span>
                        <span className="progress-text">
                            <bdi>{arDigits(done)}</bdi> من <bdi>{arDigits(total)}</bdi>
                        </span>
                    </div>

                    <div className="dhikr-list">
                        {set.items.map((item) => {
                            const count = counts[String(item.id)] ?? 0;
                            const complete = count >= item.repeat;
                            return (
                                <article key={item.id} className={`dhikr${complete ? ' is-done' : ''}`}>
                                    <p className="dhikr-text">{item.text}</p>
                                    {item.note ? <p className="dhikr-note">{item.note}</p> : null}
                                    <button
                                        type="button"
                                        className={`counter${complete ? ' is-done' : ''}`}
                                        onClick={() => bump(openSet, item.id, item.repeat)}
                                        aria-label={`عدّاد الذكر، ${count} من ${item.repeat}`}
                                    >
                                        <span className="counter-value">
                                            <bdi>{`${arDigits(count)} من ${arDigits(item.repeat)}`}</bdi>
                                        </span>
                                        <span className="counter-hint">{complete ? 'تم' : 'عدّ'}</span>
                                    </button>
                                </article>
                            );
                        })}
                    </div>

                    <button type="button" className="btn is-ghost" onClick={() => reset(openSet)}>
                        ابدأ من الأول
                    </button>
                </section>
            </div>
        );
    }

    const featured = progressOf('morning');
    return (
        <div className="screen">
            <ScreenHead title="الأذكار" subtitle="من حصن المسلم" art />
            <section className="sheet">
                <NavLink to="/adhkar" className="feature-card" onClick={(event) => { event.preventDefault(); setOpenSet('morning'); }}>
                    <span className="feature-icon g3">
                        <TileGlyph name="adhkar" />
                    </span>
                    <span className="feature-body">
                        <span className="feature-title">أذكار الصباح</span>
                        <span className="feature-sub">
                            قراءة اليوم <bdi>{arDigits(featured.done)}</bdi> من <bdi>{arDigits(featured.total)}</bdi>
                        </span>
                        <span className="progress-bar" aria-hidden="true">
                            <span
                                className="progress-fill"
                                style={{ width: `${Math.round((featured.done / featured.total) * 100)}%` }}
                            />
                        </span>
                    </span>
                </NavLink>

                <p className="block-label">قائمة الأذكار</p>
                <ul className="cat-list">
                    {SETS.map((set) => {
                        const { done, total } = progressOf(set.id);
                        return (
                            <li key={set.id}>
                                <button type="button" className="cat-row" onClick={() => setOpenSet(set.id)}>
                                    <span className="cat-icon g2">
                                        <TileGlyph name="tasbeeh" size={20} />
                                    </span>
                                    <span className="cat-body">
                                        <span className="cat-title">{set.name}</span>
                                        <span className="cat-preview">
                                            {set.items[0] ? `${set.items[0].text.slice(0, 78)}…` : ''}
                                        </span>
                                        <span className="cat-sub">
                                            قراءة اليوم <bdi>{arDigits(done)}</bdi> من <bdi>{arDigits(total)}</bdi>
                                        </span>
                                        <span className="progress-bar" aria-hidden="true">
                                            <span
                                                className="progress-fill"
                                                style={{ width: `${Math.round((done / total) * 100)}%` }}
                                            />
                                        </span>
                                    </span>
                                    <Chevron dir="end" size={16} />
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </section>
        </div>
    );
}

/* ---------------------------------------------------------------- tasbeeh */

type Tasbeeh = { count: number; total: number; target: number; phrase: number };

function TasbeehPanel() {
    const [state, setState, saved] = useStored<Tasbeeh>('deen.tasbeeh.v1', { count: 0, total: 0, target: 33, phrase: 0 });
    const { count, total, target, phrase } = state;
    // Same as the adhkar counters: taps arrive faster than renders, so writes
    // go through the newest state rather than the copy captured on draw.
    const stateRef = useRef(state);
    stateRef.current = state;
    const write = (next: Tasbeeh) => {
        stateRef.current = next;
        setState(next);
    };
    const beads = target > 0 ? Math.min(target, 33) : 33;
    const filled = target > 0 ? count : total % beads;
    const rounds = target > 0 ? Math.floor(total / target) + 1 : 1;

    const tap = () => {
        if (!saved.ready) return;
        const live = stateRef.current;
        const next = live.count + 1;
        write({ ...live, count: live.target > 0 && next >= live.target ? 0 : next, total: live.total + 1 });
        try {
            navigator.vibrate?.(12);
        } catch {
            // Vibration is not available everywhere.
        }
    };

    return (
        <div className="screen">
            <ScreenHead title="التسبيح" subtitle="عدّاد بيحفظ عدده" />
            <section className="sheet tasbeeh">
                <div className="dhikr-card">
                    <p className="dhikr-card-text">{PHRASES[phrase]}</p>
                </div>

                <button type="button" className="tap-area" onClick={tap} aria-label="عدّ التسبيح">
                    <span className="tap-count">
                        {target > 0 ? `${arDigits(count)} من ${arDigits(target)}` : arCount(count)}
                    </span>
                    <span className="tap-rounds">
                        الجولات: <bdi>{arCount(rounds)}</bdi>
                    </span>
                    <span className="beads" aria-hidden="true">
                        {Array.from({ length: beads }, (_, index) => (
                            <span key={index} className={`bead${index < filled ? ' is-on' : ''}`} />
                        ))}
                    </span>
                </button>

                <Chips
                    label="الهدف"
                    options={TARGETS.map((value) => ({ value, label: value === 0 ? 'بلا هدف' : arDigits(value) }))}
                    value={target}
                    onChange={(next) => {
                        if (!saved.ready) return;
                        write({ ...stateRef.current, target: next, count: 0 });
                    }}
                />

                <div className="round-row">
                    <button
                        type="button"
                        className="round-btn light"
                        aria-label="غيّر الذكر"
                        onClick={() => {
                            if (!saved.ready) return;
                            write({ ...stateRef.current, phrase: (stateRef.current.phrase + 1) % PHRASES.length, count: 0 });
                        }}
                    >
                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                            <path
                                d="M4.6 16.4 15.2 5.8a2.3 2.3 0 0 1 3.2 3.2L7.8 19.6l-4.4 1.2Z"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>
                    <button
                        type="button"
                        className="round-btn light"
                        aria-label="صفّر العداد"
                        onClick={() => {
                            if (!saved.ready) return;
                            write({ ...stateRef.current, count: 0, total: 0 });
                        }}
                    >
                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                            <path d="M4.8 10.4A7.6 7.6 0 1 1 6 16.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                            <path d="M4.2 4.8v5.6h5.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>

                <p className="note">
                    إجمالي اليوم <bdi>{arCount(total)}</bdi> تسبيحة. العدد محفوظ على الجهاز.
                </p>
            </section>
        </div>
    );
}

/* ---------------------------------------------------------------- calendar */

const HIJRI_MONTH_NAMES = [
    'محرم',
    'صفر',
    'ربيع الأول',
    'ربيع الآخر',
    'جمادى الأولى',
    'جمادى الآخرة',
    'رجب',
    'شعبان',
    'رمضان',
    'شوال',
    'ذو القعدة',
    'ذو الحجة',
];

const OCCASIONS: Record<number, { day: number; label: string }[]> = {
    1: [
        { day: 1, label: 'رأس السنة الهجرية' },
        { day: 10, label: 'يوم عاشوراء' },
    ],
    3: [{ day: 12, label: 'المولد النبوي' }],
    7: [{ day: 27, label: 'الإسراء والمعراج' }],
    8: [{ day: 15, label: 'ليلة النصف من شعبان' }],
    9: [{ day: 1, label: 'أول رمضان' }],
    10: [{ day: 1, label: 'عيد الفطر' }],
    12: [
        { day: 9, label: 'يوم عرفة' },
        { day: 10, label: 'عيد الأضحى' },
    ],
};

function CalendarPanel({ city, method, asrHanafi, rounding }: { city: City; method: Method; asrHanafi: boolean; rounding: Rounding }) {
    const [now] = useState(() => new Date());
    const [offset, setOffset] = useState(0);
    const today = localParts(now, city.tz);
    const selected = shiftParts(today, offset);
    const selectedDate = new Date(Date.UTC(selected.y, selected.m - 1, selected.d, 12));
    const hijri = hijriOf(selectedDate, city.tz);
    const todayHijri = hijriOf(now, city.tz);
    const timings = useMemo(
        () => timingsFor(city.lat, city.lng, method, asrHanafi, selected, rounding),
        [city.lat, city.lng, method.id, asrHanafi, rounding, selected.y, selected.m, selected.d],
    );
    const currentKey = useMemo(() => {
        if (offset !== 0) return null;
        const passed = timings.filter((timing) => timing.at.getTime() <= now.getTime());
        return passed.length ? passed[passed.length - 1].key : null;
    }, [offset, timings, now]);

    const week = useMemo(
        () =>
            Array.from({ length: 7 }, (_, index) => {
                const parts = shiftParts(today, 3 - index);
                const at = new Date(Date.UTC(parts.y, parts.m - 1, parts.d, 12));
                const weekday = new Intl.DateTimeFormat('en-US', { timeZone: city.tz, weekday: 'short' }).format(at);
                return { parts, offset: 3 - index, weekday: SHORT_WEEKDAYS[weekday] ?? '', weekdayKey: weekday, hijri: hijriOf(at, city.tz) };
            }),
        [today.y, today.m, today.d, city.tz],
    );

    const monthName = MONTHS[selected.m - 1];
    const occasions = OCCASIONS[hijri.m] ?? [];

    return (
        <div className="screen">
            <ScreenHead title="التقويم" subtitle="التقويم الهجري والميلادي" />
            <section className="sheet">
                <div className="month-bar">
                    <button type="button" className="hijri-arrow" onClick={() => setOffset(offset - 7)} aria-label="الأسبوع السابق">
                        <Chevron dir="end" size={16} />
                    </button>
                    <span className="month-label">
                        <span>
                            {WEEKDAYS[week.find((day) => day.offset === offset)?.weekdayKey ?? ''] ?? ''}{' '}
                            {arDigits(selected.d)} {monthName} {arDigits(selected.y)}
                        </span>
                        <span className="month-sub">
                            <bdi>{arDigits(hijri.d)}</bdi> {HIJRI_MONTH_NAMES[hijri.m - 1]} <bdi>{arDigits(hijri.y)}</bdi>هـ
                        </span>
                    </span>
                    <button type="button" className="hijri-arrow" onClick={() => setOffset(offset + 7)} aria-label="الأسبوع التالي">
                        <Chevron dir="start" size={16} />
                    </button>
                </div>

                <div className="week-strip">
                    {week.map((day) => {
                        const isSelected = day.offset === offset;
                        return (
                            <button
                                key={day.offset}
                                type="button"
                                className={`day-pill${isSelected ? ' is-on' : ''}`}
                                aria-pressed={isSelected}
                                onClick={() => setOffset(day.offset)}
                            >
                                <span className="day-name">{day.weekday}</span>
                                <span className="day-num">
                                    <bdi>{arDigits(day.parts.d)}</bdi>
                                </span>
                                <span className="day-hijri">
                                    <bdi>{arDigits(day.hijri.d)}</bdi>
                                </span>
                            </button>
                        );
                    })}
                </div>

                <p className="block-label">مواقيت الصلاة</p>
                <ul className="prayers is-plain">
                    {timings.map((timing) => {
                        const view = clock12(timing.at, city.tz);
                        return (
                            <li key={timing.key} className={`prow${currentKey === timing.key ? ' is-now' : ''}`}>
                                <span className="prow-name">
                                    <PrayerGlyph kind={timing.key} />
                                    <span>{timing.name}</span>
                                </span>
                                <span className="prow-time">
                                    <bdi>{view.time}</bdi>
                                    <span className="prow-suffix">{view.suffix}</span>
                                </span>
                            </li>
                        );
                    })}
                </ul>

                <p className="block-label">المناسبات الإسلامية</p>
                {occasions.length ? (
                    <ul className="plain-list">
                        {occasions.map((entry) => (
                            <li key={entry.label}>
                                <bdi>{arDigits(entry.day)}</bdi> {HIJRI_MONTH_NAMES[hijri.m - 1]} · {entry.label}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="note">مفيش مناسبة مشهورة في الشهر ده.</p>
                )}

                <p className="block-label">التاريخ</p>
                <div className="facts">
                    <div className="fact">
                        <span className="fact-value">{hijriLabel(hijri)}</span>
                        <span className="fact-label">التقويم الهجري</span>
                    </div>
                    <div className="fact">
                        <span className="fact-value">
                            <bdi>{arDigits(selected.d)}</bdi> {monthName} <bdi>{arDigits(selected.y)}</bdi>
                        </span>
                        <span className="fact-label">التقويم الميلادي</span>
                    </div>
                </div>
                <p className="note">
                    الهجري من تقويم أم القرى على الجهاز، والمناسبات تُحدَّد بالرؤية فقد تفرق يومًا. اليوم{' '}
                    <bdi>{hijriLabel(todayHijri)}</bdi>.
                </p>
            </section>
        </div>
    );
}

/* ---------------------------------------------------------------- fasting */

function FastingPanel({ city, method, asrHanafi, rounding }: { city: City; method: Method; asrHanafi: boolean; rounding: Rounding }) {
    const [now] = useState(() => new Date());
    const hijri = hijriOf(now, city.tz);
    const parts = localParts(now, city.tz);
    const timings = timingsFor(city.lat, city.lng, method, asrHanafi, parts, rounding);
    const fajr = timings.find((timing) => timing.key === 'fajr');
    const maghrib = timings.find((timing) => timing.key === 'maghrib');
    const weekday = new Intl.DateTimeFormat('en-US', { timeZone: city.tz, weekday: 'short' }).format(now);
    const isRamadan = hijri.m === 9;
    const isWhiteDays = hijri.d >= 13 && hijri.d <= 15;
    const isMondayThursday = weekday === 'Mon' || weekday === 'Thu';
    const status = isRamadan ? 'صيام رمضان' : isWhiteDays ? 'الأيام البيض' : isMondayThursday ? 'الاثنين والخميس' : 'لا صيام مؤكد اليوم';
    const length = fajr && maghrib ? Math.round((maghrib.at.getTime() - fajr.at.getTime()) / 60000) : 0;
    const fajrClock = fajr ? clock12(fajr.at, city.tz) : null;
    const maghribClock = maghrib ? clock12(maghrib.at, city.tz) : null;

    const [log, setLog] = useStored<Record<string, 'done' | 'skip'>>('deen.fasting.v1', {});
    const logRef = useRef(log);
    logRef.current = log;
    const dayOf = (offset: number) => {
        const at = new Date(now.getTime() - offset * 86400000);
        return dayKey(localParts(at, city.tz));
    };
    const mark = (key: string) => {
        const live = { ...logRef.current };
        const state = live[key];
        if (state === undefined) live[key] = 'done';
        else if (state === 'done') live[key] = 'skip';
        else delete live[key];
        logRef.current = live;
        setLog(live);
    };
    const last30 = Array.from({ length: 30 }, (_, index) => dayOf(29 - index));
    const fasted = last30.filter((key) => log[key] === 'done').length;
    const todayKeyStr = dayOf(0);
    const todayState = log[todayKeyStr];

    return (
        <div className="screen">
            <ScreenHead title="الصيام" subtitle={hijriLabel(hijri)} />
            <section className="sheet">
                <div className="fast-card">
                    <span className="fast-status">{status}</span>
                    <p className="fast-line">
                        الفجر {fajrClock ? `${fajrClock.time} ${fajrClock.suffix}` : '—'} · المغرب{' '}
                        {maghribClock ? `${maghribClock.time} ${maghribClock.suffix}` : '—'}
                    </p>
                    <p className="fast-line">
                        طول الصيام حوالي <bdi>{arDigits(Math.floor(length / 60))}</bdi> ساعة و<bdi>{arDigits(length % 60)}</bdi> دقيقة
                    </p>
                </div>
                <article className="frame src-card">
                    <p className="src-note">صيامك في آخر ٣٠ يوم · {arDigits(fasted)} يوم</p>
                    <div className="fast-strip">
                        {last30.map((key) => {
                            const state = log[key];
                            return (
                                <button
                                    key={key}
                                    type="button"
                                    className={`fast-cell${state === 'done' ? ' is-done' : ''}${state === 'skip' ? ' is-skip' : ''}${key === todayKeyStr ? ' is-today' : ''}`}
                                    aria-label={`صيام يوم ${key}`}
                                    onClick={() => mark(key)}
                                />
                            );
                        })}
                    </div>
                    <button
                        type="button"
                        className={`btn${todayState === 'done' ? ' is-ghost' : ''}`}
                        onClick={() => mark(todayKeyStr)}
                    >
                        {todayState === 'done' ? 'صمت اليوم · اضغط للتغيير' : todayState === 'skip' ? 'لم تصم اليوم · اضغط للتغيير' : 'سجّل صيام اليوم'}
                    </button>
                </article>

                <p className="block-label">الصيام المسنون</p>
                <ul className="plain-list">
                    <li>الاثنين والخميس من كل أسبوع.</li>
                    <li>الأيام البيض: الثالث عشر والرابع عشر والخامس عشر من الشهر الهجري.</li>
                    <li>ستة أيام من شوال بعد رمضان.</li>
                    <li>يوم عرفة لغير الحاج، ويوم عاشوراء ويوم قبله.</li>
                </ul>
                <p className="note">
                    هذه هي الأيام المشهورة في السنة، والتفاصيل والفروق بين المذاهب يُسأل عنها أهل العلم. المواقيت هنا محسوبة
                    فلكيًا على الجهاز.
                </p>
            </section>
        </div>
    );
}

/* ---------------------------------------------------------------- adhan */

function AdhanScreen({ timing, city, onClose }: { timing: Timing; city: City; onClose: () => void }) {
    const clock = clock12(timing.at, city.tz);
    return (
        <div className="adhan" role="dialog" aria-modal="true" aria-label={`وقت صلاة ${timing.name}`}>
            <div className="adhan-art">
                <MosqueScene />
            </div>
            <div className="adhan-top">
                <button type="button" className="round-btn" onClick={onClose} aria-label="إغلاق">
                    <CloseIcon />
                </button>
                <span className="adhan-city">{city.name}</span>
            </div>
            <div className="adhan-body">
                <p className="adhan-kicker">حان الآن وقت صلاة</p>
                <p className="adhan-time">
                    <bdi>{clock.time}</bdi>
                    <span className="adhan-suffix">{clock.suffix}</span>
                </p>
                <p className="adhan-name">{timing.name}</p>
                <button type="button" className="pill-primary" onClick={onClose}>
                    صلّ الآن
                </button>
                <div className="adhan-actions">
                    <NavLink to="/qibla" className="pill-ghost" onClick={onClose}>
                        القبلة
                    </NavLink>
                    <NavLink to="/quran" className="pill-ghost" onClick={onClose}>
                        القرآن
                    </NavLink>
                    {typeof window !== 'undefined' && (window as unknown as { AndroidBridge?: { stopAdhan?: () => void } }).AndroidBridge?.stopAdhan ? (
                        <button
                            type="button"
                            className="pill-ghost"
                            onClick={() => {
                                try {
                                    (window as unknown as { AndroidBridge?: { stopAdhan?: () => void } }).AndroidBridge?.stopAdhan?.();
                                } catch {
                                    // nothing to stop
                                }
                                onClose();
                            }}
                        >
                            إيقاف الأذان
                        </button>
                    ) : null}
                </div>
            </div>
        </div>
    );
}

/* ---------------------------------------------------- adhan health chip */

function AdhanHealthChip() {
    const [state, setState] = useState<{ ok: boolean; count: number } | null>(null);
    useEffect(() => {
        const bridge = (window as unknown as { AndroidBridge?: { health?: () => string; status?: () => string } }).AndroidBridge;
        if (!bridge || typeof bridge.health !== 'function') return;
        const read = () => {
            try {
                const health = JSON.parse(bridge.health?.() ?? '{}');
                const status = JSON.parse(bridge.status?.() ?? '{}');
                setState({
                    ok: health.exact !== false && health.battery !== false && health.notifications !== false,
                    count: Number(status.scheduled ?? 0),
                });
            } catch {
                setState(null);
            }
        };
        read();
        document.addEventListener('visibilitychange', read);
        window.addEventListener('focus', read);
        return () => {
            document.removeEventListener('visibilitychange', read);
            window.removeEventListener('focus', read);
        };
    }, []);
    if (!state) return null;
    return (
        <NavLink to="/settings" className={`health-chip${state.ok ? '' : ' is-warn'}`}>
            {state.ok ? `الأذان متظبط · ${arDigits(state.count)} منبه` : 'الأذان يحتاج إذنًا · اضغط هنا'}
        </NavLink>
    );
}

/* ---------------------------------------------------------------- shell */

export default function App() {
    const [cityId, setCityId, citySaved] = useStored<string>('deen.city.v1', DEFAULT_CITY.id);
    const [methodId, setMethodId, methodSaved] = useStored<MethodId>('deen.method.v1', 'egypt');
    const [asrId, setAsrId, asrSaved] = useStored<'standard' | 'hanafi'>('deen.asr.v1', 'standard');
    // How the minute is rounded: the Egyptian Authority tables (default, what
    // the mosques around here announce) or Google's nearest-minute values.
    const [rounding, setRounding, roundingSaved] = useStored<Rounding>('deen.rounding.v1', 'authority');
    const [splash, setSplash] = useState(true);
    // One-time reset of the Asr madhab. An earlier build could leave "الحنفي"
    // stored, and then Asr ran about 40 minutes late for Egypt: the Egyptian
    // General Authority method that Google shows uses the majority rule (shadow
    // one), not the Hanafi one. Everyone starts on the majority rule once, then
    // the setting is the user's own again.
    const [asrReset, setAsrReset, asrResetSaved] = useStored<boolean>('deen.asr.reset.v1', false);
    const [theme, setTheme, themeSaved] = useStored<Theme>('deen.theme.v1', forcedTheme() ?? 'dark');
    const [reminders, setReminders, reminderSaved] = useStored<Record<string, boolean>>('deen.reminders.v1', {
        fajr: true,
        dhuhr: true,
        asr: true,
        maghrib: true,
        isha: true,
    });
    const [adhanSound, setAdhanSound, adhanSaved] = useStored<'full' | 'short' | 'silent'>('deen.adhan.sound.v1', 'full');
    const [adhanByPrayer, setAdhanByPrayer, byPrayerSaved] = useStored<Record<string, 'full' | 'short' | 'silent'>>('deen.adhan.byprayer.v1', {});
    const [prealert, setPrealert, prealertSaved] = useStored<number>('deen.prealert.v1', 0);
    const [quiet, setQuiet, quietSaved] = useStored<boolean>('deen.quiet.v1', false);
    const [locMode, setLocMode, locModeSaved] = useStored<'auto' | 'city'>('deen.loc.mode.v1', 'auto');
    const [locAsked, setLocAsked] = useStored<boolean>('deen.loc.asked.v1', false);
    const device = useDeviceLocation();
    const favorites = useFavorites();
    const [help, setHelp] = useState(false);
    const [adhan, setAdhan] = useState<Timing | null>(null);
    const [now, setNow] = useState(() => new Date());
    const fired = useRef<Set<string>>(new Set());

    const chosen = CITIES.find((entry) => entry.id === cityId) ?? DEFAULT_CITY;
    const place: Place =
        locMode === 'auto' && device.fix
            ? placeFromFix(device.fix, chosen.tz)
            : { ...chosen, source: 'city' };
    const loc: LocProps = {
        status: device.status,
        message: device.message,
        mode: locMode,
        note:
            device.status === 'device' && device.fix
                ? `المواقيت والقبلة على إحداثيات موبايلك: ${device.fix.lat.toFixed(4)}، ${device.fix.lng.toFixed(4)} بدقة حوالي ${device.fix.accuracy} متر، والتوقيت بتوقيت الجهاز.`
                : device.message || 'المواقيت محسوبة على المدينة المختارة. فعّل موقعي من الموبايل لدقة أعلى.',
        showPrompt: locMode === 'auto' && (device.status === 'denied' || device.status === 'error' || !locAsked),
        onAsk: () => {
            if (locMode === 'auto' && locModeSaved.ready) setLocMode('auto');
            setLocAsked(true);
            device.ask();
        },
        onDismiss: () => setLocAsked(true),
        setMode: (next) => {
            if (locModeSaved.ready) setLocMode(next);
        },
    };
    const method = METHODS.find((entry) => entry.id === methodId) ?? METHODS[0];
    const asrHanafi = asrId === 'hanafi';

    useEffect(() => {
        if (asrReset || !asrSaved.ready || !asrResetSaved.ready) return;
        setAsrReset(true);
        if (asrId === 'hanafi') setAsrId('standard');
    }, [asrReset, asrSaved.ready, asrResetSaved.ready, asrId]);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    useEffect(() => {
        const timer = window.setTimeout(() => setSplash(false), 1700);
        return () => window.clearTimeout(timer);
    }, []);

    useEffect(() => {
        const id = window.setInterval(() => setNow(new Date()), 1000);
        return () => window.clearInterval(id);
    }, []);

    const today = localParts(now, place.tz);
    const todayKey = dayKey(today);
    const todayTimings = useMemo(
        () => timingsFor(place.lat, place.lng, method, asrHanafi, today, rounding),
        [place.lat, place.lng, method.id, asrHanafi, rounding, today.y, today.m, today.d],
    );

    useEffect(() => {
        for (const timing of todayTimings) {
            if (!REMINDABLE.includes(timing.key) || !reminders[timing.key]) continue;
            const stamp = `${todayKey}:${timing.key}`;
            const since = now.getTime() - timing.at.getTime();
            if (since >= 0 && since < 60000 && !fired.current.has(stamp)) {
                fired.current.add(stamp);
                setAdhan(timing);
            }
        }
    }, [now, todayTimings, reminders, todayKey]);

    useEffect(() => {
        const bridge = (window as unknown as { AndroidBridge?: { setLocation?: (lat: number, lng: number) => void; clearLocation?: () => void } }).AndroidBridge;
        if (!bridge) return;
        try {
            if (place.source === 'device' && typeof bridge.setLocation === 'function') bridge.setLocation(place.lat, place.lng);
            else if (typeof bridge.clearLocation === 'function') bridge.clearLocation();
        } catch {
            // A bridge that throws is not fatal.
        }
    }, [place.lat, place.lng, place.source]);

    useEffect(() => {
        const sounds: Record<string, 'full' | 'short' | 'none'> = {};
        for (const key of REMINDABLE) {
            const chosen = adhanByPrayer[key] ?? adhanSound;
            sounds[key] = chosen === 'silent' ? 'none' : chosen;
        }
        publishSchedule(
            buildSchedule(place, method, asrHanafi, new Date(), 7, {
                sound: adhanSound === 'silent' ? 'none' : adhanSound,
                prayers: reminders,
                sounds,
                prealert,
                rounding,
            }),
        );
    }, [place.lat, place.lng, place.name, place.tz, place.source, method.id, asrHanafi, rounding, todayKey, adhanSound, adhanByPrayer, reminders, prealert]);

    const storageNote = [locModeSaved.message, citySaved.message, methodSaved.message, asrSaved.message, roundingSaved.message, quietSaved.message, themeSaved.message, reminderSaved.message]
        .filter(Boolean)
        .join(' ');

    return (
        <FileCard dir="rtl" lang="ar">
            <div className="app" data-theme={theme}>
                {splash ? <Splash onDone={() => setSplash(false)} /> : null}
            <PatternBackdrop />
            <div className="appbar brand-head">
                <div className="brand-lockup">
                    <BrandMark size={40} />
                    <div className="brand-words">
                        <span className="brand-name">واسلاماه</span>
                        <span className="brand-tag">دينك.. حياتك.. نجاتك.</span>
                    </div>
                </div>
                <span className="brand-place">{place.source === 'device' ? (place.near ? `${place.near} · موقعك` : 'موقعك') : place.name}</span>
                <button
                    type="button"
                    className="appbar-help"
                    aria-expanded={help}
                    aria-label="مساعدة"
                    onClick={() => setHelp(!help)}
                >
                    ؟
                </button>
            </div>

            {help ? (
                <div className="help-card">
                    <div className="help-head">
                        <p className="help-title">إزاي تستخدم واسلاماه</p>
                        <button type="button" className="round-btn dark" onClick={() => setHelp(false)} aria-label="إغلاق">
                            <CloseIcon size={18} />
                        </button>
                    </div>
                    <ul className="help-list">
                        <li>الرئيسية: مواقيت اليوم، واضغط على جرس أي صلاة لتشغيل تنبيهها.</li>
                        <li>السهمين جنب التاريخ بيغيّروا يوم المواقيت.</li>
                        <li>القبلة: الزاوية من الشمال، وزرار البوصلة بيخلي السهم يتحرك مع الموبايل.</li>
                        <li>الأذكار من الرئيسية، والتسبيح والتقويم والصيام من المزيد.</li>
                        <li>الإعدادات: المدينة، طريقة الحساب، والوضع الفاتح أو الغامق.</li>
                    </ul>
                </div>
            ) : null}

            <Routes>
                <Route path="/" element={<HomePanel city={place} method={method} asrHanafi={asrHanafi} rounding={rounding} now={now} loc={loc} />} />
                <Route path="/log" element={<PrayerLog city={place} />} />
                <Route path="/duaa" element={<DuasScreen />} />
                <Route
                    path="/prayers"
                    element={
                        <PrayerTimesPanel
                            city={place}
                            method={method}
                            asrHanafi={asrHanafi}
                            rounding={rounding}
                            now={now}
                            reminders={reminders}
                            setReminders={setReminders}
                            reminderReady={reminderSaved.ready}
                            loc={loc}
                        />
                    }
                />
                <Route path="/more" element={<MoreScreen />} />
                <Route path="/favorites" element={<FavoritesScreen fav={favorites} />} />
                <Route path="/articles" element={<ArticlesScreen fav={favorites} />} />
                <Route path="/stories" element={<StoriesScreen />} />
                <Route path="/sahaba" element={<SahabaScreen />} />
                <Route path="/khatma" element={<KhatmaScreen />} />
                <Route path="/quiz" element={<QuizScreen />} />
                <Route path="/search" element={<SearchScreen />} />
                <Route path="/quotes" element={<QuotesScreen fav={favorites} />} />
                <Route path="/reminder" element={<ReminderScreen />} />
                <Route path="/share" element={<ShareScreen />} />
                <Route path="/about" element={<AboutScreen />} />
                <Route path="/qibla" element={<QiblaPanel city={place} />} />
                <Route path="/quran" element={<QuranPanel fav={favorites} />} />
                <Route path="/ask" element={<AskPanel fav={favorites} />} />
                <Route path="/hadith" element={<HadithPanel fav={favorites} />} />
                <Route path="/backup" element={<BackupScreen />} />
                <Route path="/zakat" element={<ZakatScreen />} />
                <Route path="/settings" element={<SettingsPanel
                    place={place}
                    cityId={cityId}
                    setCityId={(next) => {
                        if (citySaved.ready) setCityId(next);
                        if (locModeSaved.ready) setLocMode('city');
                    }}
                    method={method}
                    setMethodId={(next) => {
                        if (methodSaved.ready) setMethodId(next);
                    }}
                    asrHanafi={asrHanafi}
                    setAsrId={(next) => {
                        if (asrSaved.ready) setAsrId(next);
                    }}
                    rounding={rounding}
                    setRounding={(next) => {
                        if (roundingSaved.ready) setRounding(next);
                    }}
                    theme={theme}
                    setTheme={(next) => {
                        if (themeSaved.ready) setTheme(next);
                    }}
                    onPreviewAdhan={() => setAdhan(todayTimings.find((timing) => timing.key === 'dhuhr') ?? todayTimings[0])}
                    storageNote={storageNote}
                    loc={loc}
                    reminders={reminders}
                    setReminders={(next) => {
                        if (reminderSaved.ready) setReminders(next);
                    }}
                    reminderReady={reminderSaved.ready}
                    adhanSound={adhanSound}
                    setAdhanSound={(next) => {
                        if (adhanSaved.ready) setAdhanSound(next);
                    }}
                    adhanByPrayer={adhanByPrayer}
                    setAdhanByPrayer={(next) => {
                        if (byPrayerSaved.ready) setAdhanByPrayer(next);
                    }}
                    prealert={prealert}
                    setPrealert={(next) => {
                        if (prealertSaved.ready) setPrealert(next);
                    }}
                    quiet={quiet}
                    setQuiet={(next) => {
                        if (quietSaved.ready) setQuiet(next);
                    }}
                />} />
                <Route path="/adhkar" element={<AdhkarPanel city={place} />} />
                <Route path="/tasbeeh" element={<TasbeehPanel />} />
                <Route path="/calendar" element={<CalendarPanel city={place} method={method} asrHanafi={asrHanafi} rounding={rounding} />} />
                <Route path="/fasting" element={<FastingPanel city={place} method={method} asrHanafi={asrHanafi} rounding={rounding} />} />
            </Routes>

            <nav className="tabbar" aria-label="أقسام التطبيق">
                <Tab to="/" name="home" label="الرئيسية" />
                <Tab to="/favorites" name="favorites" label="المفضلة" />
                <Tab to="/more" name="more" label="المزيد" />
            </nav>

            {adhan ? <AdhanScreen timing={adhan} city={place} onClose={() => setAdhan(null)} /> : null}
            </div>
        </FileCard>
    );
}

function Tab({ to, name, label }: { to: string; name: TabName; label: string }) {
    return (
        <NavLink to={to} end={to === '/'} className="tab">
            <span className="tab-icon">
                <TabIcon name={name} />
            </span>
            <span className="tab-label">{label}</span>
        </NavLink>
    );
}
