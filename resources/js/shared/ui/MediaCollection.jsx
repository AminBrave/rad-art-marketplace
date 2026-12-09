import { Children, cloneElement, useId, useRef, useState } from 'react';
import { useScrollOverflow } from '../hooks';
import { Grid2X2, Columns3, List, Settings2, Check } from 'lucide-react';
import { Button, IconButton } from './controls';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose } from './Dialog';
import { useLanguage } from '../i18n';
import { useMediaPreferences } from '../MediaPreferencesContext';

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


const detailGroups = [
    { key: 'artwork', label: 'جزئیات اثر هنری', labelEn: 'Artwork details', options: [
        { key: 'artworkCategory', label: 'دسته‌بندی', labelEn: 'Category' },
        { key: 'artworkTitle', label: 'عنوان اثر', labelEn: 'Artwork title' },
        { key: 'artworkArtist', label: 'نام هنرمند', labelEn: 'Artist name' },
        { key: 'artworkPrice', label: 'قیمت', labelEn: 'Price' },
    ]},
    { key: 'artist', label: 'جزئیات هنرمند', labelEn: 'Artist details', options: [
        { key: 'artistEyebrow', label: 'برچسب هنرمند', labelEn: 'Artist label' },
        { key: 'artistName', label: 'نام هنرمند', labelEn: 'Artist name' },
        { key: 'artistCity', label: 'شهر', labelEn: 'City' },
        { key: 'artistBio', label: 'معرفی کوتاه', labelEn: 'Short bio' },
        { key: 'artistAction', label: 'لینک مشاهده پروفایل', labelEn: 'View profile link' },
    ]},
];
const defaultDetails = {
    artworkCategory: true, artworkTitle: true, artworkArtist: true, artworkPrice: true,
    artistEyebrow: true, artistName: true, artistCity: true, artistBio: true, artistAction: true,
};

