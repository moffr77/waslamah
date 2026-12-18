// Hijri dates come from the browser's Umm al-Qura calendar (islamic-umalqura),
// so they are computed on the device with no network.

export type HijriDate = { y: number; m: number; d: number };

export const HIJRI_MONTHS = [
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

const WEEKDAY_INDEX: Record<string, number> = {
    Sat: 0,
    Sun: 1,
    Mon: 2,
    Tue: 3,
    Wed: 4,
    Thu: 5,
    Fri: 6,
};

export const HIJRI_WEEKDAYS = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];

const formatters = new Map<string, Intl.DateTimeFormat>();

function formatter(timeZone: string): Intl.DateTimeFormat {
    const key = timeZone;
    const found = formatters.get(key);
    if (found) return found;
    const made = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', {
        timeZone,
        day: 'numeric',
        month: 'numeric',
        year: 'numeric',
    });
    formatters.set(key, made);
    return made;
}

export function hijriOf(at: Date, timeZone: string): HijriDate {
    const parts = formatter(timeZone).formatToParts(at);
    const read = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0);
    return { y: read('year'), m: read('month'), d: read('day') };
}

const AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
const ar = (value: number) =>
    String(value)
        .split('')
        .map((digit) => {
            const index = AR.indexOf(digit);
            return index >= 0 ? String(index) : digit;
        })
        .join('');

export function hijriLabel(date: HijriDate): string {
    return `${ar(date.d)} ${HIJRI_MONTHS[date.m - 1]} ${ar(date.y)}هـ`;
}

/* A civil day at noon UTC reads as the same calendar day in Cairo. */
function civil(y: number, m: number, d: number): Date {
    return new Date(Date.UTC(y, m - 1, d, 10));
}

function shiftDays(at: Date, days: number): Date {
    return new Date(at.getTime() + days * 86400000);
}

export type HijriMonth = {
    label: string;
    year: number;
    month: number;
    days: number;
    lead: number;
    today: number | null;
    gregorianOf: (day: number) => { y: number; m: number; d: number };
};

/* The month grid for a Hijri month, laid out from Saturday. */
export function hijriMonth(year: number, month: number, timeZone: string, today = new Date()): HijriMonth {
    const now = hijriOf(today, timeZone);
    const delta = (year * 12 + month) - (now.y * 12 + now.m);
    let cursor = shiftDays(civil(now.y, now.m, now.d), Math.round(delta * 29.53));

    for (let step = 0; step < 45; step += 1) {
        const here = hijriOf(cursor, timeZone);
        if (here.m === month && here.y === year && here.d === 1) break;
        const behind = here.m === month && here.y === year ? here.d > 1 : delta < 0 || (here.y === year && here.m < month);
        cursor = shiftDays(cursor, behind ? -1 : 1);
    }

    const first = cursor;
    const firstParts = hijriOf(first, timeZone);
    let days = 29;
    for (let step = 29; step <= 31; step += 1) {
        const probe = hijriOf(shiftDays(first, step - 1), timeZone);
        if (probe.m === month && probe.y === year) days = step;
    }

    const weekday = new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'short' }).format(first);
    const lead = WEEKDAY_INDEX[weekday] ?? 0;
    const sameMonth = firstParts.m === month && firstParts.y === year;

    return {
        label: `${HIJRI_MONTHS[month - 1]} ${year}هـ`,
        year,
        month,
        days: sameMonth ? days : 30,
        lead,
        today: now.y === year && now.m === month ? now.d : null,
        gregorianOf: (day: number) => {
            const at = shiftDays(first, day - 1);
            const parts = new Intl.DateTimeFormat('en-GB', {
                timeZone,
                year: 'numeric',
                month: 'numeric',
                day: 'numeric',
            }).format(at);
            const [d, m, y] = parts.split('/').map(Number);
            return { y, m, d };
        },
    };
}

export function nextHijriMonth(year: number, month: number): { year: number; month: number } {
    return month === 12 ? { year: year + 1, month: 1 } : { year, month: month + 1 };
}

export function previousHijriMonth(year: number, month: number): { year: number; month: number } {
    return month === 1 ? { year: year - 1, month: 12 } : { year, month: month - 1 };
}
