import { Children, cloneElement, useId, useRef, useState } from 'react';
import { useScrollOverflow } from '../hooks';
import { Grid2X2, Columns3, List, Settings2, Check, Smartphone, Tablet, Monitor } from 'lucide-react';
import { Button, IconButton } from './controls';
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose } from './Dialog';
import { useLanguage } from '../i18n';
import { useMediaPreferences } from '../MediaPreferencesContext';
import { cn } from '../../lib/utils';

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
        { key: 'artworkInfo', label: 'نمایش آیکون ورود به صفحه اثر', labelEn: 'Show artwork entry icon' },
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
const cardDesignOptions = [
    { value: 'classic', label: 'کلاسیک', labelEn: 'Classic', description: 'متعادل و آشنا', descriptionEn: 'Balanced and familiar' },
    { value: 'editorial', label: 'ادیتوریال', labelEn: 'Editorial', description: 'مجله‌ای و شاخص', descriptionEn: 'Editorial and expressive' },
    { value: 'minimal', label: 'مینیمال', labelEn: 'Minimal', description: 'خلوت و بی‌حاشیه', descriptionEn: 'Quiet and reduced' },
];

function CardDesignPreview({ type, layout, design, selected, onSelect, locale, t }) {
    const isList = layout === 'list';
    const isMasonry = layout === 'masonry';
    const option = cardDesignOptions.find((item) => item.value === design);
    return (
        <button type="button" aria-pressed={selected} onClick={onSelect} className={cn('group flex min-w-0 flex-col rounded-lg border p-2 text-start transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus', selected ? 'border-terracotta bg-accent-surface' : 'border-border bg-paper hover:border-border-strong')}>
            <div className={cn('flex w-full gap-2 rounded-md p-2', isList ? 'min-h-[76px] flex-row items-center' : 'min-h-[100px] flex-col items-stretch', design === 'editorial' ? 'bg-surface-muted' : 'bg-canvas', design === 'minimal' && 'bg-paper')}>
                <div className={cn('shrink-0 overflow-hidden bg-[linear-gradient(145deg,var(--color-sand),var(--color-surface-muted))]', type === 'artist' && 'rounded-full', isList ? 'h-12 w-12' : type === 'artist' ? 'mx-auto h-12 w-12' : 'h-14 w-full', isMasonry && design === 'editorial' && 'h-[68px]', design === 'minimal' && !isList && 'h-16')}>
                    {type === 'artist' && <span className="grid h-full w-full place-items-center text-[10px] font-bold text-terracotta-strong">A</span>}
                </div>
                <div className={cn('min-w-0 flex-1 space-y-1.5', !isList && type === 'artist' && 'text-center')}>
                    {design !== 'minimal' && <div className="h-1 w-1/3 rounded-full bg-terracotta/70" />}
                    <div className={cn('h-1.5 rounded-full bg-ink/70', design === 'minimal' ? 'w-3/4' : 'w-full')} />
                    <div className="h-1 w-2/3 rounded-full bg-ink/20" />
                    {design === 'editorial' && <div className="h-1 w-1/2 rounded-full bg-ink/15" />}
                </div>
            </div>
            <span className="mt-2 flex w-full items-center justify-between gap-1">
                <span className="text-xs font-bold text-ink">{locale === 'en' ? option.labelEn : t(option.label)}</span>
                {selected && <Check size={14} className="shrink-0 text-terracotta-strong" aria-hidden="true" />}
            </span>
            <span className="mt-0.5 text-[10px] leading-4 text-muted">{locale === 'en' ? option.descriptionEn : t(option.description)}</span>
        </button>
    );
}

const defaultDetails = {
    artworkInfo: true, artworkCategory: true, artworkTitle: true, artworkArtist: true, artworkPrice: true,
    artistEyebrow: true, artistName: true, artistCity: true, artistBio: true, artistAction: true,
};

