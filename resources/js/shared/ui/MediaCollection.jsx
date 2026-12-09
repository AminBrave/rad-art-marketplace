import { Children, cloneElement, useState } from 'react';
import { Grid2X2, Columns3, List } from 'lucide-react';
import { Button } from './controls';
import { useLanguage } from '../i18n';

const layouts = [
    { value: 'grid', label: 'شبکه‌ای', labelEn: 'Grid', Icon: Grid2X2 },
    { value: 'masonry', label: 'آجری', labelEn: 'Masonry', Icon: Columns3 },
    { value: 'list', label: 'فهرستی', labelEn: 'List', Icon: List },
];

export function MediaCollection({ children, className = '', gridClassName = '', masonryClassName = '', listClassName = '', defaultLayout = 'grid', label }) {
    const { t, locale } = useLanguage();
    const [layout, setLayout] = useState(defaultLayout);
    const items = Children.toArray(children).filter(Boolean);
    const layoutClass = layout === 'masonry'
        ? `columns-1 sm:columns-2 [column-fill:_balance] ${masonryClassName}`
        : layout === 'list' ? `flex flex-col ${listClassName}` : `grid auto-rows-fr ${gridClassName}`;

    return (
        <section className={`min-w-0 ${className}`} aria-label={label || t('نمایش مجموعه رسانه‌ها')}>
            <div className="mb-4 flex flex-wrap items-center justify-end gap-1" role="group" aria-label={t('حالت نمایش')}>
                {layouts.map(({ value, label: faLabel, labelEn, Icon }) => (
                    <Button key={value} type="button" variant="outline" size="sm" aria-pressed={layout === value} onClick={() => setLayout(value)} className={`min-h-9 gap-1.5 px-3 text-xs ${layout === value ? 'border-ink bg-ink text-inverse hover:bg-ink hover:text-inverse' : 'border-border bg-paper text-muted hover:border-ink hover:text-ink'}`}>
                        <Icon size={14} aria-hidden="true" />
                        {locale === 'en' ? labelEn : t(faLabel)}
                    </Button>
                ))}
            </div>
            <div data-media-layout={layout} className={layoutClass}>
                {items.map((child, index) => {
                    const content = child && typeof child === 'object' && typeof child.type === 'function' ? cloneElement(child, { mediaLayout: layout }) : child;
                    return <div key={child?.key ?? index} className={layout === 'masonry' ? 'mb-5 inline-block w-full break-inside-avoid align-top' : layout === 'list' ? 'w-full' : 'h-full min-w-0'}>{content}</div>;
                })}
            </div>
        </section>
    );
}
