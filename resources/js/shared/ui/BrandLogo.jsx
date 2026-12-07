import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n';
import { useTheme } from '../theme';

const LOGO_FORMATS = ['svg', 'png', 'jpg'];

function useResolvedDarkTheme(theme) {
    const [systemPrefersDark, setSystemPrefersDark] = useState(false);

    useEffect(() => {
        const media = window.matchMedia?.('(prefers-color-scheme: dark)');
        const sync = () => setSystemPrefersDark(Boolean(media?.matches));

        sync();
        if (theme !== 'system') return undefined;

        if (media?.addEventListener) {
            media.addEventListener('change', sync);
            return () => media.removeEventListener('change', sync);
        }

        media?.addListener?.(sync);
        return () => media?.removeListener?.(sync);
    }, [theme]);

    return theme === 'dark' || (theme === 'system' && systemPrefersDark);
}

export function BrandLogo({ className = '', size = 'default' }) {
    const { locale } = useLanguage();
    const { theme } = useTheme();
    const isDark = useResolvedDarkTheme(theme);
    const themeName = isDark ? 'dark' : 'light';
    const name = locale === 'fa' ? 'ردّمن' : 'Rademan';
    const [formatIndex, setFormatIndex] = useState(0);
    const imageSize = {
        default: 'rd-brand-logo',
        footer: 'rd-brand-logo rd-brand-logo--footer',
        sidebar: 'rd-brand-logo rd-brand-logo--sidebar',
    }[size] ?? 'rd-brand-logo';

    useEffect(() => {
        setFormatIndex(0);
    }, [themeName]);

    return (
        <span className={`inline-flex min-w-0 items-center no-underline ${className}`.trim()}>
            <img
                src={`/rademan-logo-${themeName}.${LOGO_FORMATS[formatIndex]}`}
                alt={name}
                lang={locale}
                className={`${imageSize} shrink-0 object-contain`}
                onError={() => {
                    setFormatIndex((current) => Math.min(current + 1, LOGO_FORMATS.length));
                }}
                style={formatIndex >= LOGO_FORMATS.length ? { display: 'none' } : undefined}
            />
        </span>
    );
}