export function MediaCollection({ children, className = '', gridClassName = '', masonryClassName = '', listClassName = '', defaultLayout = 'grid', label }) {
    const { t, locale } = useLanguage();
    const { layout, columns, details, setLayout, setColumn, setDetail, resetDetails } = useMediaPreferences();
    const [settingsOpen, setSettingsOpen] = useState(false);
    const settingsScrollRef = useRef(null);
    const settingsFades = useScrollOverflow(settingsScrollRef, {
        axis: 'vertical',
        enabled: settingsOpen,
        contentKey: [layout, columns.mobile, columns.tablet, columns.desktop, ...Object.values(details)].join('|'),
    });
    const descriptionId = useId();
    const items = Children.toArray(children).filter(Boolean);
    const responsiveGridClassName = gridClassName.split(/\s+/).filter((className) => !/(^|:)!?grid-cols-/.test(className)).join(' ');
    const responsiveMasonryClassName = masonryClassName.split(/\s+/).filter((className) => !/(^|:)!?columns-/.test(className)).join(' ');
    const layoutClass = layout === 'masonry'
        ? `[column-count:var(--media-columns-mobile)] md:[column-count:var(--media-columns-tablet)] lg:[column-count:var(--media-columns-desktop)] [column-fill:_balance] ${responsiveMasonryClassName}`
        : layout === 'list' ? `flex flex-col ${listClassName}` : `grid auto-rows-fr [grid-template-columns:repeat(var(--media-columns-mobile),minmax(0,1fr))] md:[grid-template-columns:repeat(var(--media-columns-tablet),minmax(0,1fr))] lg:[grid-template-columns:repeat(var(--media-columns-desktop),minmax(0,1fr))] ${responsiveGridClassName}`;
    const gridStyle = {
        '--media-columns-mobile': columns.mobile,
        '--media-columns-tablet': columns.tablet,
        '--media-columns-desktop': columns.desktop,
    };

    return (
        <section className={`min-w-0 ${className}`} aria-label={label || t('نمایش مجموعه رسانه‌ها')}>
            <div className="mb-4 flex items-center justify-end">
                <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
                    <DialogTrigger render={<IconButton label={t('تنظیمات نمایش')} title={t('تنظیمات نمایش')}><Settings2 size={18} aria-hidden="true" /></IconButton>} />
                    <DialogContent placement="main-content" className="flex w-[min(42rem,calc(100vw-1.5rem))] max-w-2xl flex-col gap-0 overflow-hidden p-0" aria-describedby={descriptionId}>
                        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-divider-section bg-paper p-5 sm:px-7">
                            <div>
                                <DialogTitle>{t('تنظیمات نمایش')}</DialogTitle>
                                <DialogDescription id={descriptionId}>{t('چیدمان، تعداد ستون‌ها و جزئیات کارت‌ها را تنظیم کنید.')}</DialogDescription>
                            </div>
                            <DialogClose render={<IconButton label={t('بستن')}><span aria-hidden="true">×</span></IconButton>} />
                        </div>

                        <div className="relative min-h-0 flex-1 overflow-hidden">
                        <div ref={settingsScrollRef} data-testid="media-settings-scroll" className="absolute inset-0 touch-pan-y overflow-x-hidden overflow-y-auto overscroll-y-contain p-5 sm:px-7">
                        <div className="mt-2">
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
                                                <button key={value} type="button" aria-pressed={columns[key] === value} onClick={() => setColumn(key, value)} className={`min-h-10 min-w-11 border-e border-border px-3 text-sm font-semibold last:border-e-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus ${columns[key] === value ? 'bg-ink text-inverse' : 'bg-paper text-muted hover:bg-surface-muted hover:text-ink'}`}>
                                                    {value}
                                                </button>
                                            ))}
                                        </div>
                                    </fieldset>
                                ))}
                            </div>
                        </div>


                        <div className="mt-7 border-t border-border pt-6">
                            <div className="mb-4">
                                <h3 className="text-sm font-bold text-ink">{t('نمایش جزئیات کارت‌ها')}</h3>
                                <p className="mt-1 text-xs leading-6 text-muted">{t('جزئیات دلخواه را در چیدمان شبکه‌ای و آجری روشن یا خاموش کنید. تصویر همیشه نمایش داده می‌شود.')}</p>
                            </div>
                            <div className="space-y-4">
                                {detailGroups.map(({ key, label: faLabel, labelEn, options }) => (
                                    <fieldset key={key} className="rounded-lg border border-border p-3">
                                        <legend className="px-1 text-xs font-bold text-muted">{locale === 'en' ? labelEn : t(faLabel)}</legend>
                                        <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                                            {options.map(({ key: optionKey, label: optionLabel, labelEn: optionLabelEn }) => (
                                                <label key={optionKey} className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-md px-2 py-2 text-sm text-ink transition-colors hover:bg-surface-muted">
                                                    <span>{locale === 'en' ? optionLabelEn : t(optionLabel)}</span>
                                                    <input type="checkbox" checked={details[optionKey]} onChange={(event) => setDetail(optionKey, event.target.checked)} className="h-4 w-4 shrink-0 accent-[var(--color-terracotta)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus" />
                                                </label>
                                            ))}
                                        </div>
                                    </fieldset>
                                ))}
                            </div>
                            <div className="mt-3 flex justify-end">
                                <button type="button" onClick={() => resetDetails()} className="text-xs font-semibold text-terracotta-strong underline-offset-4 hover:underline">{t('نمایش همه جزئیات')}</button>
                            </div>
                        </div>

                        </div>
                        <span data-testid="media-settings-fade-top" aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 z-30 h-8 bg-gradient-to-b from-paper via-paper/95 to-transparent transition-opacity duration-200 ${settingsFades.start ? 'opacity-100' : 'opacity-0'}`} />
                        <span data-testid="media-settings-fade-bottom" aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 h-8 bg-gradient-to-t from-paper via-paper/75 to-transparent transition-opacity duration-200 ${settingsFades.end ? 'opacity-100' : 'opacity-0'}`} />
                    </div>
                        <div className="shrink-0 border-t border-divider-section bg-paper p-4 sm:px-7">
                            <div className="flex justify-end">
                            <Button onClick={() => setSettingsOpen(false)}>{t('اعمال تنظیمات')}</Button>
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
            <div data-media-layout={layout} className={layoutClass} style={layout === 'list' ? undefined : gridStyle}>
                {items.map((child, index) => {
                    const content = child && typeof child === 'object' && typeof child.type === 'function' ? cloneElement(child, { mediaLayout: layout, mediaDetails: layout === 'list' ? defaultDetails : details }) : child;
                    return <div key={child?.key ?? index} className={layout === 'masonry' ? 'mb-5 inline-block w-full break-inside-avoid align-top' : layout === 'list' ? 'w-full' : 'h-full min-w-0'}>{content}</div>;
                })}
            </div>
        </section>
    );
}
