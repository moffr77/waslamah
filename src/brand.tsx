import { useEffect, useState } from 'react';

/* The mark: an eight-point Islamic frame around a dome, two minarets and a
   crescent. Drawn as SVG so it stays sharp at any size and ships in the bundle
   with no image files. */
export function BrandMark({ size = 44, tone = 'gold' }: { size?: number; tone?: 'gold' | 'ink' }) {
    const stroke = tone === 'gold' ? 'var(--gold)' : 'currentColor';
    return (
        <svg
            className="brand-mark"
            width={size}
            height={size}
            viewBox="0 0 64 64"
            role="img"
            aria-label="شعار واسلاماه"
        >
            <g fill="none" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round">
                {/* eight-point frame */}
                <path d="M32 3 41 8.5 52 8 51.5 19 57 28 51.5 37 52 48 41 47.5 32 53 23 47.5 12 48 12.5 37 7 28 12.5 19 12 8 23 8.5Z" opacity="0.55" />
                <circle cx="32" cy="28" r="16.5" opacity="0.35" />
            </g>
            <g fill={stroke}>
                {/* main dome */}
                <path d="M20 43V35h24v8Z" />
                <path d="M20 35c0-7.2 24-7.2 24 0Z" />
                {/* crescent finial */}
                <path d="M33.6 20.4a5 5 0 1 0 0 7 4.1 4.1 0 1 1 0-7Z" />
                {/* minarets */}
                <rect x="13.5" y="31" width="3.4" height="12" rx="0.6" />
                <path d="M15.2 31c0-2.4-1.7-3-1.7-5 0-1.5 1-2.6 1.7-3.8.7 1.2 1.7 2.3 1.7 3.8 0 2-1.7 2.6-1.7 5Z" />
                <rect x="47.1" y="31" width="3.4" height="12" rx="0.6" />
                <path d="M48.8 31c0-2.4-1.7-3-1.7-5 0-1.5 1-2.6 1.7-3.8.7 1.2 1.7 2.3 1.7 3.8 0 2-1.7 2.6-1.7 5Z" />
            </g>
            <path d="M17 46h30" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    );
}

/* The welcome screen: shows once per launch, fades itself out, and never traps
   the user (a tap closes it at once). */
export function Splash({ onDone }: { onDone: () => void }) {
    const [leaving, setLeaving] = useState(false);
    useEffect(() => {
        const fade = window.setTimeout(() => setLeaving(true), 1700);
        const close = window.setTimeout(onDone, 2150);
        return () => {
            window.clearTimeout(fade);
            window.clearTimeout(close);
        };
    }, [onDone]);
    return (
        <div
            className={`splash${leaving ? ' is-leaving' : ''}`}
            role="status"
            aria-label="واسلاماه"
            onClick={() => {
                setLeaving(true);
                window.setTimeout(onDone, 220);
            }}
        >
            <div className="splash-pattern" aria-hidden="true" />
            <div className="splash-inner">
                <BrandMark size={112} />
                <h1 className="splash-name">واسلاماه</h1>
                <p className="splash-line">دينك.. حياتك.. نجاتك.</p>
            </div>
        </div>
    );
}
