// التذكيرات اليومية: تُحفظ على الجهاز، وتُعرض للنسخة الأصلية (APK) عن طريق
// window.waslamahReminders() اللي بترجّع JSON. النسخة الأصلية بتسأل الدالة
// كل شوية، فالتعريف مرة واحدة كفاية، والدالة بتقرأ أحدث قيمة من التخزين.

export type Reminder = {
    id: string;
    title: string;
    body: string;
    route: string;
    hour: number;
    minute: number;
    days: number[];
    enabled: boolean;
    sound: boolean;
};

export const DEFAULT_REMINDERS: Reminder[] = [
    {
        id: 'morning-adhkar',
        title: 'أذكار الصباح',
        body: 'ابدأ يومك بالذكر',
        route: '#/adhkar',
        hour: 6,
        minute: 30,
        days: [],
        enabled: true,
        sound: true,
    },
    {
        id: 'evening-adhkar',
        title: 'أذكار المساء',
        body: 'خلص يومك بالذكر',
        route: '#/adhkar',
        hour: 18,
        minute: 30,
        days: [],
        enabled: true,
        sound: true,
    },
    {
        id: 'quran-wird',
        title: 'ورد القرآن اليومي',
        body: 'صفحات النهاردة مستنياك في الختمة',
        route: '#/khatma',
        hour: 20,
        minute: 0,
        days: [],
        enabled: true,
        sound: true,
    },
    {
        id: 'friday',
        title: 'تذكير الجمعة',
        body: 'سورة الكهف والصلاة على النبي ﷺ',
        route: '#/quran/18',
        hour: 9,
        minute: 0,
        // Friday only. The APK reads these as java.util.Calendar day numbers
        // (1 = Sunday … 6 = Friday), which is what Reminders.nextOccurrence compares.
        days: [6],
        enabled: true,
        sound: true,
    },
    {
        id: 'tasbeeh',
        title: 'تذكير التسبيح',
        body: 'سبحان الله وبحمده، سبحان الله العظيم',
        route: '#/tasbeeh',
        hour: 21,
        minute: 0,
        days: [],
        enabled: false,
        sound: true,
    },
];

// Daily reminders live under their own key. An earlier build shared
// 'deen.reminders.v1' with the prayer-bell toggles, which store an object
// ({fajr:true,...}); whichever screen wrote last won and the other one broke.
const KEY = 'deen.dailyReminders.v1';
const LEGACY_KEY = 'deen.reminders.v1';
const MAX_ITEMS = 24;

const clampHour = (value: unknown, fallback: number) => {
    const number = Number(value);
    return Number.isFinite(number) ? Math.min(23, Math.max(0, Math.floor(number))) : fallback;
};

const clampMinute = (value: unknown, fallback: number) => {
    const number = Number(value);
    return Number.isFinite(number) ? Math.min(59, Math.max(0, Math.floor(number))) : fallback;
};

/** The list as it stands on this device, always with the four defaults present. */
export function readReminders(): Reminder[] {
    let raw: unknown = null;
    try {
        const text = window.localStorage.getItem(KEY);
        raw = text ? (JSON.parse(text) as unknown) : null;
        if (raw === null) {
            // Move an old list over, but never touch the key when it holds the
            // prayer-bell object: that belongs to the other screen.
            const legacy = window.localStorage.getItem(LEGACY_KEY);
            const parsed: unknown = legacy ? (JSON.parse(legacy) as unknown) : null;
            if (Array.isArray(parsed)) {
                raw = parsed;
                window.localStorage.setItem(KEY, legacy as string);
            }
        }
    } catch {
        raw = null;
    }
    const saved = Array.isArray(raw) ? (raw as Partial<Reminder>[]) : [];
    const byId = new Map<string, Partial<Reminder>>();
    for (const entry of saved) {
        if (entry && typeof entry.id === 'string') byId.set(entry.id, entry);
    }
    const merged = DEFAULT_REMINDERS.map((base) => {
        const patch = byId.get(base.id);
        if (!patch) return { ...base };
        return {
            ...base,
            title: typeof patch.title === 'string' && patch.title.trim() ? patch.title : base.title,
            body: typeof patch.body === 'string' ? patch.body : base.body,
            route: typeof patch.route === 'string' ? patch.route : base.route,
            hour: clampHour(patch.hour, base.hour),
            minute: clampMinute(patch.minute, base.minute),
            days: Array.isArray(patch.days)
                ? patch.days.map((day) => Number(day)).filter((day) => Number.isInteger(day) && day >= 0 && day <= 6)
                : base.days,
            enabled: typeof patch.enabled === 'boolean' ? patch.enabled : base.enabled,
            sound: typeof patch.sound === 'boolean' ? patch.sound : base.sound,
        };
    });
    return merged.slice(0, MAX_ITEMS);
}

export function saveReminders(list: Reminder[]) {
    try {
        window.localStorage.setItem(KEY, JSON.stringify(list));
    } catch {
        // Storage blocked: the in-memory list still drives the settings screen.
    }
    publishReminders();
}

export function timezoneName(): string {
    try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Africa/Cairo';
    } catch {
        return 'Africa/Cairo';
    }
}

export function remindersPayload(): string {
    const items = readReminders().map((item) => ({
        id: item.id,
        title: item.title,
        body: item.body,
        route: item.route,
        hour: item.hour,
        minute: item.minute,
        days: item.days,
        enabled: item.enabled,
        sound: item.sound,
    }));
    return JSON.stringify({ version: 1, timezone: timezoneName(), items });
}

type Host = { waslamahReminders?: () => string; __WASLAMAH_REMINDERS__?: string };

/** Defines the bridge the APK polls. Safe to call more than once. */
export function publishReminders() {
    const host = window as unknown as Host;
    const json = remindersPayload();
    host.waslamahReminders = () => remindersPayload();
    host.__WASLAMAH_REMINDERS__ = json;
    try {
        document.dispatchEvent(new CustomEvent('waslamah:reminders', { detail: json }));
    } catch {
        // Old webviews without CustomEvent still have the globals.
    }
}
