// Everything the app keeps lives on the phone, under one prefix. A backup is that
// whole set as one small JSON file: the prayer log, favourites, settings, the
// khatma, fasting and adhkar counters. Nothing is uploaded anywhere.
import { arDigits } from './prayer';

const PREFIX = 'deen.';
const APP = 'waslamah-backup';
const FORMAT = 1;

export type Backup = { app: string; format: number; exportedAt: string; keys: Record<string, string> };

function store(): Storage | null {
    try {
        return window.localStorage;
    } catch {
        return null;
    }
}

export function backupKeys(): string[] {
    const storage = store();
    if (!storage) return [];
    const keys: string[] = [];
    for (let index = 0; index < storage.length; index += 1) {
        const key = storage.key(index);
        if (key && key.startsWith(PREFIX)) keys.push(key);
    }
    return keys.sort();
}

export function collectBackup(): Backup {
    const storage = store();
    const keys: Record<string, string> = {};
    for (const key of backupKeys()) {
        const value = storage?.getItem(key);
        if (value !== null && value !== undefined) keys[key] = value;
    }
    return { app: APP, format: FORMAT, exportedAt: new Date().toISOString(), keys };
}

export function backupFileName(at = new Date()): string {
    const pad = (value: number) => String(value).padStart(2, '0');
    return `waslamah-backup-${at.getFullYear()}-${pad(at.getMonth() + 1)}-${pad(at.getDate())}.json`;
}

/** Save the backup as a file: the phone's share sheet when it has one, else a download. */
export async function saveBackup(): Promise<'shared' | 'downloaded' | 'failed'> {
    try {
        const text = JSON.stringify(collectBackup(), null, 2);
        const file = new File([text], backupFileName(), { type: 'application/json' });
        const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean };
        if (nav.share && nav.canShare?.({ files: [file] })) {
            await nav.share({ files: [file], title: 'نسخة واسلاماه' });
            return 'shared';
        }
        const url = URL.createObjectURL(file);
        const link = document.createElement('a');
        link.href = url;
        link.download = backupFileName();
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 4000);
        return 'downloaded';
    } catch {
        return 'failed';
    }
}

export type RestoreResult = { ok: boolean; restored: number; skipped: number; message: string };

/** Read a backup file back into the app. Unknown keys are counted, never written. */
export function restoreBackup(text: string): RestoreResult {
    let parsed: unknown;
    try {
        parsed = JSON.parse(text);
    } catch {
        return { ok: false, restored: 0, skipped: 0, message: 'الملف مش نسخة احتياطية صالحة (مش JSON).' };
    }
    const backup = parsed as Partial<Backup>;
    if (!backup || backup.app !== APP || typeof backup.keys !== 'object' || backup.keys === null) {
        return { ok: false, restored: 0, skipped: 0, message: 'الملف مش نسخة من واسلاماه.' };
    }
    const storage = store();
    if (!storage) return { ok: false, restored: 0, skipped: 0, message: 'التخزين مش متاح على الجهاز ده.' };
    let restored = 0;
    let skipped = 0;
    for (const [key, value] of Object.entries(backup.keys)) {
        if (!key.startsWith(PREFIX) || typeof value !== 'string') {
            skipped += 1;
            continue;
        }
        try {
            storage.setItem(key, value);
            restored += 1;
        } catch {
            skipped += 1;
        }
    }
    return {
        ok: restored > 0,
        restored,
        skipped,
        message:
            restored > 0
                ? `تم استرجاع ${restored === 1 ? 'عنصر واحد' : `${arDigits(restored)} عناصر`}. اقفل التطبيق وافتحه تاني.`
                : 'مفيش أي عنصر اتسترجع.',
    };
}

/** Delete every key the app owns. Returns how many were removed. */
export function clearEverything(): number {
    const storage = store();
    if (!storage) return 0;
    const keys = backupKeys();
    for (const key of keys) storage.removeItem(key);
    return keys.length;
}
