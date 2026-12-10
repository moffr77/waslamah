// The feature, tab and prayer glyphs are drawn by GoldIcon as inline SVG, so no
// image is fetched or decoded at runtime. The line SVGs below are the small
// interface marks.

import { GoldIcon } from './GoldIcon';

const TAB_ICON: Record<string, string> = {
    home: 'home',
    qibla: 'qibla',
    quran: 'quran',
    ask: 'ask',
    settings: 'settings',
    favorites: 'names',
    more: 'hadith',
};

const TILE_ICON: Record<string, string> = {
    adhkar: 'adhkar',
    tasbeeh: 'tasbeeh',
    quran: 'quran',
    qibla: 'qibla',
    calendar: 'calendar',
    fasting: 'fasting',
    names: 'names',
    duas: 'duas',
    ask: 'ask',
    hadith: 'hadith',
};

const LINE = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
};

export type TabName = 'home' | 'qibla' | 'quran' | 'ask' | 'settings' | 'favorites' | 'more';

export function TabIcon({ name, size = 24 }: { name: TabName; size?: number }) {
    if (TAB_ICON[name]) return <GoldIcon name={TAB_ICON[name]} size={size} />;
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
            {name === 'home' ? (
                <>
                    <path d="M4 20v-6.2c0-.6.3-1.2.8-1.6L12 6.4l7.2 5.8c.5.4.8 1 .8 1.6V20" {...LINE} />
                    <path d="M9.4 20v-3.4a2.6 2.6 0 0 1 5.2 0V20" {...LINE} />
                    <path d="M12 3.2v2" {...LINE} />
                </>
            ) : null}
            {name === 'qibla' ? (
                <>
                    <circle cx="12" cy="12" r="8.6" {...LINE} />
                    <path d="M15.6 8.4 13.6 13.6 8.4 15.6l2-5.2Z" {...LINE} />
                </>
            ) : null}
            {name === 'quran' ? (
                <>
                    <path d="M12 6.6c-1.7-1.2-3.9-1.6-6.3-1.4v12.1c2.4-.2 4.6.2 6.3 1.4 1.7-1.2 3.9-1.6 6.3-1.4V5.2c-2.4-.2-4.6.2-6.3 1.4Z" {...LINE} />
                    <path d="M12 6.6v12.1" {...LINE} />
                </>
            ) : null}
            {name === 'ask' ? (
                <>
                    <path d="M20 12.4c0 3.6-3.6 6.4-8 6.4-.9 0-1.8-.1-2.6-.4L5 20.4l1.2-3.2C4.8 16 4 14.3 4 12.4 4 8.8 7.6 6 12 6s8 2.8 8 6.4Z" {...LINE} />
                    <path d="M12 9.6l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7Z" fill="currentColor" />
                </>
            ) : null}
            {name === 'settings' ? (
                <>
                    <circle cx="12" cy="12" r="3.1" {...LINE} />
                    <path
                        d="M12 3.4v1.8M12 18.8v1.8M4.9 7.6l1.6.9M17.5 15.5l1.6.9M4.9 16.4l1.6-.9M17.5 8.5l1.6-.9"
                        {...LINE}
                    />
                </>
            ) : null}
        </svg>
    );
}

export function BellIcon({ on, size = 18 }: { on: boolean; size?: number }) {
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
            <path
                d="M12 3.6a4.7 4.7 0 0 0-4.7 4.7v3.2L5.8 14.8h12.4l-1.5-3.3V8.3A4.7 4.7 0 0 0 12 3.6Z"
                fill={on ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
            />
            <path d="M9.9 17.6a2.1 2.1 0 0 0 4.2 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    );
}

export function Chevron({ dir = 'start', size = 18 }: { dir?: 'start' | 'end'; size?: number }) {
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
            <path d={dir === 'start' ? 'M14.5 5.5 8 12l6.5 6.5' : 'M9.5 5.5 16 12l-6.5 6.5'} {...LINE} />
        </svg>
    );
}

export function CloseIcon({ size = 20 }: { size?: number }) {
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
            <path d="M6.4 6.4 17.6 17.6M17.6 6.4 6.4 17.6" {...LINE} />
        </svg>
    );
}

