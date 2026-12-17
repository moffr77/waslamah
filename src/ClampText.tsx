import { useEffect, useRef } from 'react';

/* A paragraph that is clamped to a few lines on screen, and reports back whether
   the clamp is really hiding part of it. The "read fully" button is only shown
   for texts that are actually cut: a -webkit-box clamp reports
   scrollHeight === clientHeight, so the only honest test is to unclamp this node
   for one measurement and put it straight back. */
export function ClampText({
    text,
    open,
    id,
    className,
    onOverflow,
}: {
    text: string;
    open: boolean;
    id: string | number;
    className: string;
    onOverflow: (id: string | number, cut: boolean) => void;
}) {
    const ref = useRef<HTMLParagraphElement | null>(null);

    useEffect(() => {
        if (open) return;
        const el = ref.current;
        if (!el) return;
        const measure = () => {
            const shown = el.getBoundingClientRect().height;
            const before = el.getAttribute('style') ?? '';
            el.style.display = 'block';
            el.style.webkitLineClamp = 'unset';
            el.style.overflow = 'visible';
            const full = el.getBoundingClientRect().height;
            el.setAttribute('style', before);
            onOverflow(id, full > shown + 2);
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(el);
        return () => observer.disconnect();
    }, [id, open, text, onOverflow]);

    return (
        <p ref={ref} className={`${className}${open ? ' is-open' : ''}`}>
            {text}
        </p>
    );
}
