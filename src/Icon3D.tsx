import { ICONS } from './icons3d';

/** The generated 3D icon set, embedded as data URIs so it works offline. */
export function Icon3D({
    name,
    size = 28,
    className,
}: {
    name: string;
    size?: number;
    className?: string;
}) {
    const src = ICONS[name];
    if (!src) return null;
    return (
        <img
            className={`i3d${className ? ` ${className}` : ''}`}
            src={`data:image/webp;base64,${src}`}
            width={size}
            height={size}
            alt=""
            aria-hidden="true"
            draggable={false}
        />
    );
}
