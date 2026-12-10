// The phone's own coordinates for prayer times and the qibla, with the city
// list as the fallback. A fix is kept on the device so the app opens with the
// last known place and refreshes it quietly.

import { useCallback, useEffect, useRef, useState } from 'react';
import { CITIES, type City } from './cities';

export type LocationStatus = 'unknown' | 'asking' | 'device' | 'denied' | 'error' | 'unsupported';

export type DeviceFix = { lat: number; lng: number; accuracy: number; at: number };

export type Place = City & { source: 'device' | 'city'; accuracy?: number; near?: string };

const FIX_KEY = 'deen.fix.v1';

function readFix(): DeviceFix | null {
    try {
        const raw = window.localStorage.getItem(FIX_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as DeviceFix;
        if (typeof parsed.lat !== 'number' || typeof parsed.lng !== 'number') return null;
        return parsed;
    } catch {
        return null;
    }
}

function writeFix(fix: DeviceFix) {
    try {
        window.localStorage.setItem(FIX_KEY, JSON.stringify(fix));
    } catch {
        // Storage can be off; the fix still works for this session.
    }
}

export function distanceKm(aLat: number, aLng: number, bLat: number, bLng: number): number {
    const R = 6371;
    const dLat = ((bLat - aLat) * Math.PI) / 180;
    const dLng = ((bLng - aLng) * Math.PI) / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((aLat * Math.PI) / 180) * Math.cos((bLat * Math.PI) / 180) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

export function nearestCity(lat: number, lng: number): { city: City; km: number } {
    let best = { city: CITIES[0], km: Number.POSITIVE_INFINITY };
    for (const city of CITIES) {
        const km = distanceKm(lat, lng, city.lat, city.lng);
        if (km < best.km) best = { city, km };
    }
    return best;
}

export function deviceTimeZone(fallback: string): string {
    try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || fallback;
    } catch {
        return fallback;
    }
}

/** The place the app should calculate for, from a device fix. */
export function placeFromFix(fix: DeviceFix, fallbackTz: string): Place {
    const near = nearestCity(fix.lat, fix.lng);
    return {
        id: 'device',
        name: near.km <= 25 ? `${near.city.name} (موقعك)` : 'موقعك الحالي',
        lat: fix.lat,
        lng: fix.lng,
        tz: deviceTimeZone(fallbackTz),
        source: 'device',
        accuracy: fix.accuracy,
        near: near.city.name,
    };
}

/** What the home banner and the settings card both need to know. */
export type LocProps = {
    status: LocationStatus;
    message: string;
    mode: 'auto' | 'city';
    note: string;
    showPrompt: boolean;
    onAsk: () => void;
    onDismiss: () => void;
    setMode: (mode: 'auto' | 'city') => void;
};

export type LocationApi = {
    status: LocationStatus;
    fix: DeviceFix | null;
    message: string;
    ask: () => void;
};

export function useDeviceLocation(): LocationApi {
    const [state, setState] = useState<{ status: LocationStatus; fix: DeviceFix | null; message: string }>(() => {
        const fix = readFix();
        return { status: fix ? 'device' : 'unknown', fix, message: '' };
    });
    const watchId = useRef<number | null>(null);

    // A live watch, so the times and the qibla follow the phone as it moves.
    const ask = useCallback(() => {
        if (typeof navigator === 'undefined' || !navigator.geolocation) {
            setState((prev) => ({ ...prev, status: 'unsupported', message: 'الجهاز مش بيسمح بتحديد الموقع.' }));
            return;
        }
        setState((prev) => (prev.fix ? prev : { ...prev, status: 'asking', message: '' }));
        if (watchId.current !== null) return;
        watchId.current = navigator.geolocation.watchPosition(
            (position) => {
                const fix: DeviceFix = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                    accuracy: Math.round(position.coords.accuracy ?? 0),
                    at: Date.now(),
                };
                writeFix(fix);
                setState({ status: 'device', fix, message: '' });
            },
            (error) => {
                const denied = error.code === 1;
                setState((prev) => ({
                    status: denied ? 'denied' : 'error',
                    fix: prev.fix,
                    message: denied
                        ? 'الموقع مقفول للتطبيق. تفتحه من إعدادات الموبايل، أو تسيبها على المدينة.'
                        : 'معرفناش نجيب موقعك دلوقتي. جرّب تاني أو اختار مدينتك.',
                }));
            },
            { enableHighAccuracy: true, timeout: 20000, maximumAge: 60000 },
        );
    }, []);

    // A saved fix means permission was granted before, so keep the watch live.
    useEffect(() => {
        if (!readFix()) return;
        ask();
        return () => {
            if (watchId.current !== null) {
                navigator.geolocation?.clearWatch(watchId.current);
                watchId.current = null;
            }
        };
    }, [ask]);

    return { status: state.status, fix: state.fix, message: state.message, ask };
}
