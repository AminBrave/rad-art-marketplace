import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'rademan.media-preferences.v1';
const CARD_DESIGNS = ['classic', 'editorial', 'minimal'];
const DEFAULT_PREFERENCES = Object.freeze({
    layout: 'grid',
    columns: { mobile: 2, tablet: 3, desktop: 4 },
    details: {
        artworkInfo: true, artworkCategory: true, artworkTitle: true, artworkArtist: true, artworkPrice: true,
        artistEyebrow: true, artistName: true, artistCity: true, artistBio: true, artistAction: true,
    },
    cardDesigns: {
        artwork: { grid: 'classic', masonry: 'classic', list: 'classic' },
        artist: { grid: 'classic', masonry: 'classic', list: 'classic' },
    },
});

const MediaPreferencesContext = createContext(null);

function readStoredPreferences() {
    if (typeof window === 'undefined') return DEFAULT_PREFERENCES;
    try {
        const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || 'null');
        if (!stored || typeof stored !== 'object') return DEFAULT_PREFERENCES;
        return {
            layout: ['grid', 'masonry', 'list'].includes(stored.layout) ? stored.layout : DEFAULT_PREFERENCES.layout,
            columns: {
                mobile: [1, 2].includes(Number(stored.columns?.mobile)) ? Number(stored.columns.mobile) : 2,
                tablet: [3, 4].includes(Number(stored.columns?.tablet)) ? Number(stored.columns.tablet) : 3,
                desktop: [3, 4].includes(Number(stored.columns?.desktop)) ? Number(stored.columns.desktop) : 4,
            },
            details: Object.fromEntries(Object.keys(DEFAULT_PREFERENCES.details).map((key) => [
                key, typeof stored.details?.[key] === 'boolean' ? stored.details[key] : true,
            ])),
            cardDesigns: Object.fromEntries(['artwork', 'artist'].map((type) => [type,
                Object.fromEntries(['grid', 'masonry', 'list'].map((layout) => [
                    layout, CARD_DESIGNS.includes(stored.cardDesigns?.[type]?.[layout])
                        ? stored.cardDesigns[type][layout] : DEFAULT_PREFERENCES.cardDesigns[type][layout],
                ])),
            ])),
        };
    } catch {
        return DEFAULT_PREFERENCES;
    }
}

export function MediaPreferencesProvider({ children }) {
    const [preferences, setPreferences] = useState(readStoredPreferences);

    useEffect(() => {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
        } catch {
            // Keep preferences available for the current session when storage is unavailable.
        }
    }, [preferences]);

    const value = useMemo(() => ({
        ...preferences,
        setLayout: (layout) => setPreferences((current) => ({ ...current, layout })),
        setColumn: (breakpoint, value) => setPreferences((current) => ({
            ...current, columns: { ...current.columns, [breakpoint]: value },
        })),
        setDetail: (key, value) => setPreferences((current) => ({
            ...current, details: { ...current.details, [key]: value },
        })),
        setCardDesign: (type, layout, design) => setPreferences((current) => ({
            ...current,
            cardDesigns: {
                ...current.cardDesigns,
                [type]: { ...current.cardDesigns[type], [layout]: design },
            },
        })),
        resetDetails: () => setPreferences((current) => ({
            ...current, details: { ...DEFAULT_PREFERENCES.details },
        })),
    }), [preferences]);

    return <MediaPreferencesContext.Provider value={value}>{children}</MediaPreferencesContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useMediaPreferences() {
    const value = useContext(MediaPreferencesContext);
    if (!value) throw new Error('useMediaPreferences must be used within MediaPreferencesProvider');
    return value;
}
