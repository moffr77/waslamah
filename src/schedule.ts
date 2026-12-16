// The next seven days of prayer times, handed to the native layer of the APK so
// it can schedule a notification with the adhan sound at each prayer time.
//
// The JSON is published three ways so whichever bridge the wrapper uses finds
// it: a global string, a callable function, and a window event. Nothing here
// touches the network and nothing is hardcoded: every time comes from the same
// calculation the screens use.

import { METHODS, dayKey, timingsFor, type Method, type MethodId } from './prayer';
import type { Place } from './location';

export type ScheduleTime = { key: string; name: string; at: string; epochMs: number; clock: string };

export type ScheduleDay = { date: string; times: ScheduleTime[] };

// 'none' is what the APK wrapper reads as "no sound at all"; it treats a
// missing sound field as 'full', so the app always states it explicitly.
// `sounds` overrides `sound` per prayer, and `prealert` is the quiet reminder
// that fires that many minutes before the adhan (0 turns it off).
export type NotifySettings = {
    sound: 'full' | 'short' | 'none';
    prayers: Record<string, boolean>;
    sounds?: Record<string, 'full' | 'short' | 'none'>;
    prealert?: number;
};

export type PrayerSchedule = {
    app: 'waslamah';
    version: 1;
    generatedAt: string;
    timezone: string;
    place: { label: string; lat: number; lng: number; source: 'device' | 'city'; accuracy?: number };
    method: { id: MethodId; label: string };
    asr: 'standard' | 'hanafi';
    rounding: 'authority' | 'nearest';
    notify: NotifySettings;
    days: ScheduleDay[];
};

function addDays(y: number, m: number, d: number, days: number): { y: number; m: number; d: number } {
    const at = new Date(Date.UTC(y, m - 1, d + days, 12));
    return { y: at.getUTCFullYear(), m: at.getUTCMonth() + 1, d: at.getUTCDate() };
}

function clockIn(at: Date, timeZone: string): string {
    return new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hour12: false }).format(at);
}

export function buildSchedule(
    place: Place,
    method: Method,
    asrHanafi: boolean,
    from: Date,
    days = 7,
    notify: NotifySettings & { rounding?: 'authority' | 'nearest' } = { sound: 'full', prayers: {} },
): PrayerSchedule {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: place.tz, year: 'numeric', month: '2-digit', day: '2-digit' })
        .formatToParts(from);
    const num = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? 0);
    const start = { y: num('year'), m: num('month'), d: num('day') };

    const out: ScheduleDay[] = [];
    for (let index = 0; index < days; index += 1) {
        const day = addDays(start.y, start.m, start.d, index);
        const timings = timingsFor(place.lat, place.lng, method, asrHanafi, day, notify.rounding ?? 'authority');
        out.push({
            date: dayKey(day),
            times: timings.map((timing) => ({
                key: timing.key,
                name: timing.name,
                at: timing.at.toISOString(),
                epochMs: timing.at.getTime(),
                clock: clockIn(timing.at, place.tz),
            })),
        });
    }

    return {
        app: 'waslamah',
        version: 1,
        generatedAt: from.toISOString(),
        timezone: place.tz,
        place: {
            label: place.name,
            lat: place.lat,
            lng: place.lng,
            source: place.source,
            ...(place.source === 'device' ? { accuracy: place.accuracy } : {}),
        },
        method: { id: method.id, label: method.label },
        asr: asrHanafi ? 'hanafi' : 'standard',
        rounding: notify.rounding ?? 'authority',
        notify,
        days: out,
    };
}

type Bridge = { setPrayerSchedule?: (json: string) => void; setPrayerTimes?: (json: string) => void };

export function publishSchedule(schedule: PrayerSchedule) {
    const json = JSON.stringify(schedule);
    const host = window as unknown as Record<string, unknown> & { waslamahPrayerSchedule?: () => string };
    host.__WASLAMAH_PRAYER_SCHEDULE__ = json;
    host.waslamahPrayerSchedule = () => json;

    try {
        document.dispatchEvent(new CustomEvent('waslamah:prayer-schedule', { detail: json }));
    } catch {
        // Very old webviews have no CustomEvent constructor; the globals stand.
    }

    for (const name of ['AndroidBridge', 'WaslamahNative', 'Waslamah', 'Android']) {
        const bridge = host[name] as Bridge | undefined;
        if (!bridge) continue;
        const send = bridge.setPrayerSchedule ?? bridge.setPrayerTimes;
        if (typeof send !== 'function') continue;
        try {
            send.call(bridge, json);
        } catch {
            // A bridge that throws is not fatal: the global is still readable.
        }
    }
}

export const METHOD_BY_ID = (id: MethodId): Method => METHODS.find((entry) => entry.id === id) ?? METHODS[0];
