// Saved ayahs and hadith, kept on the phone. A favourite is a reference plus
// the text, so the list still opens with no corpus loaded.

import { useCallback } from 'react';
import { useStored } from './storage';

export type Saved = {
    id: string;
    kind: 'ayah' | 'tafsir' | 'hadith';
    ref: string;
    text: string;
    note: string;
    url?: string;
    at: number;
};

export function useFavorites() {
    const [list, setList, saved] = useStored<Saved[]>('deen.favorites.v1', []);
    const has = useCallback((id: string) => list.some((entry) => entry.id === id), [list]);
    const toggle = useCallback(
        (entry: Omit<Saved, 'at'>) => {
            if (!saved.ready) return;
            setList(
                list.some((item) => item.id === entry.id)
                    ? list.filter((item) => item.id !== entry.id)
                    : [{ ...entry, at: Date.now() }, ...list].slice(0, 200),
            );
        },
        [list, saved.ready, setList],
    );
    const remove = useCallback(
        (id: string) => {
            if (!saved.ready) return;
            setList(list.filter((item) => item.id !== id));
        },
        [list, saved.ready, setList],
    );
    return { list, has, toggle, remove, ready: saved.ready };
}

export type FavoritesApi = ReturnType<typeof useFavorites>;