export function PlayIcon({ playing, size = 18 }: { playing: boolean; size?: number }) {
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
            {playing ? (
                <g fill="currentColor">
                    <rect x="7" y="5" width="3.6" height="14" rx="1.2" />
                    <rect x="13.4" y="5" width="3.6" height="14" rx="1.2" />
                </g>
            ) : (
                <path d="M8 5.2 19 12 8 18.8Z" fill="currentColor" />
            )}
        </svg>
    );
}

export function PinIcon({ size = 14 }: { size?: number }) {
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
            <path d="M12 21c4-4.4 6-7.6 6-10.2A6 6 0 0 0 6 10.8C6 13.4 8 16.6 12 21Z" {...LINE} />
            <circle cx="12" cy="10.6" r="2.2" {...LINE} />
        </svg>
    );
}

/* Prayer glyphs: a small coloured mark beside each prayer name. */
const PRAYER_TINT: Record<string, string> = {
    fajr: '#7fc4e8',
    sunrise: '#f0b64a',
    dhuhr: '#f2c94c',
    asr: '#f2994a',
    maghrib: '#ec7a5b',
    isha: '#7b8ee0',
};

export function PrayerGlyph({ kind, size = 18 }: { kind: string; size?: number }) {
    if (['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'].includes(kind)) {
        return <GoldIcon name={kind} size={size + 4} />;
    }
    const tint = PRAYER_TINT[kind] ?? '#12a06e';
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
            {kind === 'fajr' ? (
                <>
                    <path d="M12 5.6v2M6.2 8.2l1.3 1.3M17.8 8.2l-1.3 1.3" stroke={tint} strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M7.2 17.4a4.8 4.8 0 0 1 9.6 0Z" fill={tint} />
                    <path d="M3.6 17.6h16.8" stroke={tint} strokeWidth="1.8" strokeLinecap="round" />
                </>
            ) : null}
            {kind === 'sunrise' || kind === 'maghrib' ? (
                <>
                    <circle cx="12" cy="13" r="3.6" fill={tint} />
                    <path d="M12 4.6v2.2M5.6 7.4l1.6 1.6M18.4 7.4l-1.6 1.6" stroke={tint} strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M3.6 18h16.8" stroke={tint} strokeWidth="1.8" strokeLinecap="round" />
                    <path
                        d={kind === 'sunrise' ? 'M8.8 15.6 12 12.4l3.2 3.2' : 'M8.8 12.4 12 15.6l3.2-3.2'}
                        stroke={tint}
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                    />
                </>
            ) : null}
            {kind === 'dhuhr' ? (
                <>
                    <circle cx="12" cy="12" r="4.2" fill={tint} />
                    <path
                        d="M12 3.4v1.8M12 18.8v1.8M4.6 12H2.8M21.2 12h-1.8M6.6 6.6 5.3 5.3M18.7 18.7l-1.3-1.3M6.6 17.4l-1.3 1.3M18.7 5.3l-1.3 1.3"
                        stroke={tint}
                        strokeWidth="1.7"
                        strokeLinecap="round"
                    />
                </>
            ) : null}
            {kind === 'asr' ? (
                <>
                    <circle cx="13.4" cy="12.6" r="3.8" fill={tint} />
                    <path
                        d="M13.4 4.4v1.6M6.4 8.2l1.2 1.2M20.4 8.2l-1.2 1.2M3.4 17.4h6M12 17.4h8.6"
                        stroke={tint}
                        strokeWidth="1.7"
                        strokeLinecap="round"
                    />
                </>
            ) : null}
            {kind === 'isha' ? (
                <>
                    <path d="M15.6 4.6a7.6 7.6 0 1 0 4 10.8 6.1 6.1 0 0 1-4-10.8Z" fill={tint} />
                    <circle cx="18.6" cy="6.2" r="1.2" fill={tint} opacity="0.8" />
                </>
            ) : null}
        </svg>
    );
}

/* Tile glyphs: white marks on a coloured gradient tile. */
export type TileName = 'adhkar' | 'tasbeeh' | 'quran' | 'qibla' | 'calendar' | 'fasting' | 'names' | 'duas' | 'ask' | 'hadith';

