import { Children, cloneElement, useState } from 'react';
import { Grid2X2, Columns3, List, Settings2, Check } from 'lucide-react';
import { Button, IconButton } from './controls';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose } from './Dialog';
import { useLanguage } from '../i18n';

const layouts = [
    { value: 'grid', label: 'شبکه‌ای', labelEn: 'Grid', Icon: Grid2X2 },
    { value: 'masonry', label: 'آجری', labelEn: 'Masonry', Icon: Columns3 },
    { value: 'list', label: 'فهرستی', labelEn: 'List', Icon: List },
];

const columnOptions = [
    { key: 'mobile', label: 'موبایل', labelEn: 'Mobile', values: [1, 2], defaultValue: 2 },
    { key: 'tablet', label: 'تبلت', labelEn: 'Tablet', values: [3, 4], defaultValue: 3 },
    { key: 'desktop', label: 'دسکتاپ', labelEn: 'Desktop', values: [3, 4], defaultValue: 4 },
];

export function MediaCollection({ children, className = '', gridClassName = '', masonryClassName = '', listClassName = '', defaultLayout = 'grid', label }) {
    const { t, locale } = useLanguage();
    const [layout, setLayout] = useState(defaultLayout);
    const [columns, setColumns] = useState({ mobile: 2, tablet: 3, desktop: 4 });
    const [settingsOpen, setSettingsOpen] = useState(false);
    const items = Children.toArray(children).filter(Boolean);
    const layoutClass = layout === 'masonry'
        ? `columns-1 sm:columns-2 [column-fill:_balance] ${masonryClassName}`
        : layout === 'list' ? `flex flex-col ${listClassName}` : `grid auto-rows-fr ${gridClassName}`;
    const gridStyle = {
        gridTemplateColumns: `repeat(${columns.mobile}, minmax(0, 1fr))`,
        '--media-columns-tablet': columns.tablet,
        '--media-columns-desktop': columns.desktop,
    };

    return (
        <section className={`min-w-0 ${className}`} aria-label={label || t('نمایش مجموعه رسانه‌ها')}>
            <div className="mb-4 flex items-center justify-end">
                <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
                    <DialogTrigger render={<IconButton label={t('تنظیمات نمایش')} title={t('تنظیمات نمایش')}><Settings2 size={18} aria-hidden="true" /></IconButton>} />
                    <DialogContent className="max-w-md" aria-describedby="media-display-settings-description">
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <DialogTitle>{t('تنظیمات نمایش')}</DialogTitle>
                                <DialogDescription id="media-display-settings-description">{t('چیدمان و تعداد ستون‌های مجموعه را تنظیم کنید.')}</DialogDescription>
                            </div>
                            <DialogClose render={<IconButton label={t('بستن')}><span aria-hidden="true">×</span></IconButton>} />
                        </div>

                        <div className="mt-7">
                            <h3 className="mb-3 text-sm font-bold text-ink">{t('نوع چیدمان')}</h3>
                            <div className="grid grid-cols-3 gap-2" role="group" aria-label={t('نوع چیدمان')}>
                                {layouts.map(({ value, label: faLabel, labelEn, Icon }) => (
                                    <button key={value} type="button" aria-pressed={layout === value} onClick={() => setLayout(value)} className={`flex min-h-20 flex-col items-center justify-center gap-2 border px-2 py-3 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus ${layout === value ? 'border-terracotta bg-accent-surface text-terracotta-strong' : 'border-border bg-paper text-muted hover:border-border-strong hover:text-ink'}`}>
                                        <Icon size={19} aria-hidden="true" />
                                        {locale === 'en' ? labelEn : t(faLabel)}
                                        {layout === value && <Check size={14} aria-hidden="true" />}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="mt-7">
                            <div className="mb-3">
                                <h3 className="text-sm font-bold text-ink">{t('تعداد ستون‌ها')}</h3>
                                <p className="mt-1 text-xs leading-6 text-muted">{t('تعداد ستون‌ها را برای هر اندازه صفحه جداگانه انتخاب کنید.')}</p>
                            </div>
                            <div className="space-y-4">
                                {columnOptions.map(({ key, label: faLabel, labelEn, values }) => (
                                    <fieldset key={key} className="flex items-center justify-between gap-4">
                                        <legend className="text-sm font-medium text-ink">{locale === 'en' ? labelEn : t(faLabel)}</legend>
                                        <div className="inline-flex border border-border" role="group" aria-label={locale === 'en' ? labelEn : t(faLabel)}>
                                            {values.map((value) => (
                                                <button key={value} type="button" aria-pressed={columns[key] === value} onClick={() => setColumns((current) => ({ ...current, [key]: value }))} className={`min-h-10 min-w-11 border-e border-border px-3 text-sm font-semibold last:border-e-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus ${columns[key] === value ? 'bg-ink text-inverse' : 'bg-paper text-muted hover:bg-surface-muted hover:text-ink'}`}>
                                                    {value}
                                                </button>
                                            ))}
                                        </div>
                                    </fieldset>
                                ))}
                            </div>
                        </div>

                        <div className="mt-8 flex justify-end">
                            <Button onClick={() => setSettingsOpen(false)}>{t('اعمال تنظیمات')}</Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
            <div data-media-layout={layout} className={layoutClass} style={layout === 'grid' ? gridStyle : undefined}>
                {items.map((child, index) => {
                    const content = child && typeof child === 'object' && typeof child.type === 'function' ? cloneElement(child, { mediaLayout: layout }) : child;
                    return <div key={child?.key ?? index} className={layout === 'masonry' ? 'mb-5 inline-block w-full break-inside-avoid align-top' : layout === 'list' ? 'w-full' : 'h-full min-w-0'}>{content}</div>;
                })}
            </div>
            <style>{`
                @media (min-width: 768px) {
                    [data-media-layout="grid"] { grid-template-columns: repeat(var(--media-columns-tablet), minmax(0, 1fr)); }
                }
                @media (min-width: 1024px) {
                    [data-media-layout="grid"] { grid-template-columns: repeat(var(--media-columns-desktop), minmax(0, 1fr)); }
                }
            `}</style>
        </section>
    );
}
