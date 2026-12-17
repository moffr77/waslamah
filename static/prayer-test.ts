// Prayer-time checks against the Egyptian General Authority of Survey table
// (tawkit.net, which prints that method: Fajr 19.5, Isha 17.5, Asr by the
// majority). Run with: npm run test:prayer
//
// The table rounds Dhuhr and Asr up and the rest to the nearest minute, so a
// one-minute gap is expected and allowed; two is the ceiling we accept.
import { METHODS, localParts, timingsFor } from '../src/prayer';
import { buildSchedule } from '../src/schedule';
import { hijriOf } from '../src/hijri';

const egypt = METHODS.find((method) => method.id === 'egypt')!;
const tolerance = 2;

type Case = {
    label: string;
    city: { name: string; lat: number; lng: number; tz: string };
    date: string;
    table: [string, string, string, string, string, string];
};

// Table rows copied from tawkit.net for the same city and day.
const cases: Case[] = [
    {
        label: 'المنصورة ١٧ ديسمبر ٢٠٢٦',
        city: { name: 'المنصورة', lat: 31.04, lng: 31.38, tz: 'Africa/Cairo' },
        date: '2026-12-17T10:00:00+02:00',
        table: ['05:13', '06:46', '11:51', '14:36', '16:55', '18:19'],
    },
    {
        label: 'المنصورة ١١ ديسمبر ٢٠٢٦',
        city: { name: 'المنصورة', lat: 31.04, lng: 31.38, tz: 'Africa/Cairo' },
        date: '2026-12-11T10:00:00+02:00',
        table: ['05:09', '06:42', '11:48', '14:34', '16:53', '18:17'],
    },
    {
        label: 'القاهرة ١ ديسمبر ٢٠٢٦',
        city: { name: 'القاهرة', lat: 30.0444, lng: 31.2357, tz: 'Africa/Cairo' },
        date: '2026-12-01T10:00:00+02:00',
        table: ['05:01', '06:33', '11:44', '14:36', '16:55', '18:17'],
    },
    {
        label: 'الإسكندرية ١٤ ديسمبر ٢٠٢٦',
        city: { name: 'الإسكندرية', lat: 31.2001, lng: 29.9187, tz: 'Africa/Cairo' },
        date: '2026-12-14T10:00:00+02:00',
        table: ['05:17', '06:51', '11:55', '14:41', '16:59', '18:23'],
    },
    {
        label: 'أسوان ١ ديسمبر ٢٠٢٦',
        city: { name: 'أسوان', lat: 24.0889, lng: 32.8998, tz: 'Africa/Cairo' },
        date: '2026-12-01T10:00:00+02:00',
        table: ['04:48', '06:15', '11:37', '14:40', '17:00', '18:18'],
    },
];

const keys = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'] as const;
const toMinutes = (clock: string) => {
    const [h, m] = clock.split(':').map(Number);
    return h * 60 + m;
};

let failures = 0;
const fail = (message: string) => {
    failures += 1;
    console.log(`FAIL ${message}`);
};

for (const testCase of cases) {
    const parts = localParts(new Date(testCase.date), testCase.city.tz);
    const list = timingsFor(testCase.city.lat, testCase.city.lng, egypt, false, parts, 'authority');
    const line: string[] = [];
    keys.forEach((key, index) => {
        const timing = list.find((entry) => entry.key === key);
        if (!timing) {
            fail(`${testCase.label}: ${key} missing`);
            return;
        }
        const clock = `${String(timing.at.getHours()).padStart(2, '0')}:${String(timing.at.getMinutes()).padStart(2, '0')}`;
        const diff = toMinutes(clock) - toMinutes(testCase.table[index]);
        line.push(`${key} ${clock} (${diff > 0 ? '+' : ''}${diff})`);
        if (Math.abs(diff) > tolerance) fail(`${testCase.label}: ${key} app=${clock} table=${testCase.table[index]} diff=${diff}`);
    });
    console.log(`${testCase.label}: ${line.join(' · ')}`);
}

