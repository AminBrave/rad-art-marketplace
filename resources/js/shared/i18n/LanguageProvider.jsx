import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'rademan-locale';
const LOCALES = ['fa', 'en'];
const LanguageContext = createContext(null);

function readLocale() {
    if (typeof window === 'undefined') return 'fa';
    try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        return LOCALES.includes(stored) ? stored : 'fa';
    } catch {
        return 'fa';
    }
}

export function LanguageProvider({ children }) {
    const [locale, setLocaleState] = useState(readLocale);
    const [english, setEnglish] = useState(null);

    const loadEnglish = useCallback(async () => {
        const dictionary = await import('./dictionaries');
        setEnglish(dictionary.english);
    }, []);

    const setLocale = useCallback(async (nextLocale) => {
        if (!LOCALES.includes(nextLocale)) return;
        if (nextLocale === 'en') await loadEnglish();
        setLocaleState(nextLocale);
    }, [loadEnglish]);

    const t = useCallback((value) => {
        if (locale === 'en') return english?.[value] ?? value;
        return typeof value === 'string' ? value.replaceAll('راد آرت', 'ردّمن') : value;
    }, [locale, english]);

    useEffect(() => {
        if (locale !== 'en' || english) return undefined;
        let active = true;
        import('./dictionaries').then((dictionary) => {
            if (active) setEnglish(dictionary.english);
        });
        return () => {
            active = false;
        };
    }, [locale, english]);

    useEffect(() => {
        const root = document.documentElement;
        root.lang = locale;
        root.dir = locale === 'fa' ? 'rtl' : 'ltr';
        try {
            window.localStorage.setItem(STORAGE_KEY, locale);
        } catch {
            // The selected locale remains active for this session.
        }
    }, [locale]);

    useEffect(() => {
        const syncLocale = (event) => {
            if (LOCALES.includes(event.newValue)) void setLocale(event.newValue);
        };
        window.addEventListener('storage', syncLocale);
        return () => window.removeEventListener('storage', syncLocale);
    }, [setLocale]);

    const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);
    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// Keep the provider and hook together as the public localization API.
// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
    return context;
}
