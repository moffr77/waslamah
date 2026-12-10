// The app's icon set, drawn as inline SVG so nothing is fetched or decoded from
// a data URI. Two gold tones give the icons depth without external images.

const LINE = {
    fill: 'none',
    stroke: 'url(#gi-gold)',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
};

function Shape({ name }: { name: string }) {
    switch (name) {
        case 'home':
            return (
                <>
                    <path d="M4 20.2v-6.5c0-.7.3-1.4.9-1.9L12 5.2l7.1 6.6c.6.5.9 1.2.9 1.9v6.5Z" fill="url(#gi-soft)" stroke="url(#gi-gold)" strokeWidth="1.4" strokeLinejoin="round" />
                    <path d="M9.6 20.2v-3.6a2.4 2.4 0 0 1 4.8 0v3.6" {...LINE} />
                    <path d="M12 2.6v1.8" {...LINE} />
                </>
            );
        case 'quran':
            return (
                <>
                    <path d="M12 6.8C10.2 5.5 8 5.1 5.6 5.3v12.2c2.4-.2 4.6.2 6.4 1.5 1.8-1.3 4-1.7 6.4-1.5V5.3c-2.4-.2-4.6.2-6.4 1.5Z" fill="url(#gi-soft)" stroke="url(#gi-gold)" strokeWidth="1.4" strokeLinejoin="round" />
                    <path d="M12 6.8v12.2" {...LINE} />
                    <path d="M8 9.4c1 .1 1.9.4 2.6.8M8 12.4c1 .1 1.9.4 2.6.8M16 9.4c-1 .1-1.9.4-2.6.8M16 12.4c-1 .1-1.9.4-2.6.8" {...LINE} strokeWidth="1.1" />
                </>
            );
        case 'adhkar':
        case 'tasbeeh':
            return (
                <>
                    <circle cx="12" cy="12" r="8" {...LINE} />
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                        <circle
                            key={angle}
                            cx={12 + 8 * Math.sin((angle * Math.PI) / 180)}
                            cy={12 - 8 * Math.cos((angle * Math.PI) / 180)}
                            r="1.9"
                            fill="url(#gi-gold)"
                        />
                    ))}
                    {name === 'adhkar' ? (
                        <path d="M12 8.6c1.6 1.4 2.4 2.5 2.4 3.6a2.4 2.4 0 0 1-4.8 0c0-1.1.8-2.2 2.4-3.6Z" fill="url(#gi-gold)" />
                    ) : (
                        <path d="M12 5.2v4.2" {...LINE} />
                    )}
                </>
            );
        case 'qibla':
            return (
                <>
                    <circle cx="12" cy="12" r="8.4" fill="url(#gi-soft)" stroke="url(#gi-gold)" strokeWidth="1.4" />
                    <path d="M12 4.6v1.6M12 17.8v1.6M4.6 12h1.6M17.8 12h1.6" {...LINE} strokeWidth="1.2" />
                    <path d="M15.9 8.1 13.7 13.7 8.1 15.9l2.2-5.6Z" fill="url(#gi-gold)" stroke="url(#gi-gold)" strokeWidth="0.8" strokeLinejoin="round" />
                    <circle cx="12" cy="12" r="1" fill="#1a1208" />
                </>
            );
        case 'prayers':
            return (
                <>
                    <path d="M5 20.4v-6.2c0-3.9 3.1-7 7-7s7 3.1 7 7v6.2Z" fill="url(#gi-soft)" stroke="url(#gi-gold)" strokeWidth="1.4" strokeLinejoin="round" />
                    <path d="M12 7.2c-1.5-1.4-2.3-2.6-2.3-3.6a2.3 2.3 0 0 1 4.6 0c0 1-.8 2.2-2.3 3.6Z" fill="url(#gi-gold)" />
                    <path d="M10.6 20.4v-3.1a1.4 1.4 0 0 1 2.8 0v3.1" {...LINE} />
                    <path d="M3 20.4h18" {...LINE} />
                </>
            );
        case 'calendar':
            return (
                <>
                    <rect x="3.6" y="5.4" width="16.8" height="14.4" rx="2.6" fill="url(#gi-soft)" stroke="url(#gi-gold)" strokeWidth="1.4" />
                    <path d="M3.6 9.6h16.8M8.2 3.4v3.4M15.8 3.4v3.4" {...LINE} />
                    <circle cx="12" cy="14.6" r="1.7" fill="url(#gi-gold)" />
                </>
            );
        case 'fasting':
            return (
                <>
                    <path d="M16.2 4.4a8.4 8.4 0 1 0 3.4 11.2A7 7 0 0 1 16.2 4.4Z" fill="url(#gi-soft)" stroke="url(#gi-gold)" strokeWidth="1.4" strokeLinejoin="round" />
                    <path d="M18.6 5.2l.5 1.5 1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5Z" fill="url(#gi-gold)" />
                </>
            );
        case 'names':
            return (
                <>
                    <path d="M12 3.4l2.3 4.7 5.2.7-3.8 3.6.9 5.1L12 15.1 7.4 17.5l.9-5.1L4.5 8.8l5.2-.7Z" fill="url(#gi-soft)" stroke="url(#gi-gold)" strokeWidth="1.4" strokeLinejoin="round" />
                </>
            );
        case 'duas':
            return (
                <>
                    <path d="M7.2 12.6c0-3 1.4-5.6 2.6-5.6s1.6 1.6 1.6 3.4v3.4" {...LINE} />
                    <path d="M16.8 12.6c0-3-1.4-5.6-2.6-5.6s-1.6 1.6-1.6 3.4" {...LINE} />
                    <path d="M5.4 12.4c.9 4.2 3.4 6.6 6.6 6.6s5.7-2.4 6.6-6.6" {...LINE} />
                </>
            );
        case 'ask':
            return (
                <>
                    <path d="M20.2 11.8c0 3.8-3.7 6.8-8.2 6.8-1 0-1.9-.1-2.8-.4L5 20.6l1.3-3.4C4.9 15.9 3.8 14 3.8 11.8c0-3.8 3.7-6.8 8.2-6.8s8.2 3 8.2 6.8Z" fill="url(#gi-soft)" stroke="url(#gi-gold)" strokeWidth="1.4" strokeLinejoin="round" />
                    <path d="M12 7.6l1.1 2.4 2.4 1.1-2.4 1.1L12 14.6l-1.1-2.4L8.5 11.1l2.4-1.1Z" fill="url(#gi-gold)" />
                </>
            );
        case 'hadith':
        case 'articles':
            return (
                <>
                    <path d="M6.4 4.4h8.2l3.4 3.4v11.8H6.4Z" fill="url(#gi-soft)" stroke="url(#gi-gold)" strokeWidth="1.4" strokeLinejoin="round" />
                    <path d="M14.4 4.6v3.4h3.4" {...LINE} />
                    <path d="M9 11h6M9 13.6h6M9 16.2h3.8" {...LINE} strokeWidth="1.2" />
                </>
            );
        case 'stories':
            return (
                <>
                    <path d="M4.6 6.2c2.6-.6 5 .1 7.4 1.8 2.4-1.7 4.8-2.4 7.4-1.8v11.2c-2.6-.6-5 .1-7.4 1.8-2.4-1.7-4.8-2.4-7.4-1.8Z" fill="url(#gi-soft)" stroke="url(#gi-gold)" strokeWidth="1.4" strokeLinejoin="round" />
                    <path d="M12 8v11.2" {...LINE} />
                </>
            );
        case 'reminder':
            return (
                <>
                    <path d="M12 4a5.2 5.2 0 0 0-5.2 5.2v3.4L5.2 16h13.6l-1.6-3.4V9.2A5.2 5.2 0 0 0 12 4Z" fill="url(#gi-soft)" stroke="url(#gi-gold)" strokeWidth="1.4" strokeLinejoin="round" />
                    <path d="M9.8 18.4a2.2 2.2 0 0 0 4.4 0" {...LINE} />
                </>
            );
        case 'settings':
            return (
                <>
                    <circle cx="12" cy="12" r="3.4" fill="url(#gi-soft)" stroke="url(#gi-gold)" strokeWidth="1.4" />
                    <path d="M12 3.2v2.4M12 18.4v2.4M4.8 7.8l2.1 1.2M17.1 15l2.1 1.2M4.8 16.2l2.1-1.2M17.1 9l2.1-1.2" {...LINE} strokeWidth="1.3" />
                </>
            );
        case 'favorites':
            return (
                <path d="M12 19.6c-4.6-3-7-5.7-7-8.6a3.9 3.9 0 0 1 7-2.3 3.9 3.9 0 0 1 7 2.3c0 2.9-2.4 5.6-7 8.6Z" fill="url(#gi-soft)" stroke="url(#gi-gold)" strokeWidth="1.4" strokeLinejoin="round" />
            );
        case 'more':
            return (
                <>
                    {[5.4, 12, 18.6].map((cy) =>
                        [5.4, 12, 18.6].map((cx) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.7" fill="url(#gi-gold)" />),
                    )}
                </>
            );
        case 'share':
            return (
                <>
                    <circle cx="17.4" cy="6" r="2.6" fill="url(#gi-soft)" stroke="url(#gi-gold)" strokeWidth="1.3" />
                    <circle cx="6.4" cy="12" r="2.6" fill="url(#gi-soft)" stroke="url(#gi-gold)" strokeWidth="1.3" />
                    <circle cx="17.4" cy="18" r="2.6" fill="url(#gi-soft)" stroke="url(#gi-gold)" strokeWidth="1.3" />
                    <path d="M8.7 10.7 15 7.3M8.7 13.3 15 16.7" {...LINE} strokeWidth="1.3" />
                </>
            );
        case 'about':
            return (
                <>
                    <circle cx="12" cy="12" r="8.4" fill="url(#gi-soft)" stroke="url(#gi-gold)" strokeWidth="1.4" />
                    <path d="M12 10.8v5.6" {...LINE} />
                    <circle cx="12" cy="7.9" r="1.05" fill="url(#gi-gold)" />
                </>
            );
        case 'fajr':
            return (
                <>
                    <path d="M4 17.6h16" {...LINE} />
                    <path d="M8 17.6a4 4 0 0 1 8 0Z" fill="url(#gi-gold)" />
                    <path d="M12 6.4v2.2M6.6 8.6l1.5 1.5M17.4 8.6l-1.5 1.5" {...LINE} strokeWidth="1.2" />
                </>
            );
        case 'sunrise':
            return (
                <>
                    <path d="M4 18.4h16" {...LINE} />
                    <path d="M8.4 18.4a3.6 3.6 0 0 1 7.2 0Z" fill="url(#gi-gold)" />
                    <path d="M12 7.2v3.4M12 7.2l-2 2M12 7.2l2 2" {...LINE} strokeWidth="1.2" />
                </>
            );
        case 'dhuhr':
            return (
                <>
                    <circle cx="12" cy="12" r="4" fill="url(#gi-gold)" />
                    <path d="M12 3.6v2M12 18.4v2M3.6 12h2M18.4 12h2M6.4 6.4l1.4 1.4M16.2 16.2l1.4 1.4M6.4 17.6l1.4-1.4M16.2 7.8l1.4-1.4" {...LINE} strokeWidth="1.2" />
                </>
            );
        case 'asr':
        case 'maghrib':
            return (
                <>
                    <path d="M4 18.4h16" {...LINE} />
                    <path d="M8.4 18.4a3.6 3.6 0 0 1 7.2 0Z" fill="url(#gi-gold)" />
                    <path d="M12 8.2v3M12 8.2l-2 2M12 8.2l2 2" {...LINE} strokeWidth="1.2" />
                    {name === 'maghrib' ? <path d="M6 14.6h12" {...LINE} strokeWidth="1.2" /> : null}
                </>
            );
        case 'isha':
            return (
                <>
                    <path d="M15.6 4.6a7.6 7.6 0 1 0 3.1 10.2A6.4 6.4 0 0 1 15.6 4.6Z" fill="url(#gi-gold)" />
                    <path d="M18 5.6l.4 1.2 1.2.4-1.2.4-.4 1.2-.4-1.2-1.2-.4 1.2-.4Z" fill="url(#gi-gold)" opacity="0.8" />
                </>
            );
        default:
            return <circle cx="12" cy="12" r="8" {...LINE} />;
    }
}

export function GoldIcon({ name, size = 28, className }: { name: string; size?: number; className?: string }) {
    return (
        <svg
            className={className ? `gold-icon ${className}` : 'gold-icon'}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
        >
            <defs>
                <linearGradient id="gi-gold" x1="0" y1="0" x2="0.3" y2="1">
                    <stop offset="0" stopColor="#f6e2ab" />
                    <stop offset="0.55" stopColor="#d7b061" />
                    <stop offset="1" stopColor="#a9803a" />
                </linearGradient>
                <linearGradient id="gi-soft" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="rgba(216,178,90,0.22)" />
                    <stop offset="1" stopColor="rgba(216,178,90,0.05)" />
                </linearGradient>
            </defs>
            <g>
                <Shape name={name} />
            </g>
        </svg>
    );
}

