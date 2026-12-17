import { METHODS, localParts, timingsFor } from '../src/prayer';

const egypt = METHODS.find((m) => m.id === 'egypt')!;
const mansoura = { lat: 31.04, lng: 31.38, tz: 'Africa/Cairo' };
const parts = localParts(new Date('2026-12-17T10:00:00+02:00'), mansoura.tz);
const list = timingsFor(mansoura.lat, mansoura.lng, egypt, false, parts, 'authority');

const want: Record<string, string> = {
    fajr: '05:12',
    sunrise: '06:46',
    dhuhr: '11:51',
    asr: '14:37',
    maghrib: '16:54',
    isha: '18:18',
};

let bad = 0;
for (const timing of list) {
    const hh = String(timing.at.getHours()).padStart(2, '0');
    const mm = String(timing.at.getMinutes()).padStart(2, '0');
    const got = `${hh}:${mm}`;
    const ok = got === want[timing.key];
    if (!ok) bad += 1;
    console.log(`${ok ? 'OK  ' : 'FAIL'} ${timing.key}: app=${got} expected=${want[timing.key]}`);
}
console.log(bad === 0 ? 'PASS' : `FAILED ${bad}`);
process.exit(bad === 0 ? 0 : 1);
