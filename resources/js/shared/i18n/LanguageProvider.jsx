import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { messages } from './messages';

const STORAGE_KEY = 'rademan-locale';
const LOCALES = ['fa', 'en'];
const DEFAULT_LOCALE = 'fa';
const LANGUAGE_CONTEXT = createContext(null);
let englishLegacyPromise;

function readLocale() {
    if (typeof window === 'undefined') return DEFAULT_LOCALE;
    try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        return LOCALES.includes(stored) ? stored : DEFAULT_LOCALE;
    } catch {
        return DEFAULT_LOCALE;
    }
}

function loadEnglishLegacy() {
    if (!englishLegacyPromise) {
        englishLegacyPromise = import('./dictionaries')
            .then(({ english }) => english)
            .catch((error) => {
                englishLegacyPromise = undefined;
                throw error;
            });
    }
    return englishLegacyPromise;
}

function resolvePath(resource, key) {
    return key.split('.').reduce((value, segment) => (
        value && typeof value === 'object' ? value[segment] : undefined
    ), resource);
}

function interpolate(message, values = {}) {
    if (typeof message !== 'string') return message;
    return message.replace(/\{\{\s*([\w.-]+)\s*\}\}/g, (match, key) => {
        const value = resolvePath(values, key);
        return value === undefined || value === null ? match : String(value);
    });
}

function isTranslationKey(value) {
    return /^[a-z][A-Za-z0-9_-]*(?:\\.[A-Za-z][A-Za-z0-9_-]*)+$/.test(value);
}

function containsPersian(value) {
    return /[\\u0600-\\u06FF]/.test(value);
}

function getDirection(locale) {
    return locale === 'fa' ? 'rtl' : 'ltr';
}

export function LanguageProvider({ children }) {
    const [locale, setLocaleState] = useState(readLocale);
    const [legacyEnglish, setLegacyEnglish] = useState(null);

    const setLocale = useCallback(async (nextLocale) => {
        if (!LOCALES.includes(nextLocale)) return;
        if (nextLocale === 'en' && !legacyEnglish) {
            const dictionary = await loadEnglishLegacy();
            setLegacyEnglish(dictionary);
        }
        setLocaleState(nextLocale);
    }, [legacyEnglish]);

    const formatNumber = useCallback((value, options = {}) => (
        new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en', options).format(value)
    ), [locale]);

    const formatDate = useCallback((value, options = {}) => {
        const date = value instanceof Date ? value : new Date(value);
        return new Intl.DateTimeFormat(locale === 'fa' ? 'fa-IR' : 'en', {
            dateStyle: 'medium',
            ...options,
        }).format(date);
    }, [locale]);

    const formatCurrency = useCallback((value, currency, options = {}) => (
        new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en', {
            style: 'currency',
            currency,
            ...options,
        }).format(value)
    ), [locale]);

    const t = useCallback((key, values = {}) => {
        if (typeof key !== 'string') return key;
        const localized = resolvePath(messages[locale], key);
        if (typeof localized === 'string') return interpolate(localized, values);
        if (localized && typeof localized === 'object' && Number.isFinite(values.count)) {
            const category = new Intl.PluralRules(locale).select(values.count);
            const pluralMessage = localized[category] ?? localized.other;
            if (typeof pluralMessage === 'string') {
                return interpolate(pluralMessage, { ...values, count: formatNumber(values.count) });
            }
        }

        // Compatibility path for legacy Persian source strings while screens migrate to semantic keys.
        if (locale === 'en' && legacyEnglish?.[key]) {
            return interpolate(legacyEnglish[key], values);
        }

        // A missing semantic key is actionable; already-authored display text is not a key.
        // This prevents sentences and labels passed through shared presentation components
        // from generating misleading "missing translation" warnings.
        if (isTranslationKey(key)) {
            if (import.meta.env?.DEV) console.warn(`[i18n] Missing translation: ${locale}.${key}`);
            return values.defaultValue ?? key;
        }

        if (locale === 'en' && containsPersian(key)) {
            if (import.meta.env?.DEV) console.warn(`[i18n] Missing legacy English translation: ${key}`);
            return values.defaultValue ?? key;
        }

        return interpolate(key, values);
    }, [locale, legacyEnglish, formatNumber]);

    const tp = useCallback((key, count, values = {}) => (
        t(key, { ...values, count })
    ), [t]);

    useEffect(() => {
        if (locale === 'en' && !legacyEnglish) {
            let active = true;
            loadEnglishLegacy().then((dictionary) => {
                if (active) setLegacyEnglish(dictionary);
            });
            return () => { active = false; };
        }
        return undefined;
    }, [locale, legacyEnglish]);

    useEffect(() => {
        const root = document.documentElement;
        root.lang = locale;
        root.dir = getDirection(locale);
        try {
            window.localStorage.setItem(STORAGE_KEY, locale);
        } catch {
            // Keep the selected locale for the current session when storage is unavailable.
        }
    }, [locale]);

    useEffect(() => {
        const syncLocale = (event) => {
            if (LOCALES.includes(event.newValue)) void setLocale(event.newValue);
        };
        window.addEventListener('storage', syncLocale);
        return () => window.removeEventListener('storage', syncLocale);
    }, [setLocale]);

    const value = useMemo(() => ({
        locale,
        direction: getDirection(locale),
        setLocale,
        t,
        tp,
        formatNumber,
        formatDate,
        formatCurrency,
    }), [locale, setLocale, t, tp, formatNumber, formatDate, formatCurrency]);

    return <LANGUAGE_CONTEXT.Provider value={value}>{children}</LANGUAGE_CONTEXT.Provider>;
}

// Keep the provider and hook together as the public localization API.
// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
    const context = useContext(LANGUAGE_CONTEXT);
    if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
    return context;
}