// Egypt returns to summer time from the last Friday in April to the last
// Thursday in October, so the same city must show a different UTC offset in
// July than in December.
const mansoura = cases[0].city;
const offsetOf = (iso: string) => {
    const at = new Date(iso);
    const formatted = new Intl.DateTimeFormat('en-GB', { timeZone: mansoura.tz, timeZoneName: 'longOffset' }).format(at);
    return formatted.includes('+03') ? 3 : formatted.includes('+02') ? 2 : 0;
};
const julyOffset = offsetOf('2026-07-15T12:00:00Z');
const decemberOffset = offsetOf('2026-12-17T12:00:00Z');
console.log(`DST: يوليو +${julyOffset} · ديسمبر +${decemberOffset}`);
if (julyOffset !== 3) fail(`July offset is +${julyOffset}, expected +3 (Egyptian summer time)`);
if (decemberOffset !== 2) fail(`December offset is +${decemberOffset}, expected +2`);

const julyParts = localParts(new Date('2026-07-15T10:00:00+03:00'), mansoura.tz);
const julyList = timingsFor(mansoura.lat, mansoura.lng, egypt, false, julyParts, 'authority');
const julyFajr = julyList.find((entry) => entry.key === 'fajr')!;
const julyMaghrib = julyList.find((entry) => entry.key === 'maghrib')!;
console.log(`يوليو: الفجر ${julyFajr.at.getHours()}:${String(julyFajr.at.getMinutes()).padStart(2, '0')} · المغرب ${julyMaghrib.at.getHours()}:${String(julyMaghrib.at.getMinutes()).padStart(2, '0')}`);
if (julyFajr.at.getHours() !== 4) fail(`July fajr hour is ${julyFajr.at.getHours()}, expected 4`);
if (julyMaghrib.at.getHours() !== 20) fail(`July maghrib hour is ${julyMaghrib.at.getHours()}, expected 20`);

// Ramadan day: the hijri date must say month 9 and the times must exist.
const ramadanParts = localParts(new Date('2026-03-05T10:00:00+02:00'), mansoura.tz);
const ramadanHijri = hijriOf(new Date('2026-03-05T10:00:00+02:00'), mansoura.tz);
const ramadanList = timingsFor(mansoura.lat, mansoura.lng, egypt, false, ramadanParts, 'authority');
console.log(`رمضان: ${ramadanHijri.d}/${ramadanHijri.m}/${ramadanHijri.y}هـ · ${ramadanList.length} وقت`);
if (ramadanHijri.m !== 9) fail(`5 March 2026 is hijri month ${ramadanHijri.m}, expected 9 (Ramadan)`);
if (ramadanList.length !== 6) fail(`Ramadan day returned ${ramadanList.length} times, expected 6`);

// The adhan and the reminders must read the same numbers the screen shows.
const schedule = buildSchedule(
    { name: mansoura.name, lat: mansoura.lat, lng: mansoura.lng, tz: mansoura.tz },
    egypt,
    false,
    new Date('2026-12-17T10:00:00+02:00'),
    1,
    { sound: 'full', prayers: {} },
);
const scheduleFajr = schedule.days[0]?.times.find((entry) => entry.key === 'fajr');
const screenFajr = timingsFor(mansoura.lat, mansoura.lng, egypt, false, localParts(new Date('2026-12-17T10:00:00+02:00'), mansoura.tz), 'authority').find((entry) => entry.key === 'fajr')!;
const same = scheduleFajr?.epochMs === screenFajr.at.getTime();
console.log(`التنبيه والشاشة من نفس المصدر: ${same ? 'نعم' : 'لا'}`);
if (!same) fail('the alarm schedule and the screen disagree on fajr');

console.log(failures === 0 ? 'PASS' : `FAILED ${failures}`);
process.exit(failures === 0 ? 0 : 1);
