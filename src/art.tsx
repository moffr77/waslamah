import { arDigits } from './prayer';

// Background art, drawn as SVG so the bundle carries no image files.

/* Tiled Islamic star lattice behind the whole app. */
export function PatternBackdrop() {
    return (
        <svg className="backdrop" aria-hidden="true">
            <defs>
                <pattern id="deen-lattice" width="96" height="96" patternUnits="userSpaceOnUse">
                    <g fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="0.8" shapeRendering="geometricPrecision">
                        <path d="M48 8 60 20 76 20 76 36 88 48 76 60 76 76 60 76 48 88 36 76 20 76 20 60 8 48 20 36 20 20 36 20Z" />
                        <circle cx="48" cy="48" r="13" />
                    </g>
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#deen-lattice)" />
        </svg>
    );
}

export function MosqueSkyline() {
    return (
        <svg className="skyline" viewBox="0 0 360 104" preserveAspectRatio="none" aria-hidden="true">
            <g fill="currentColor">
                {/* left minaret */}
                <rect x="30" y="46" width="9" height="58" />
                <rect x="26" y="42" width="17" height="5" rx="2" />
                <path d="M34.5 42c0-6-4-8-4-13 0-4 3-7 4-10 1 3 4 6 4 10 0 5-4 7-4 13Z" />
                {/* left small dome */}
                <path d="M52 104V76h44v28Z" />
                <path d="M52 76c0-13 44-13 44 0Z" />
                {/* right small dome */}
                <path d="M264 104V76h44v28Z" />
                <path d="M264 76c0-13 44-13 44 0Z" />
                {/* right minaret */}
                <rect x="321" y="46" width="9" height="58" />
                <rect x="317" y="42" width="17" height="5" rx="2" />
                <path d="M325.5 42c0-6-4-8-4-13 0-4 3-7 4-10 1 3 4 6 4 10 0 5-4 7-4 13Z" />
                {/* main mosque */}
                <path d="M112 104V70h136v34Z" />
                <path d="M112 70c0-30 136-30 136 0Z" />
                <rect x="150" y="34" width="60" height="10" rx="3" />
                <path d="M180 34c0-7-5-9-5-15 0-5 4-8 5-12 1 4 5 7 5 12 0 6-5 8-5 15Z" />
                {/* side minarets of the main mosque */}
                <rect x="100" y="52" width="8" height="52" />
                <rect x="96" y="48" width="16" height="5" rx="2" />
                <path d="M104 48c0-6-4-8-4-12 0-4 3-7 4-10 1 3 4 6 4 10 0 4-4 6-4 12Z" />
                <rect x="252" y="52" width="8" height="52" />
                <rect x="248" y="48" width="16" height="5" rx="2" />
                <path d="M256 48c0-6-4-8-4-12 0-4 3-7 4-10 1 3 4 6 4 10 0 4-4 6-4 12Z" />
                {/* arches */}
                <path d="M126 104V92a8 8 0 0 1 16 0v12Zm24 0V92a8 8 0 0 1 16 0v12Zm48 0V92a8 8 0 0 1 16 0v12Zm24 0V92a8 8 0 0 1 16 0v12Z" />
            </g>
        </svg>
    );
}

