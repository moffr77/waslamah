import { useEffect, useMemo, useState } from 'react';
import { Closing, TextField } from '@instinct/files';
import { CITIES } from './cities';
import { METHODS, PRAYER_NAMES, ROUNDINGS, arDigits, type Method, type MethodId, type PrayerKey, type Rounding } from './prayer';
import type { LocProps, Place } from './location';
import type { Theme } from './theme';
import { Chevron, CloseIcon, PrayerGlyph } from './icons';
import { DEFAULT_REMINDERS, saveReminders, type Reminder } from './reminders';
import { useStored } from './storage';
import { APP_VERSION } from './version';

const REMINDABLE: PrayerKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

type SoundId = 'full' | 'short' | 'silent';

type HealthInfo = {
    exact?: boolean;
    battery?: boolean;
    notifications?: boolean;
    android?: string;
    scheduled?: number;
    nextLabel?: string;
    nextAt?: number;
};

type BridgeLike = { health?: () => string; status?: () => string; openSystem?: (what: string) => void; testAdhan?: (minutes: number) => void; stopAdhan?: () => void };

const SOUNDS: { id: SoundId; label: string; short: string; hint: string }[] = [
    { id: 'full', label: 'أذان كامل', short: 'كامل', hint: 'الأذان كامل بصوت مؤذن' },
    { id: 'short', label: 'تنبيه قصير', short: 'قصير', hint: 'تنبيه قصير من غير أذان' },
    { id: 'silent', label: 'صامت', short: 'صامت', hint: 'إشعار بدون صوت' },
];

const PREALERTS: { value: number; label: string; hint: string }[] = [
    { value: 0, label: 'مقفول', hint: 'مفيش تنبيه قبل الأذان' },
    { value: 5, label: '5 دقايق', hint: 'تنبيه هادي قبل الصلاة بخمس دقايق' },
    { value: 10, label: '10 دقايق', hint: 'تنبيه هادي قبل الصلاة بعشر دقايق' },
    { value: 15, label: '15 دقيقة', hint: 'تنبيه هادي قبل الصلاة بربع ساعة' },
];

const ADHAN_SAMPLE = './adhan.mp3';

function SectionIcon({ name }: { name: 'theme' | 'pin' | 'calc' | 'bell' | 'ai' | 'info' }) {
    const line = {
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round' as const,
        strokeLinejoin: 'round' as const,
    };
    return (
        <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true" className="set-icon">
            {name === 'theme' ? (
                <>
                    <circle cx="12" cy="12" r="4.2" {...line} />
                    <path d="M12 3.2v2M12 18.8v2M4.6 12h2M17.4 12h2M6.6 6.6l1.4 1.4M16 16l1.4 1.4M6.6 17.4 8 16M16 8l1.4-1.4" {...line} />
                </>
            ) : null}
            {name === 'pin' ? (
                <>
                    <path d="M12 21c4-4.2 6-7.2 6-9.6A6 6 0 0 0 6 11.4C6 13.8 8 16.8 12 21Z" {...line} />
                    <circle cx="12" cy="11.2" r="2.2" {...line} />
                </>
            ) : null}
            {name === 'calc' ? (
                <>
                    <circle cx="12" cy="12" r="8.4" {...line} />
                    <path d="M15.6 8.4 13.6 13.6 8.4 15.6l2-5.2Z" {...line} />
                </>
            ) : null}
            {name === 'bell' ? (
                <>
                    <path d="M12 3.8a4.6 4.6 0 0 0-4.6 4.6v3L6 14.6h12l-1.4-3.2v-3A4.6 4.6 0 0 0 12 3.8Z" {...line} />
                    <path d="M10 17.4a2 2 0 0 0 4 0" {...line} />
                </>
            ) : null}
            {name === 'ai' ? (
                <>
                    <path d="M19.4 11.4c0 3.2-3.3 5.8-7.4 5.8-.8 0-1.7-.1-2.4-.4L5.8 18.6l1.1-3c-.9-1-1.4-2.4-1.4-3.8 0-3.2 3.3-5.8 7.4-5.8s6.5 2.6 6.5 5.4Z" {...line} />
                    <path d="M11.8 8.6l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7Z" fill="currentColor" />
                </>
            ) : null}
            {name === 'info' ? (
                <>
                    <circle cx="12" cy="12" r="8.4" {...line} />
                    <path d="M12 11v5.2M12 8.2v.2" {...line} />
                </>
            ) : null}
        </svg>
    );
}

