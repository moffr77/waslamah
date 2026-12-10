import { useCallback, useEffect, useState } from 'react';
import { useLocalState } from '@instinct/files';

// Device storage that works in both places this app runs: inside the Files
// viewer (which provides its own storage) and in a standalone build where
// localStorage is the only option.

function readLocal(key: string): string | null {
    try {
        return window.localStorage.getItem(key);
    } catch {
        return null;
    }
}

function writeLocal(key: string, value: string) {
    try {
        window.localStorage.setItem(key, value);
    } catch {
        // The viewer sandbox blocks direct storage; the viewer path handles it.
    }
}

export function useStored<T>(
    key: string,
    initial: T,
): [T, (next: T) => void, { ready: boolean; message: string }] {
    const [kitValue, setKitValue, saved] = useLocalState<T>(key, initial);
    const [localValue, setLocalValue] = useState<T | null>(() => {
        const raw = readLocal(key);
        if (raw === null) return null;
        try {
            return JSON.parse(raw) as T;
        } catch {
            return null;
        }
    });
    const stored = localValue !== null;
    // The viewer's own storage reports not-ready for a moment on open. Only tell
    // the reader about it if it stays that way, so a normal open never flashes it.
    const [waited, setWaited] = useState(false);
    useEffect(() => {
        const timer = setTimeout(() => setWaited(true), 1500);
        return () => clearTimeout(timer);
    }, []);
    const value = stored ? (localValue as T) : kitValue;
    const set = useCallback(
        (next: T) => {
            setLocalValue(next);
            writeLocal(key, JSON.stringify(next));
            setKitValue(next);
        },
        [key, setKitValue],
    );
    const ready = saved.ready || stored;
    return [value, set, { ready, message: ready || !waited ? '' : saved.message ?? '' }];
}
