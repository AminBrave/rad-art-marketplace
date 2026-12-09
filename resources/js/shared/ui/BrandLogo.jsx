import { useLanguage } from '../i18n';

/**
 * Keep both theme assets mounted at stable URLs. CSS selects the visible logo;
 * the browser can reuse each response from its HTTP cache across theme changes
 * and route transitions without probing missing formats or changing src.
 */
export function BrandLogo({ className = '', size = 'default' }) {
    const { locale } = useLanguage();
    const name = locale === 'fa' ? 'ردّمن' : 'Rademan';
    const imageSize = {
        default: 'h-14 w-auto max-w-52 sm:h-16',
        footer: 'h-28 w-auto max-w-80 sm:h-32',
        sidebar: 'h-24 w-auto max-w-72 sm:h-28',
    }[size] ?? 'h-14 w-auto max-w-52 sm:h-16';
    const imageClassName = `${imageSize} shrink-0 object-contain`;

    return (
        <span className={`inline-flex min-w-0 items-center no-underline ${className}`.trim()}>
            <img
                src="/rademan-logo-light.png"
                alt={name}
                lang={locale}
                width="256"
                height="256"
                decoding="async"
                fetchpriority="high"
                className={`brand-logo-light ${imageClassName}`}
            />
            <img
                src="/rademan-logo-dark.png"
                alt={name}
                lang={locale}
                width="256"
                height="256"
                decoding="async"
                fetchpriority="high"
                className={`brand-logo-dark ${imageClassName}`}
            />
        </span>
    );
}
