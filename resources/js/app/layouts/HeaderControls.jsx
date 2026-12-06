import { Languages, Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from '../useTheme';
import { useLanguage } from '../LanguageContext';
import { Button } from '../../shared/ui';

export function ThemeControl() {
    const { theme, cycleTheme } = useTheme();
    const { t } = useLanguage();
    const Icon = theme === 'dark' ? Moon : theme === 'light' ? Sun : Monitor;
    const label = t(theme === 'dark' ? 'تیره' : theme === 'light' ? 'روشن' : 'هماهنگ با دستگاه');

    return (
        <Button variant="outline" size="icon" onClick={cycleTheme} aria-label={`${t('تغییر پوسته')}؛ ${label}`} title={`${t('پوسته:')} ${label}`} className="bg-surface">
            <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
            <span className="sr-only">{t('تغییر پوسته')}</span>
        </Button>
    );
}

export function LanguageControl() {
    const { locale, setLocale } = useLanguage();
    return (
        <Button
            variant="outline"
            onClick={() => setLocale(locale === 'fa' ? 'en' : 'fa')}
            aria-label={locale === 'fa' ? 'Switch to English' : 'تغییر به فارسی'}
            title={locale === 'fa' ? 'English' : 'فارسی'}
            className="min-w-11 gap-1 bg-surface px-2 text-xs"
        >
            <Languages size={17} aria-hidden="true" />
            <span>{locale === 'fa' ? 'EN' : 'فا'}</span>
        </Button>
    );
}