/* Full-bleed mosque scene for the adhan screen. */
export function MosqueScene() {
    return (
        <svg className="scene" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
                <linearGradient id="scene-sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#100b06" />
                    <stop offset="42%" stopColor="#211708" />
                    <stop offset="72%" stopColor="#362714" />
                    <stop offset="100%" stopColor="#49371a" />
                </linearGradient>
                <radialGradient id="scene-glow" cx="0.5" cy="0.62" r="0.5">
                    <stop offset="0%" stopColor="#ffd98a" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#ffd98a" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="scene-scrim" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#100b06" stopOpacity="0.6" />
                    <stop offset="38%" stopColor="#100b06" stopOpacity="0.18" />
                    <stop offset="72%" stopColor="#100b06" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#100b06" stopOpacity="0.86" />
                </linearGradient>
            </defs>

            <rect width="390" height="844" fill="url(#scene-sky)" />
            <rect width="390" height="844" fill="url(#scene-glow)" />

            <g fill="#eaf7ee" opacity="0.6">
                <circle cx="58" cy="96" r="1.8" />
                <circle cx="128" cy="62" r="1.3" />
                <circle cx="248" cy="88" r="1.4" />
                <circle cx="322" cy="52" r="1.6" />
                <circle cx="92" cy="170" r="1.2" />
                <circle cx="348" cy="212" r="1.2" />
                <circle cx="196" cy="140" r="1" />
            </g>
            <path d="M302 120a30 30 0 1 0 16 39 24 24 0 0 1-16-39Z" fill="#f7efd8" opacity="0.9" />

            <g fill="#130e07">
                <rect x="0" y="742" width="390" height="102" />
                <path d="M58 746C58 430 332 430 332 746Z" />
                <rect x="108" y="686" width="174" height="60" rx="12" />
                <rect x="30" y="392" width="26" height="452" />
                <rect x="22" y="380" width="42" height="14" rx="6" />
                <rect x="334" y="392" width="26" height="452" />
                <rect x="326" y="380" width="42" height="14" rx="6" />
                <path d="M43 380c0-14-9-17-9-27 0-9 7-15 9-20 2 5 9 11 9 20 0 10-9 13-9 27Z" />
                <path d="M347 380c0-14-9-17-9-27 0-9 7-15 9-20 2 5 9 11 9 20 0 10-9 13-9 27Z" />
            </g>

            <g fill="#f3c96d" opacity="0.55">
                <path d="M146 812a14 14 0 0 1 28 0v32h-28Z" />
                <path d="M181 812a14 14 0 0 1 28 0v32h-28Z" />
                <path d="M216 812a14 14 0 0 1 28 0v32h-28Z" />
                <circle cx="43" cy="520" r="3.4" />
                <circle cx="347" cy="520" r="3.4" />
            </g>

            <path
                d="M195 486c-11-6-16-15-13-25 6 5 12 6 17 2-2-8 0-16 7-22 5 7 8 15 4 22 6 4 13 4 19-1 1 11-6 18-16 21Z"
                fill="#f6d27a"
            />
            <rect x="193" y="486" width="4" height="26" rx="2" fill="#f6d27a" opacity="0.8" />

            <rect width="390" height="844" fill="url(#scene-scrim)" />
        </svg>
    );
}

/* Map strip: your city, the Kaaba, the line between them and the distance. */
export function MapStrip({ cityName, km, bearing }: { cityName: string; km: number; bearing: number }) {
    return (
        <svg className="mapstrip" viewBox="0 0 330 118" aria-hidden="true">
            <defs>
                <linearGradient id="map-sea" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="var(--map-sea-1)" />
                    <stop offset="100%" stopColor="var(--map-sea-2)" />
                </linearGradient>
                <linearGradient id="map-land" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="var(--map-land-1)" />
                    <stop offset="100%" stopColor="var(--map-land-2)" />
                </linearGradient>
            </defs>
            <rect width="330" height="118" rx="18" fill="url(#map-land)" />
            {/* the sea between the two shores */}
            <path d="M150 0c6 24 22 42 34 60 14 20 22 38 26 58h-46c-6-22-18-40-30-56-10-14-16-30-18-62Z" fill="url(#map-sea)" />
            <path d="M0 0h58c2 22 8 40 18 54 10 16 20 34 24 64H0Z" fill="url(#map-sea)" opacity="0.55" />
            {/* dotted grid */}
            <g fill="var(--map-grid)" opacity="0.5">
                {Array.from({ length: 11 }, (_, row) =>
                    Array.from({ length: 22 }, (_, col) => (
                        <circle key={`${row}-${col}`} cx={10 + col * 15} cy={12 + row * 10} r="0.9" />
                    )),
                )}
            </g>
            {/* route */}
            <path
                d="M268 84C214 78 150 44 74 44"
                fill="none"
                stroke="var(--green)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray="6 5"
                opacity="0.9"
            />
            {/* kaaba */}
            <g transform="translate(58 26)">
                <rect x="0" y="0" width="30" height="32" rx="5" fill="#1b1b1b" />
                <rect x="0" y="9" width="30" height="6" fill="#e0b24a" />
                <rect x="0" y="9" width="30" height="6" fill="none" stroke="#c99a2e" strokeWidth="0.8" />
                <rect x="9" y="20" width="12" height="12" rx="1.5" fill="#2b2b2b" />
            </g>
            {/* city pin */}
            <g transform="translate(262 62)">
                <circle cx="6" cy="6" r="15" fill="var(--green)" opacity="0.18" />
                <circle cx="6" cy="6" r="6" fill="var(--green)" stroke="#fff" strokeWidth="2.4" />
            </g>
            <text x="276" y="50" className="map-label" textAnchor="end">
                {cityName}
            </text>
            <text x="52" y="76" className="map-label">
                الكعبة
            </text>
            <g transform="translate(132 84)">
                <rect x="0" y="0" width="78" height="24" rx="12" fill="var(--green)" />
                <text x="39" y="16" className="map-chip" textAnchor="middle">
                    {arDigits(Math.round(km).toLocaleString('en-US'))} كم · {arDigits(Math.round(bearing))}°
                </text>
            </g>
        </svg>
    );
}