export function MediaCollection({ children, className = '', gridClassName = '', masonryClassName = '', listClassName = '', defaultLayout = 'grid', label }) {
    const { t, locale } = useLanguage();
    const { layout, columns, details, cardDesigns, setLayout, setColumn, setDetail, setCardDesign, resetDetails } = useMediaPreferences();
    const [settingsOpen, setSettingsOpen] = useState(false);
    const settingsScrollRef = useRef(null);
    const settingsFades = useScrollOverflow(settingsScrollRef, {
        axis: 'vertical',
        enabled: settingsOpen,
        contentKey: [layout, columns.mobile, columns.tablet, columns.desktop, ...Object.values(details), cardDesigns.artwork[layout], cardDesigns.artist[layout]].join('|'),
    });
    const descriptionId = useId();
    const items = Children.toArray(children).filter(Boolean);
    const responsiveGridClassName = gridClassName.split(/\s+/).filter((className) => !/(^|:)!?grid-cols-/.test(className)).join(' ');
    const responsiveMasonryClassName = masonryClassName.split(/\s+/).filter((className) => !/(^|:)!?columns-/.test(className)).join(' ');
    // A single inline gutter token guarantees equal spacing even when callers
    // pass layout utility classes of their own.
    const layoutClass = layout === 'masonry'
        ? `rd-media-layout--masonry ${responsiveMasonryClassName}`
        : layout === 'list'
            ? `rd-media-layout--list flex flex-col ${listClassName}`
            : `rd-media-layout--grid grid auto-rows-fr ${responsiveGridClassName}`;
    const gridStyle = {
        '--media-columns-mobile': columns.mobile,
        '--media-columns-tablet': columns.tablet,
        '--media-columns-desktop': columns.desktop,
        '--media-card-gutter': '1rem',
        ...(layout === 'masonry'
            ? { columnGap: 'var(--media-card-gutter)' }
            : layout === 'list'
                ? { rowGap: 'var(--media-card-gutter)' }
                : { gap: 'var(--media-card-gutter)' }),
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


                        <div className="mt-7 border-t border-border pt-6">
                            <div className="mb-4">
                                <h3 className="text-sm font-bold text-ink">{t('طراحی کارت‌ها')}</h3>
                                <p className="mt-1 text-xs leading-6 text-muted">{t('برای چیدمان انتخاب‌شده، ظاهر کارت آثار و هنرمندان را جداگانه انتخاب کنید.')}</p>
                            </div>
                            <div className="space-y-5">
                                {[{ key: 'artwork', label: 'کارت اثر هنری', labelEn: 'Artwork card' }, { key: 'artist', label: 'کارت هنرمند', labelEn: 'Artist card' }].map(({ key, label: faLabel, labelEn }) => (
                                    <fieldset key={key} className="min-w-0">
                                        <legend className="mb-2 text-xs font-bold text-ink">{locale === 'en' ? labelEn : t(faLabel)}</legend>
                                        <div className="grid grid-cols-3 gap-2">
                                            {cardDesignOptions.map((option) => (
                                                <CardDesignPreview key={option.value} type={key} layout={layout} design={option.value} selected={cardDesigns[key][layout] === option.value} onSelect={() => setCardDesign(key, layout, option.value)} locale={locale} t={t} />
                                            ))}
                                        </div>
                                    </fieldset>
                                ))}
                            </div>
                        </div>
                        <div className="mt-7 border-t border-border pt-6">
                            <div className="mb-4">
                                <h3 className="text-sm font-bold text-ink">{t('تعداد ستون‌ها')}</h3>
                                <p className="mt-1 text-xs leading-6 text-muted">{t('تعداد ستون‌ها را برای هر اندازه صفحه جداگانه انتخاب کنید.')}</p>
                            </div>
                            {layout === 'list' ? (
                                <div className="flex items-start gap-2 rounded-lg border border-border bg-surface-muted p-3 text-xs leading-5 text-muted">
                                    <List size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                                    <span>{t('تنظیم تعداد ستون‌ها فقط در چیدمان شبکه‌ای و آجری کاربرد دارد.')}</span>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                    {columnOptions.map(({ key, label: faLabel, labelEn, values }) => {
                                        const DeviceIcon = key === 'mobile' ? Smartphone : key === 'tablet' ? Tablet : Monitor;
                                        const selectedColumns = columns[key];
                                        return (
                                            <fieldset key={key} className="min-w-0 rounded-xl border border-border bg-paper p-3 transition-colors">
                                                <legend className="sr-only">{locale === 'en' ? labelEn : t(faLabel)}</legend>
                                                <div className="mb-3 flex items-center gap-2">
                                                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-surface-muted text-muted">
                                                        <DeviceIcon size={17} aria-hidden="true" />
                                                    </span>
                                                    <div className="min-w-0">
                                                        <p className="text-sm font-semibold text-ink">{locale === 'en' ? labelEn : t(faLabel)}</p>
                                                        <p className="text-[10px] text-muted">{key === 'mobile' ? '≤ 767px' : key === 'tablet' ? '768–1023px' : '≥ 1024px'}</p>
                                                    </div>
                                                </div>
                                                <div className="mb-3 flex h-12 items-stretch justify-center gap-1 rounded-md border border-border bg-canvas p-1.5" aria-hidden="true">
                                                    {Array.from({ length: selectedColumns }, (_, index) => (
                                                        <span
                                                            key={index}
                                                            className="min-w-0 flex-1 rounded-sm"
                                                            style={{
                                                                backgroundColor: 'var(--rd-action)',
                                                                border: '1px solid var(--rd-action-hover)',
                                                                boxShadow: 'inset 0 0 0 1px color-mix(in srgb, var(--rd-surface) 18%, transparent)',
                                                            }}
                                                        />
                                                    ))}
                                                </div>
                                                <div className="grid grid-cols-2 gap-1 rounded-lg bg-surface-muted p-1" role="group" aria-label={locale === 'en' ? labelEn : t(faLabel)}>
                                                    {values.map((value) => (
                                                        <button key={value} type="button" aria-pressed={selectedColumns === value} onClick={() => setColumn(key, value)} className={cn('min-h-9 rounded-md px-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus', selectedColumns === value ? 'bg-paper text-terracotta-strong shadow-sm ring-1 ring-border' : 'text-muted hover:bg-paper/70 hover:text-ink')}>
                                                            {value} <span className="text-[10px] font-normal">{t('ستون')}</span>
                                                        </button>
                                                    ))}
                                                </div>
                                            </fieldset>
                                        );
                                    })}
                                </div>
                            )}
                        </div>


                        <div className="mt-7 border-t border-border pt-6">
                            <div className="mb-4">
                                <h3 className="text-sm font-bold text-ink">{t('نمایش جزئیات کارت‌ها')}</h3>
                                <p className="mt-1 text-xs leading-6 text-muted">{t('جزئیات دلخواه را در همه چیدمان‌ها روشن یا خاموش کنید. اگر همه گزینه‌ها خاموش باشند، فقط تصویر نمایش داده می‌شود.')}</p>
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
            <div data-media-layout={layout} className={layoutClass} style={gridStyle}>
                {items.map((child, index) => {
                    const componentName = child?.type?.displayName ?? child?.type?.name;
                    const cardType = componentName === 'ArtworkCard' ? 'artwork' : componentName === 'ArtistCard' ? 'artist' : null;
                    const content = child && typeof child === 'object' && typeof child.type === 'function'
                        ? cloneElement(child, { mediaLayout: layout, mediaDetails: details, ...(cardType ? { mediaDesign: cardDesigns[cardType][layout] } : {}) })
                        : child;
                    return <div key={child?.key ?? index} className={layout === 'masonry' ? 'block w-full break-inside-avoid' : layout === 'list' ? 'w-full min-w-0' : 'h-full min-w-0'} style={layout === 'masonry' ? { marginBottom: 'var(--media-card-gutter)' } : undefined}>{content}</div>;
                })}
            </div>
        </section>
    );
}
