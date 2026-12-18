// Prayer time and qibla maths. Solar position follows the standard
// PrayTimes formulation; angles follow the published method parameters.

const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;
const fixAngle = (a: number) => ((a % 360) + 360) % 360;
const fixHour = (a: number) => ((a % 24) + 24) % 24;
const sin = (d: number) => Math.sin(d * D2R);
const cos = (d: number) => Math.cos(d * D2R);
const tan = (d: number) => Math.tan(d * D2R);
const arcsin = (x: number) => R2D * Math.asin(x);
const arccos = (x: number) => R2D * Math.acos(x);
const arctan2 = (y: number, x: number) => R2D * Math.atan2(y, x);
const arccot = (x: number) => R2D * Math.atan(1 / x);

export type MethodId = 'egypt' | 'mwl' | 'umm' | 'karachi' | 'isna' | 'dubai';

export type Method = { id: MethodId; label: string; fajr: number; isha: number; ishaInterval?: number };

export const METHODS: Method[] = [
    { id: 'egypt', label: 'الهيئة المصرية', fajr: 19.5, isha: 17.5 },
    { id: 'mwl', label: 'رابطة العالم الإسلامي', fajr: 18, isha: 17 },
    { id: 'umm', label: 'أم القرى', fajr: 18.5, isha: 0, ishaInterval: 90 },
    { id: 'karachi', label: 'كراتشي', fajr: 18, isha: 18 },
    { id: 'isna', label: 'أمريكا الشمالية', fajr: 15, isha: 15 },
    { id: 'dubai', label: 'دبي', fajr: 18.2, isha: 18.2 },
];

export type PrayerKey = 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export const PRAYER_NAMES: Record<PrayerKey, string> = {
    fajr: 'الفجر',
    sunrise: 'الشروق',
    dhuhr: 'الظهر',
    asr: 'العصر',
    maghrib: 'المغرب',
    isha: 'العشاء',
};

export type Timing = { key: PrayerKey; name: string; at: Date };

export type DayParts = { y: number; m: number; d: number };

/** The calendar date a moment falls on in a given timezone. */
export function localParts(at: Date, timeZone: string): DayParts {
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    }).formatToParts(at);
    const get = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0);
    return { y: get('year'), m: get('month'), d: get('day') };
}

export function dayKey(parts: DayParts): string {
    return `${parts.y}-${String(parts.m).padStart(2, '0')}-${String(parts.d).padStart(2, '0')}`;
}

function julian(y: number, m: number, d: number): number {
    let year = y;
    let month = m;
    if (month <= 2) {
        year -= 1;
        month += 12;
    }
    const a = Math.floor(year / 100);
    const b = 2 - a + Math.floor(a / 4);
    return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + d + b - 1524.5;
}

function sunPosition(jd: number): { declination: number; equation: number } {
    const d = jd - 2451545.0;
    const g = fixAngle(357.529 + 0.98560028 * d);
    const q = fixAngle(280.459 + 0.98564736 * d);
    const l = fixAngle(q + 1.915 * sin(g) + 0.02 * sin(2 * g));
    const e = 23.439 - 0.00000036 * d;
    const declination = arcsin(sin(e) * sin(l));
    const rightAscension = fixHour(arctan2(cos(e) * sin(l), cos(l)) / 15);
    return { declination, equation: q / 15 - rightAscension };
}

function sunAngleTime(angle: number, lat: number, declination: number, noon: number, beforeNoon: boolean): number {
    const t = (1 / 15) * arccos((-sin(angle) - sin(declination) * sin(lat)) / (cos(declination) * cos(lat)));
    return noon + (beforeNoon ? -t : t);
}

export type SolarInput = { lat: number; lng: number; method: Method; asrHanafi: boolean; parts: DayParts };

/** Times for one local date, in UTC decimal hours. */
function solarHours({ lat, lng, method, asrHanafi, parts }: SolarInput): Record<PrayerKey, number> {
    const jd = julian(parts.y, parts.m, parts.d) - lng / (15 * 24);
    const { declination, equation } = sunPosition(jd);
    const noon = 12 - equation - lng / 15;
    const asrAngle = -arccot((asrHanafi ? 2 : 1) + tan(Math.abs(lat - declination)));
    const sunset = sunAngleTime(0.833, lat, declination, noon, false);
    const out: Record<PrayerKey, number> = {
        fajr: sunAngleTime(method.fajr, lat, declination, noon, true),
        sunrise: sunAngleTime(0.833, lat, declination, noon, true),
        dhuhr: noon,
        asr: sunAngleTime(asrAngle, lat, declination, noon, false),
        maghrib: sunset,
        isha: method.ishaInterval ? sunset + method.ishaInterval / 60 : sunAngleTime(method.isha, lat, declination, noon, false),
    };
    // At high latitudes the sun may never reach the Fajr or Isha angle. Fall
    // back to the angle-based portion of the night, the same rule PrayTimes
    // uses, so a time is always shown instead of a blank.
    const night = fixHour(out.sunrise - out.maghrib);
    if (!Number.isFinite(out.fajr)) out.fajr = out.sunrise - (method.fajr / 60) * night;
    if (!Number.isFinite(out.isha)) out.isha = out.maghrib + (method.isha / 60) * night;
    if (!Number.isFinite(out.maghrib)) out.maghrib = out.sunrise - 12;
    if (!Number.isFinite(out.sunrise)) out.sunrise = out.maghrib - 12;
    return out;
}

