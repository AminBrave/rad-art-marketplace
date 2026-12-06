import { Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button, BrandLogo, DialogTrigger, Text } from '../../shared/ui';
import { useLanguage } from '../LanguageContext';
import { cn } from '../../lib/utils';

/**
 * The sticky site header shared by the public and workspace layouts: brand + the
 * button that opens the navigation drawer. Must render inside a <Dialog> root.
 * `marker` tags the header for components that measure it (data-site-header).
 */
export function AppHeader({ menuLabel, marker = false, className, heightClassName, logoutError }) {
    const { t } = useLanguage();
    return (
        <header {...(marker ? { 'data-site-header': '' } : {})} className={cn('sticky top-0 z-40 shrink-0 border-b border-divider-section backdrop-blur', className)}>
            <div className={cn('mx-auto flex max-w-content items-center justify-between gap-3 px-page-gutter sm:gap-4', heightClassName)}>
                <Link to="/" className="group flex shrink-0 items-center text-ink no-underline" aria-label={t('ردّمن، صفحه اصلی')}><BrandLogo /></Link>
                <DialogTrigger asChild>
                    <Button variant="outline" size="icon" aria-label={menuLabel} className="bg-paper"><Menu size={21} aria-hidden="true" /></Button>
                </DialogTrigger>
            </div>
            {logoutError && <Text role="alert" size="xs" color="danger" className="mx-auto max-w-content px-page-gutter pb-3">{t(logoutError)}</Text>}
        </header>
    );
}
