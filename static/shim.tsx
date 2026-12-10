// Static-bundle stand-in for the hosted Files kit: the same component names the
// app imports, a hash router that works from file://, and device storage.
import React, { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type RouterValue = { path: string; go: (to: string) => void };
const RouterContext = createContext<RouterValue>({ path: '/', go: () => undefined });

function readPath(): string {
    const raw = window.location.hash.replace(/^#/, '');
    return raw || '/';
}

export function FileRouter({ children }: { children: ReactNode }) {
    const [path, setPath] = useState(readPath);
    useEffect(() => {
        const onHash = () => setPath(readPath());
        window.addEventListener('hashchange', onHash);
        return () => window.removeEventListener('hashchange', onHash);
    }, []);
    const go = (to: string) => {
        window.location.hash = to;
        setPath(to);
    };
    return <RouterContext.Provider value={{ path, go }}>{children}</RouterContext.Provider>;
}

export function useLocation() {
    return { pathname: useContext(RouterContext).path, search: '', hash: '' };
}

export function useNavigate() {
    return useContext(RouterContext).go;
}

type RouteProps = { path?: string; element?: ReactNode };

export function Route(_props: RouteProps) {
    return null;
}

export function Routes({ children }: { children: ReactNode }) {
    const { pathname } = useLocation();
    const routes = React.Children.toArray(children).filter(React.isValidElement) as React.ReactElement<RouteProps>[];
    const exact = routes.find((route) => (route.props.path ?? '/') === pathname);
    const fallback = routes.find((route) => (route.props.path ?? '/') === '/');
    return <>{exact?.props.element ?? fallback?.props.element ?? null}</>;
}

export function Link({ to, children, ...rest }: { to: string; children: ReactNode } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
    return (
        <a href={`#${to}`} {...rest}>
            {children}
        </a>
    );
}

export function NavLink({
    to,
    end = false,
    children,
    ...rest
}: { to: string; end?: boolean; children: ReactNode } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
    const { pathname } = useLocation();
    const active = end ? pathname === to : pathname === to || pathname.startsWith(`${to}/`);
    return (
        <a href={`#${to}`} aria-current={active ? 'page' : undefined} {...rest}>
            {children}
        </a>
    );
}

export function FileCard({ children, dir, lang }: { children: ReactNode; dir?: string; lang?: string }) {
    return (
        <main dir={dir} lang={lang} className="file-card">
            {children}
        </main>
    );
}

export function Header({ title, fact }: { title: string; fact?: string }) {
    return (
        <header className="file-header">
            <h1 className="file-title">{title}</h1>
            {fact ? <p className="file-fact">{fact}</p> : null}
        </header>
    );
}

export function Closing({ children }: { children: ReactNode }) {
    return <p className="file-closing">{children}</p>;
}

export function TextField({
    label,
    value,
    onChange,
}: {
    label: string;
    value: string;
    onChange: (next: string) => void;
}) {
    return (
        <label className="file-field">
            <span className="file-field-label">{label}</span>
            <input className="file-input" value={value} onChange={(event) => onChange(event.target.value)} />
        </label>
    );
}

export function useLocalState<T>(key: string, initial: T) {
    const [value, setValue] = useState<T>(() => {
        try {
            const raw = window.localStorage.getItem(key);
            return raw === null ? initial : (JSON.parse(raw) as T);
        } catch {
            return initial;
        }
    });
    const set = (next: T) => {
        setValue(next);
        try {
            window.localStorage.setItem(key, JSON.stringify(next));
        } catch {
            // Storage can be off; the value still works for this session.
        }
    };
    return [value, set, { ready: true, message: '' }] as const;
}
