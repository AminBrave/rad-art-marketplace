import { BrandLogo, ButtonLink, ForwardIcon, Heading, Text } from '../../shared/ui';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';

const columns = [
    { heading: 'برای کشف', label: 'پیوندهای کشف', links: [['/artworks', 'گالری آثار'], ['/artists', 'هنرمندان'], ['/collections', 'مجموعه‌های منتخب']] },
    { heading: 'ردّمن', label: 'پیوندهای ردّمن', links: [['/about', 'درباره ما'], ['/help', 'راهنما'], ['/contact', 'تماس با ما']] },
];

export function SiteFooter() {
    const { t } = useLanguage();
    return (
        <footer className="border-t border-border bg-surface-muted">
            <div className="mx-auto max-w-content px-page-gutter pb-10 pt-14 sm:pb-14 sm:pt-20">
                <div className="grid gap-10 border-b border-divider-section pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-16 lg:pb-14">
                    <div className="grid max-w-md content-start gap-5">
                        <Link to="/" className="inline-flex w-fit text-ink no-underline" aria-label={t('ردّمن، صفحه اصلی')}><BrandLogo size="footer" /></Link>
                        <Text size="sm" color="muted" className="leading-8">{t('فضایی برای کشف آثار هنری مستقل، شناخت هنرمندان و ارتباط درباره هنر.')}</Text>
                        <ButtonLink to="/artworks" variant="outline" className="group w-fit">{t('گشت‌وگذار در گالری')}<ForwardIcon /></ButtonLink>
                    </div>
                    {columns.map((column) => (
                        <nav key={column.label} aria-label={t(column.label)} className="flex flex-col items-start gap-3">
                            <Heading as="h2" size="sm" className="mb-1">{t(column.heading)}</Heading>
                            {column.links.map(([to, label]) => (
                                <Link key={to} to={to} className="text-sm text-muted no-underline transition-colors hover:text-terracotta-strong">{t(label)}</Link>
                            ))}
                        </nav>
                    ))}
                </div>
                <Text size="xs" color="muted" className="pt-6">{t('راد آرت — گالری هنر مستقل معاصر')}</Text>
            </div>
        </footer>
    );
}