function Card({
    icon,
    title,
    sub,
    children,
}: {
    icon: 'theme' | 'pin' | 'calc' | 'bell' | 'ai' | 'info';
    title: string;
    sub?: string;
    children: React.ReactNode;
}) {
    return (
        <section className="set-card">
            <header className="set-card-head">
                <span className="set-card-icon">
                    <SectionIcon name={icon} />
                </span>
                <span className="set-card-titles">
                    <span className="set-card-title">{title}</span>
                    {sub ? <span className="set-card-sub">{sub}</span> : null}
                </span>
            </header>
            <div className="set-card-body">{children}</div>
        </section>
    );
}

export function SettingsPanel({
    place,
    cityId,
    setCityId,
    method,
    setMethodId,
    asrHanafi,
    setAsrId,
    rounding,
    setRounding,
    theme,
    setTheme,
    storageNote,
    loc,
    reminders,
    setReminders,
    reminderReady,
    adhanSound,
    setAdhanSound,
    adhanByPrayer,
    setAdhanByPrayer,
    prealert,
    setPrealert,
    quiet,
    setQuiet,
    onPreviewAdhan,
}: {
    place: Place;
    cityId: string;
    setCityId: (next: string) => void;
    method: Method;
    setMethodId: (next: MethodId) => void;
    asrHanafi: boolean;
    setAsrId: (next: 'standard' | 'hanafi') => void;
    rounding: Rounding;
    setRounding: (next: Rounding) => void;
    theme: Theme;
    setTheme: (next: Theme) => void;
    storageNote: string;
    loc: LocProps;
    reminders: Record<string, boolean>;
    setReminders: (next: Record<string, boolean>) => void;
    reminderReady: boolean;
    adhanSound: SoundId;
    setAdhanSound: (next: SoundId) => void;
    adhanByPrayer: Record<string, SoundId>;
    setAdhanByPrayer: (next: Record<string, SoundId>) => void;
    prealert: number;
    setPrealert: (next: number) => void;
    quiet: boolean;
    setQuiet: (next: boolean) => void;
    onPreviewAdhan: () => void;
}) {
    const [sheet, setSheet] = useState<null | 'city' | 'method' | 'asr' | 'rounding' | 'sound' | 'perPrayer' | 'prealert'>(null);
    const [health, setHealth] = useState<HealthInfo | null>(null);
    const bridge = typeof window === 'undefined' ? undefined : (window as unknown as { AndroidBridge?: BridgeLike }).AndroidBridge;
    useEffect(() => {
        if (!bridge) return;
        const read = () => {
            try {
                const info: HealthInfo = {};
                if (typeof bridge.health === 'function') Object.assign(info, JSON.parse(bridge.health() || '{}'));
                if (typeof bridge.status === 'function') Object.assign(info, JSON.parse(bridge.status() || '{}'));
                setHealth(info);
            } catch {
                setHealth({});
            }
        };
        read();
        window.addEventListener('focus', read);
        document.addEventListener('visibilitychange', read);
        return () => {
            window.removeEventListener('focus', read);
            document.removeEventListener('visibilitychange', read);
        };
    }, [bridge]);
    const [storedReminders, setDailyReminders] = useStored<Reminder[]>('deen.dailyReminders.v1', DEFAULT_REMINDERS);
    // Never trust the stored shape: a stray object here used to white-screen this page.
    const dailyReminders = Array.isArray(storedReminders) ? storedReminders : DEFAULT_REMINDERS;
    const patchReminder = (id: string, patch: Partial<Reminder>) => {
        const next = dailyReminders.map((item) => (item.id === id ? { ...item, ...patch } : item));
        setDailyReminders(next);
        saveReminders(next);
    };
    // Latitude first, then longitude, in words so nobody has to guess the order.
    const coords = (lat: number, lng: number) =>
        `${arDigits(lat.toFixed(3))} شمال، ${arDigits(lng.toFixed(3))} شرق`;
    const clockValue = (hour: number, minute: number) =>
        `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
    const [cityQuery, setCityQuery] = useState('');
    const [playing, setPlaying] = useState(false);
    const [soundError, setSoundError] = useState('');
    const currentCity = CITIES.find((entry) => entry.id === cityId) ?? CITIES[0];

    const cityList = useMemo(() => {
        const needle = cityQuery.trim();
        return needle ? CITIES.filter((entry) => entry.name.includes(needle)) : CITIES;
    }, [cityQuery]);

    const togglePrayer = (key: PrayerKey) => {
        if (!reminderReady) return;
        setReminders({ ...reminders, [key]: !reminders[key] });
    };

    const testSound = () => {
        if (adhanSound === 'silent') {
            setSoundError('الصوت على «صامت»: الإشعار هيظهر من غير صوت.');
            onPreviewAdhan();
            return;
        }
        setSoundError('');
        try {
            const audio = new Audio(ADHAN_SAMPLE);
            audio.volume = 0.85;
            if (adhanSound === 'short') audio.addEventListener('timeupdate', () => { if (audio.currentTime >= 10) { audio.pause(); setPlaying(false); } });
            setPlaying(true);
            audio.addEventListener('ended', () => setPlaying(false));
            audio.addEventListener('error', () => {
                setPlaying(false);
                setSoundError('تعذّر تشغيل ملف الأذان على هذا الجهاز.');
            });
            void audio.play().catch(() => {
                setPlaying(false);
                setSoundError('المتصفح رفض تشغيل الصوت.');
            });
        } catch {
            setSoundError('تعذّر تشغيل عيّنة الأذان.');
        }
        onPreviewAdhan();
    };

    const openSystem = (what: string) => {
        try {
            bridge?.openSystem?.(what);
        } catch {
            // an old APK has no such bridge method; the note still explains the fix
        }
    };

    const clockOf = (at?: number) => {
        if (!at) return '';
        try {
            return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { timeZone: 'Africa/Cairo', hour: 'numeric', minute: '2-digit' }).format(new Date(at));
        } catch {
            return '';
        }
    };

    return (
        <div className="screen settings-screen">
            <header className="screen-head">
                <h2 className="screen-title">الإعدادات</h2>
                <p className="screen-sub">المظهر والموقع والحساب والإشعارات</p>
            </header>

            <Card icon="theme" title="المظهر" sub="فاتح أو غامق، والتطبيق بيفتكر اختيارك">
                <div className="seg" role="group" aria-label="المظهر">
                    <button
                        type="button"
                        className={`seg-btn${theme === 'light' ? ' is-on' : ''}`}
                        aria-pressed={theme === 'light'}
                        onClick={() => setTheme('light')}
                    >
                        فاتح
                    </button>
                    <button
                        type="button"
                        className={`seg-btn${theme === 'dark' ? ' is-on' : ''}`}
                        aria-pressed={theme === 'dark'}
                        onClick={() => setTheme('dark')}
                    >
                        غامق
                    </button>
                </div>
            </Card>

            <Card icon="pin" title="الموقع" sub="المواقيت والقبلة على مكانك بالظبط">
                <div className="place-card">
                    <span className="place-name">{place.source === 'device' ? place.name : currentCity.name}</span>
                    <span className="place-meta">
                        {place.source === 'device'
                            ? `موقع الموبايل · دقة حوالي ${arDigits(place.accuracy ?? 0)} متر · ${coords(place.lat, place.lng)}`
                            : `المدينة المختارة · ${coords(place.lat, place.lng)}`}
                    </span>
                </div>
                <div className="seg" role="group" aria-label="مصدر الموقع">
                    <button
                        type="button"
                        className={`seg-btn${loc.mode === 'auto' ? ' is-on' : ''}`}
                        aria-pressed={loc.mode === 'auto'}
                        onClick={() => loc.setMode('auto')}
                    >
                        موقعي من الموبايل
                    </button>
                    <button
                        type="button"
                        className={`seg-btn${loc.mode === 'city' ? ' is-on' : ''}`}
                        aria-pressed={loc.mode === 'city'}
                        onClick={() => loc.setMode('city')}
                    >
                        المدينة المختارة
                    </button>
                </div>
                <p className="set-note">{loc.note}</p>
                <button type="button" className="btn is-ghost" onClick={loc.onAsk} disabled={loc.status === 'asking'}>
                    {loc.status === 'asking' ? 'بنجيب موقعك…' : 'حدّث موقعي الآن'}
                </button>
                <button type="button" className="set-row" onClick={() => setSheet('city')}>
                    <span className="set-row-label">غيّر المدينة</span>
                    <span className="set-row-value">
                        {currentCity.name}
                        <Chevron dir="start" size={16} />
                    </span>
                </button>
            </Card>

            <Card icon="calc" title="طريقة الحساب" sub="زوايا الفجر والعشاء ووقت العصر">
                <button type="button" className="set-row" onClick={() => setSheet('method')}>
                    <span className="set-row-label">طريقة الحساب</span>
                    <span className="set-row-value">
                        {method.label}
                        <Chevron dir="start" size={16} />
                    </span>
                </button>
                <button type="button" className="set-row" onClick={() => setSheet('asr')}>
                    <span className="set-row-label">وقت العصر</span>
                    <span className="set-row-value">
                        {asrHanafi ? 'الحنفي' : 'الجمهور'}
                        <Chevron dir="start" size={16} />
                    </span>
                </button>
                <button type="button" className="set-row" onClick={() => setSheet('rounding')}>
                    <span className="set-row-label">التقريب</span>
                    <span className="set-row-value">
                        {(ROUNDINGS.find((entry) => entry.id === rounding) ?? ROUNDINGS[0]).label}
                        <Chevron dir="start" size={16} />
                    </span>
                </button>
                <p className="set-note">
                    المواقيت بتتحسب فلكيًا على الجهاز بزوايا {method.label}: الفجر {arDigits(String(method.fajr).replace('.', '٫'))}°
                    {method.ishaInterval
                        ? ` والعشاء بعد المغرب ${arDigits(method.ishaInterval)} دقيقة`
                        : ` والعشاء ${arDigits(String(method.isha).replace('.', '٫'))}°`}
                    ، والعصر على مذهب {asrHanafi ? 'الحنفي' : 'الجمهور'}.
                    {rounding === 'nearest'
                        ? ' التقريب لأقرب دقيقة زي جوجل.'
                        : ' الظهر والعصر بيتقرّبوا لفوق زي تقويم الهيئة، والباقي لأقرب دقيقة.'}
                    {' '}الإحداثيات {arDigits(place.lat.toFixed(3).replace('.', '٫'))}، {arDigits(place.lng.toFixed(3).replace('.', '٫'))}.
                </p>
            </Card>

            <Card icon="bell" title="الإشعارات" sub="الصلاة التي تتذكّرها، وصوت الأذان">
                <div className="set-toggles">
                    {REMINDABLE.map((key) => {
                        const on = Boolean(reminders[key]);
                        return (
                            <button
                                key={key}
                                type="button"
                                className={`set-toggle${on ? ' is-on' : ''}`}
                                role="switch"
                                aria-checked={on}
                                onClick={() => togglePrayer(key)}
                            >
                                <span className="set-toggle-name">
                                    <PrayerGlyph kind={key} size={16} />
                                    {PRAYER_NAMES[key]}
                                </span>
                                <span className={`mini-switch${on ? ' is-on' : ''}`} aria-hidden="true" />
                            </button>
                        );
                    })}
                </div>
                <button type="button" className="set-row" onClick={() => setSheet('sound')}>
                    <span className="set-row-label">صوت الأذان</span>
                    <span className="set-row-value">
                        {SOUNDS.find((entry) => entry.id === adhanSound)?.label}
                        <Chevron dir="start" size={16} />
                    </span>
                </button>
                <button type="button" className="set-row" onClick={() => setSheet('perPrayer')}>
                    <span className="set-row-label">أذان كل صلاة</span>
                    <span className="set-row-value">
                        {REMINDABLE.every((key) => (adhanByPrayer[key] ?? adhanSound) === adhanSound)
                            ? 'زي الافتراضي'
                            : 'مخصص لكل صلاة'}
                        <Chevron dir="start" size={16} />
                    </span>
                </button>
                <div className="set-row is-static">
                    <span className="set-row-label">
                        وضع الهدوء
                        <span className="opt-hint">الأذان يفضل إشعار من غير صوت في كل الصلوات، وينفع ترجّع الصوت في أي وقت</span>
                    </span>
                    <button
                        type="button"
                        className={`switch${quiet ? ' is-on' : ''}`}
                        role="switch"
                        aria-checked={quiet}
                        aria-label="وضع الهدوء"
                        onClick={() => {
                            const next = !quiet;
                            setQuiet(next);
                            if (next) {
                                const silent: Record<string, SoundId> = {};
                                for (const key of REMINDABLE) silent[key] = 'silent';
                                setAdhanByPrayer(silent);
                                setAdhanSound('silent');
                                setPrealert(0);
                            } else {
                                setAdhanByPrayer({});
                                setAdhanSound('full');
                            }
                        }}
                    >
                        <span className="switch-dot" />
                    </button>
                </div>
                <button type="button" className="set-row" onClick={() => setSheet('prealert')}>
                    <span className="set-row-label">تنبيه قبل الصلاة</span>
                    <span className="set-row-value">
                        {prealert > 0 ? PREALERTS.find((entry) => entry.value === prealert)?.label ?? `${prealert} دقيقة` : 'مقفول'}
                        <Chevron dir="start" size={16} />
                    </span>
                </button>
                {bridge ? (
                    <div className="health">
                        <p className="block-label">حالة الأذان على الموبايل</p>
                        <div className="health-row">
                            <span>منبهات مجدولة</span>
                            <span className="health-val">{health ? String(health.scheduled ?? 0) : '…'}</span>
                        </div>
                        <div className="health-row">
                            <span>الصلاة الجاية</span>
                            <span className="health-val">
                                {health?.nextLabel ? `${health.nextLabel} ${clockOf(health.nextAt)}` : health ? 'مفيش' : '…'}
                            </span>
                        </div>
                        {([
                            { key: 'exact', label: 'إذن المنبهات الدقيقة', ok: health?.exact },
                            { key: 'battery', label: 'استثناء البطارية', ok: health?.battery },
                            { key: 'notifications', label: 'إشعارات التطبيق', ok: health?.notifications },
                        ] as const).map((row) => (
                            <button
                                key={row.key}
                                type="button"
                                className={`health-row is-btn${row.ok === false ? ' is-warn' : ''}`}
                                onClick={() => openSystem(row.key)}
                            >
                                <span>{row.label}</span>
                                <span className="health-val">{row.ok === undefined ? '…' : row.ok ? '✓ مضبوط' : '⚠️ محتاج إذن'}</span>
                            </button>
                        ))}
                        <p className="set-note">
                            الأرقام دي من الطبقة الأصلية. إذا ظهرت علامة ⚠️ فاضغط عليها لتُفتح شاشة الإعداد التي تضبطها، وبعدها
                            ارجع للتطبيق والحالة هتتحدّث لوحدها.
                        </p>
                        <div className="health-actions">
                            <button type="button" className="btn is-ghost" onClick={() => { try { bridge?.testAdhan?.(1); } catch { /* old APK */ } }}>
                                جرّب الأذان بعد دقيقة
                            </button>
                            <button type="button" className="btn is-ghost" onClick={() => { try { bridge?.stopAdhan?.(); } catch { /* old APK */ } }}>
                                إيقاف الأذان
                            </button>
                        </div>
                        <p className="set-note">
                            «جرّب الأذان» بيحط منبه حقيقي بعد دقيقة وبيعدّي على نفس الطريق بالظبط: المنبه ← خدمة الأذان ← الصوت.
                            اقفل الشاشة واستنى الدقيقة؛ لو سمعته يبقى الأذان على موبايلك متظبط.
                        </p>
                    </div>
                ) : null}
                <button type="button" className="btn is-ghost" onClick={testSound}>
                    {playing ? 'بيشتغل…' : 'جرّب التنبيه'}
                </button>
                {soundError ? <p className="set-note is-warn">{soundError}</p> : null}
                <p className="set-note">
                    جوه الصفحة، شاشة الأذان بتظهر في وقت الصلاة. الإشعار بره الصفحة بيجي من نسخة الأندرويد (APK) وبتحدده
                    الصلوات اللي هنا.
                </p>

                <p className="block-label">تذكيرات يومية</p>
                <div className="rem-list">
                    {dailyReminders.map((item) => (
                        <div className="rem-row" key={item.id}>
                            <div className="rem-text">
                                <span className="rem-title">{item.title}</span>
                                <span className="rem-body">{item.body}</span>
                            </div>
                            <input
                                className="rem-time"
                                type="time"
                                lang="ar-EG"
                                dir="ltr"
                                value={clockValue(item.hour, item.minute)}
                                aria-label={`وقت ${item.title}`}
                                onChange={(event) => {
                                    const [hour, minute] = event.target.value.split(':');
                                    patchReminder(item.id, { hour: Number(hour), minute: Number(minute) });
                                }}
                            />
                            <button
                                type="button"
                                className={`mini-switch${item.enabled ? ' is-on' : ''}`}
                                aria-pressed={item.enabled}
                                aria-label={`تشغيل ${item.title}`}
                                onClick={() => patchReminder(item.id, { enabled: !item.enabled })}
                            />
                        </div>
                    ))}
                </div>
                <p className="set-note">
                    التذكيرات دي بتتقرأ من نسخة الأندرويد وبتظهر في الوقت اللي تختاره، وبتفضل محفوظة بعد ما تقفل التطبيق.
                </p>
            </Card>

            <Card icon="ai" title="الإجابة أونلاين" sub="شغالة لوحدها، من غير أي مفاتيح">
                <p className="set-note">
                    «اسأل واسلاماه» يبحث أولًا على الجهاز في التفسير والأحاديث، وبعدين يبعت سؤالك والنصوص المختارة
                    لخدمة الإجابة اللي شغالة مع التطبيق ويرجّع لك إجابة بالعامية مع المصادر. مش محتاج مفتاح ولا تسجيل.
                </p>
            </Card>

            <Card icon="info" title="عن التطبيق" sub={`واسلاماه ${APP_VERSION}`}>
                <p className="set-note">
                    <b>واسلاماه</b> — مواقيت الصلاة والقبلة والأذكار والقرآن والتفسير والحديث في تطبيق واحد، وفيه سؤال وجواب من
                    المصادر. بتشتغل من غير حساب، والمواقيت والقبلة والتاريخ الهجري والبحث كله بيتحسب على الجهاز.
                </p>
                <p className="set-note">
                    المواقيت بطريقة الهيئة المصرية العامة للمسح (الفجر 19.5°، العشاء 17.5°). الأذكار من «حصن المسلم»
                    (hisnmuslim.com). نص القرآن من مصحف المدينة بخط عثماني مع أرقام صفحات المصحف (api.alquran.cloud). التلاوة
                    سورة كاملة بصوت مشاري راشد العفاسي (mp3quran.net). التفسير من «تفسير الميسر» لمجمع الملك فهد. الأحاديث من
                    صحيح البخاري وصحيح مسلم ورياض الصالحين من hadith-json والأربعين النووية من hadith-api، بأرقام الكتب والأبواب العربية كما في المصدر (الصحيحان صحيحان بشرط مؤلفيهما، والتخريج في النووية ورياض الصالحين مذكور داخل النص). التاريخ الهجري من تقويم أم القرى.
                </p>
                <p className="set-note">التطبيق بيشتغل من غير حساب، وكل حاجة نصية شغالة من غير نت.</p>
            </Card>

            {storageNote ? <p className="set-note">{storageNote}</p> : null}
            <Closing>واسلاماه — التطبيق بيشتغل من غير حساب، والمواقيت والأذكار والقرآن نصًا شغالين من غير نت.</Closing>

            {sheet ? (
                <div className="sheet-layer" role="dialog" aria-label="اختيار">
                    <div className="sheet-card">
                        <div className="sheet-head">
                            <span className="sheet-title">
                                {sheet === 'city'
                                    ? 'المدينة'
                                    : sheet === 'method'
                                      ? 'طريقة الحساب'
                                      : sheet === 'asr'
                                        ? 'وقت العصر'
                                        : sheet === 'rounding'
                                          ? 'التقريب'
                                        : sheet === 'perPrayer'
                                          ? 'أذان كل صلاة'
                                          : sheet === 'prealert'
                                            ? 'تنبيه قبل الصلاة'
                                            : 'صوت الأذان'}
                            </span>
                            <button type="button" className="round-btn dark" onClick={() => setSheet(null)} aria-label="إغلاق">
                                <CloseIcon size={18} />
                            </button>
                        </div>

                        {sheet === 'city' ? (
                            <>
                                <TextField label="ابحث عن مدينة" value={cityQuery} onChange={setCityQuery} />
                                <div className="opt-list">
                                    {cityList.map((entry) => (
                                        <button
                                            key={entry.id}
                                            type="button"
                                            className={`opt-row${entry.id === cityId ? ' is-on' : ''}`}
                                            onClick={() => {
                                                setCityId(entry.id);
                                                setSheet(null);
                                            }}
                                        >
                                            <span>{entry.name}</span>
                                            {entry.id === cityId ? <span className="opt-check">✓</span> : null}
                                        </button>
                                    ))}
                                </div>
                                {cityList.length === 0 ? <p className="set-note">مفيش مدينة بالاسم ده.</p> : null}
                            </>
                        ) : null}

                        {sheet === 'method' ? (
                            <div className="opt-list">
                                {METHODS.map((entry) => (
                                    <button
                                        key={entry.id}
                                        type="button"
                                        className={`opt-row${entry.id === method.id ? ' is-on' : ''}`}
                                        onClick={() => {
                                            setMethodId(entry.id);
                                            setSheet(null);
                                        }}
                                    >
                                        <span>{entry.label}</span>
                                        {entry.id === method.id ? <span className="opt-check">✓</span> : null}
                                    </button>
                                ))}
                            </div>
                        ) : null}

                        {sheet === 'asr' ? (
                            <div className="opt-list">
                                {[
                                    { id: 'standard' as const, label: 'الجمهور', hint: 'الظل مثل الشيء · زي الهيئة المصرية' },
                                    { id: 'hanafi' as const, label: 'الحنفي', hint: 'الظل ضعف الشيء · العصر متأخر حوالي 40 دقيقة' },
                                ].map((entry) => (
                                    <button
                                        key={entry.id}
                                        type="button"
                                        className={`opt-row${(asrHanafi ? 'hanafi' : 'standard') === entry.id ? ' is-on' : ''}`}
                                        onClick={() => {
                                            setAsrId(entry.id);
                                            setSheet(null);
                                        }}
                                    >
                                        <span>
                                            {entry.label}
                                            <span className="opt-hint">{entry.hint}</span>
                                        </span>
                                        {(asrHanafi ? 'hanafi' : 'standard') === entry.id ? <span className="opt-check">✓</span> : null}
                                    </button>
                                ))}
                            </div>
                        ) : null}

                        {sheet === 'rounding' ? (
                            <>
                                <p className="set-note">الفرق بين الاختيارين دقيقة واحدة في الظهر والعصر بس.</p>
                                <div className="opt-list">
                                    {ROUNDINGS.map((entry) => (
                                        <button
                                            key={entry.id}
                                            type="button"
                                            className={`opt-row${entry.id === rounding ? ' is-on' : ''}`}
                                            onClick={() => {
                                                setRounding(entry.id);
                                                setSheet(null);
                                            }}
                                        >
                                            <span>
                                                {entry.label}
                                                <span className="opt-hint">{entry.hint}</span>
                                            </span>
                                            {entry.id === rounding ? <span className="opt-check">✓</span> : null}
                                        </button>
                                    ))}
                                </div>
                            </>
                        ) : null}

                        {sheet === 'perPrayer' ? (
                            <>
                                <p className="set-note">اختار لكل صلاة: أذان كامل، تنبيه قصير، أو صامت (إشعار بس).</p>
                                {REMINDABLE.map((key) => {
                                    const chosen = adhanByPrayer[key] ?? adhanSound;
                                    return (
                                        <div className="per-prayer" key={key}>
                                            <span className="per-prayer-head">
                                                <PrayerGlyph kind={key} size={16} />
                                                {PRAYER_NAMES[key]}
                                            </span>
                                            <div className="seg" role="group" aria-label={`صوت أذان ${PRAYER_NAMES[key]}`}>
                                                {SOUNDS.map((entry) => (
                                                    <button
                                                        key={entry.id}
                                                        type="button"
                                                        className={`seg-btn${chosen === entry.id ? ' is-on' : ''}`}
                                                        aria-pressed={chosen === entry.id}
                                                        onClick={() => {
                                                            const next = { ...adhanByPrayer };
                                                            if (entry.id === adhanSound) delete next[key];
                                                            else next[key] = entry.id;
                                                            setAdhanByPrayer(next);
                                                        }}
                                                    >
                                                        {entry.short}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    );
                                })}
                            </>
                        ) : null}

                        {sheet === 'prealert' ? (
                            <div className="opt-list">
                                {PREALERTS.map((entry) => (
                                    <button
                                        key={entry.value}
                                        type="button"
                                        className={`opt-row${prealert === entry.value ? ' is-on' : ''}`}
                                        onClick={() => {
                                            setPrealert(entry.value);
                                            setSheet(null);
                                        }}
                                    >
                                        <span>
                                            {entry.label}
                                            <span className="opt-hint">{entry.hint}</span>
                                        </span>
                                        {prealert === entry.value ? <span className="opt-check">✓</span> : null}
                                    </button>
                                ))}
                            </div>
                        ) : null}

                        {sheet === 'sound' ? (
                            <div className="opt-list">
                                {SOUNDS.map((entry) => (
                                    <button
                                        key={entry.id}
                                        type="button"
                                        className={`opt-row${entry.id === adhanSound ? ' is-on' : ''}`}
                                        onClick={() => {
                                            setAdhanSound(entry.id);
                                            setSheet(null);
                                        }}
                                    >
                                        <span>
                                            {entry.label}
                                            <span className="opt-hint">{entry.hint}</span>
                                        </span>
                                        {entry.id === adhanSound ? <span className="opt-check">✓</span> : null}
                                    </button>
                                ))}
                            </div>
                        ) : null}
                    </div>
                </div>
            ) : null}
        </div>
    );
}