export function TileGlyph({ name, size = 24 }: { name: TileName; size?: number }) {
    if (TILE_ICON[name]) return <GoldIcon name={TILE_ICON[name]} size={size} />;
    const stroke = { fill: 'none', stroke: '#fff', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
            {name === 'adhkar' ? (
                <>
                    <path d="M12 6.8c-1.7-1.2-3.9-1.6-6.3-1.4v11.8c2.4-.2 4.6.2 6.3 1.4 1.7-1.2 3.9-1.6 6.3-1.4V5.4c-2.4-.2-4.6.2-6.3 1.4Z" {...stroke} />
                    <path d="M12 6.8v11.8" {...stroke} />
                </>
            ) : null}
            {name === 'tasbeeh' ? (
                <>
                    <circle cx="12" cy="12" r="7.4" {...stroke} />
                    <circle cx="12" cy="3.6" r="1.9" fill="#fff" />
                    <circle cx="19.2" cy="12" r="1.4" fill="#fff" opacity="0.9" />
                    <circle cx="12" cy="20.4" r="1.4" fill="#fff" opacity="0.9" />
                    <circle cx="4.8" cy="12" r="1.4" fill="#fff" opacity="0.9" />
                </>
            ) : null}
            {name === 'quran' ? (
                <>
                    <rect x="4.4" y="4.6" width="15.2" height="14.8" rx="2.4" {...stroke} />
                    <path d="M12 4.6v14.8" {...stroke} />
                    <path d="M7.4 8.6h2.2M14.4 8.6h2.2M7.4 12h2.2M14.4 12h2.2" {...stroke} />
                </>
            ) : null}
            {name === 'qibla' ? (
                <>
                    <circle cx="12" cy="12" r="8" {...stroke} />
                    <path d="M15.8 8.2 13.6 13.6 8.2 15.8l2.2-5.4Z" fill="#fff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
                </>
            ) : null}
            {name === 'calendar' ? (
                <>
                    <rect x="4" y="5.6" width="16" height="14.4" rx="3" {...stroke} />
                    <path d="M4 10h16M8.6 3.8v3.2M15.4 3.8v3.2" {...stroke} />
                    <circle cx="12" cy="14.8" r="1.5" fill="#fff" />
                </>
            ) : null}
            {name === 'fasting' ? (
                <>
                    <path d="M15.8 4.4a8 8 0 1 0 4.2 11.2A6.4 6.4 0 0 1 15.8 4.4Z" {...stroke} />
                    <path d="M17.6 5.2l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9Z" fill="#fff" />
                </>
            ) : null}
            {name === 'names' ? (
                <>
                    <path
                        d="M12 3.4 14 9l5.6.4-4.3 3.6 1.4 5.4L12 15.6 7.3 18.4l1.4-5.4L4.4 9.4 10 9Z"
                        fill="#fff"
                        opacity="0.95"
                    />
                </>
            ) : null}
            {name === 'ask' ? (
                <>
                    <path d="M19.6 11.6c0 3.4-3.4 6-7.6 6-.9 0-1.7-.1-2.5-.4L5.6 19.2l1.1-3c-.9-1.1-1.4-2.5-1.4-3.9 0-3.4 3.4-6 7.6-6s6.7 2.6 6.7 5.3Z" {...stroke} />
                    <path d="M12 8.8l.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8Z" fill="#fff" />
                </>
            ) : null}
            {name === 'hadith' ? (
                <>
                    <path d="M5 5.4h9.2a2 2 0 0 1 2 2v11.2H7a2 2 0 0 1-2-2Z" {...stroke} />
                    <path d="M16.2 8.4h2.6a1.6 1.6 0 0 1 1.6 1.6v8.6h-4.2" {...stroke} />
                    <path d="M8 9.2h5M8 12.2h5M8 15.2h3.2" {...stroke} />
                </>
            ) : null}
            {name === 'duas' ? (
                <>
                    <path d="M7.6 12.4V6.6a1.7 1.7 0 0 1 3.4 0v5" {...stroke} />
                    <path d="M11 11.2V5.4a1.7 1.7 0 0 1 3.4 0v6.4" {...stroke} />
                    <path d="M14.4 12V7.8a1.7 1.7 0 0 1 3.4 0v6.6c0 3.4-2.4 5.8-5.6 5.8s-5.4-2.2-5.4-5.4v-1.6" {...stroke} />
                </>
            ) : null}
        </svg>
    );
}