/**
 * How the computed minute is rounded. 'authority' follows the Egyptian General
 * Authority of Survey tables (Dhuhr and Asr up to the next minute, the rest to
 * the nearest), which is what the mosques around the user announce.
 * 'nearest' rounds every prayer to the nearest minute, which is what Google
 * shows for the same coordinates.
 */
export type Rounding = 'authority' | 'nearest';

export const ROUNDINGS: { id: Rounding; label: string; hint: string }[] = [
    { id: 'authority', label: 'تقويم الهيئة المصرية', hint: 'الظهر والعصر بيتقرّبوا لفوق، والباقي لأقرب دقيقة' },
    { id: 'nearest', label: 'مطابق لجوجل', hint: 'كل الأوقات لأقرب دقيقة' },
];

/** Prayer start times for one local date. */
export function timingsFor(
    lat: number,
    lng: number,
    method: Method,
    asrHanafi: boolean,
    parts: DayParts,
    rounding: Rounding = 'authority',
): Timing[] {
    const hours = solarHours({ lat, lng, method, asrHanafi, parts });
    const midnightUtc = Date.UTC(parts.y, parts.m - 1, parts.d);
    const order: PrayerKey[] = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
    return order.map((key) => {
        const hoursValue = hours[key];
        // Milliseconds first, so floating point noise cannot push a whole
        // minute across the ceiling.
        const minutes = Math.round(hoursValue * 60000) / 1000;
        const up = rounding !== 'nearest' && (key === 'dhuhr' || key === 'asr');
        const rounded = up ? Math.ceil(minutes) : Math.round(minutes);
        return { key, name: PRAYER_NAMES[key], at: new Date(midnightUtc + rounded * 60 * 1000) };
    });
}

export function formatClock(at: Date, timeZone: string): string {
    return new Intl.DateTimeFormat('en-GB', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    }).format(at);
}

const AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

/** Latin digits everywhere: the Arabic-Indic zero is a dot and «١٠٠» reads as «١٠».
    Any Arabic-Indic digit that slips in is converted, so callers can stay as they are. */
export function arDigits(value: string | number): string {
    return String(value)
        .split('')
        .map((char) => {
            const index = AR_DIGITS.indexOf(char);
            return index >= 0 ? String(index) : char;
        })
        .join('');
}

export function formatCountdown(ms: number): string {
    const total = Math.max(0, Math.floor(ms / 1000));
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    const pad = (value: number) => String(value).padStart(2, '0');
    return arDigits(`${pad(hours)}:${pad(minutes)}:${pad(seconds)}`);
}

export function arabicClock(ms: number): string {
    const total = Math.max(0, Math.round(ms / 60000));
    const hours = Math.floor(total / 60);
    const minutes = total % 60;
    if (hours <= 0) return `${arDigits(minutes)} دقيقة`;
    if (minutes === 0) return `${arDigits(hours)} ساعة`;
    return `${arDigits(hours)} ساعة و${arDigits(minutes)} دقيقة`;
}

const KAABA = { lat: 21.4225, lng: 39.8262 };

/** Great-circle bearing from a place to the Kaaba, degrees clockwise from north. */
export function qiblaBearing(lat: number, lng: number): number {
    const dLng = (KAABA.lng - lng) * D2R;
    const lat1 = lat * D2R;
    const lat2 = KAABA.lat * D2R;
    const bearing = Math.atan2(Math.sin(dLng), Math.cos(lat1) * Math.tan(lat2) - Math.sin(lat1) * Math.cos(dLng));
    return fixAngle(bearing * R2D);
}

export function distanceToKaaba(lat: number, lng: number): number {
    const dLat = (KAABA.lat - lat) * D2R;
    const dLng = (KAABA.lng - lng) * D2R;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat * D2R) * Math.cos(KAABA.lat * D2R) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return Math.round(6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}
