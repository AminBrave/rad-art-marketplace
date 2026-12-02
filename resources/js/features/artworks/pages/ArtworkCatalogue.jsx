import { forwardRef, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useHorizontalOverflow, useScrollOverflow, useStickyOnScroll } from '../../../shared/hooks';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { fetchArtworkFilters, fetchArtworks } from '../api/artworks';
import { artworkKeys } from '../model/queryKeys';
import { useLanguage } from '../../../shared/i18n';
import { localizedValue } from '../../../utils/localizedContent';
import { scrollToElement } from '../../../utils/scroll';
import { cn } from '../../../lib/utils';
import { ArtworkCard } from '../components/ArtworkCard';
import {
    Badge,
    Button,
    Container,
    Dialog,
    DialogClose,
    DialogContent,
    DialogTitle,
    EmptyState,
    ErrorState,
    Heading,
    NativeSelect,
    PageHeader,
    SearchField,
    Separator,
    Text,
} from '../../../shared/ui';
import { ArtworkCardSkeleton } from '../components/skeletons';

const emptyFilters = { mediums: [], availability: [], sorts: [] };
const defaultFilterValues = { q: '', category: '', medium: '', availability: '', sort: 'newest' };
const gridClass = 'mt-6 grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3 xl:grid-cols-4';

const fadeEdges = {
    top: 'inset-x-0 top-0 h-8 bg-linear-to-b',
    bottom: 'inset-x-0 bottom-0 h-8 bg-linear-to-t',
    start: 'inset-y-0 start-0 w-8 ltr:bg-linear-to-r rtl:bg-linear-to-l',
    end: 'inset-y-0 end-0 w-8 ltr:bg-linear-to-l rtl:bg-linear-to-r',
};

/** Overflow hint: fades content at a scroll edge while more content exists beyond it. */
function ScrollFade({ edge, visible, tone = 'canvas', testId, className }) {
    return (
        <span
            data-testid={testId}
            aria-hidden="true"
            className={cn('pointer-events-none absolute z-10 to-transparent transition-opacity duration-200', tone === 'paper' ? 'from-paper' : 'from-canvas', fadeEdges[edge], visible ? 'opacity-100' : 'opacity-0', className)}
        />
    );
}

/** One labelled native select; replaces four copy-pasted blocks. */
function FilterSelect({ id, label, ariaLabel = label, value, onChange, children }) {
    return (
        <div className="grid gap-2 border-t border-divider-section pt-4">
            <label className="rd-type-label text-ink" htmlFor={id}>{label}</label>
            <NativeSelect id={id} value={value} onChange={(event) => onChange(event.target.value)} aria-label={ariaLabel}>{children}</NativeSelect>
        </div>
    );
}

function ArtworkFilterControls({
    values,
    categories,
    filters,
    filtersLoading,
    filtersError,
    onChange,
    searchValue,
    onSearchChange,
    onSearch,
    idPrefix,
}) {
    const { t, locale } = useLanguage();
    const sortOptions = filters.sorts?.length
        ? filters.sorts
        : [{ value: 'newest', label: t('جدیدترین') }];
    const optionLabel = (item) => (locale === 'en' ? (item.label_en || item.label) : item.label);
    const id = (name) => `${idPrefix}-artwork-filter-${name}`;

    return (
        <div className="grid gap-5">
            <div className="grid gap-2">
                <Heading as="h3" size="xs" className="text-terracotta-strong">{t('جست‌وجوی هدفمند')}</Heading>
                <SearchField
                    value={searchValue}
                    onChange={onSearchChange}
                    onSearch={onSearch}
                    label={t('جست‌وجو در آثار و هنرمندان')}
                    placeholder={t('عنوان، توضیحات، تکنیک یا نام هنرمند…')}
                    className={idPrefix === 'desktop' ? 'sm:flex-col' : ''}
                />
            </div>

            <FilterSelect id={id('category')} label={t('دسته‌بندی')} ariaLabel={t('فیلتر دسته‌بندی')} value={values.category} onChange={(category) => onChange({ category })}>
                <option value="">{t('همه دسته‌ها')}</option>
                {categories.map((item) => <option key={item.id} value={item.slug}>{localizedValue(item, 'name', locale)}</option>)}
            </FilterSelect>

            <FilterSelect id={id('medium')} label={t('تکنیک و مواد')} ariaLabel={t('فیلتر تکنیک و مواد')} value={values.medium} onChange={(medium) => onChange({ medium })}>
                <option value="">{t('همه تکنیک‌ها')}</option>
                {(filters.mediums ?? []).map((item) => <option key={item} value={item}>{t(item)}</option>)}
            </FilterSelect>

            <FilterSelect id={id('availability')} label={t('وضعیت اثر')} ariaLabel={t('فیلتر وضعیت اثر')} value={values.availability} onChange={(availability) => onChange({ availability })}>
                <option value="">{t('همه وضعیت‌ها')}</option>
                {(filters.availability ?? []).map((item) => <option key={item.value} value={item.value}>{optionLabel(item)}</option>)}
            </FilterSelect>

            <FilterSelect id={id('sort')} label={t('مرتب‌سازی آثار')} value={values.sort} onChange={(sort) => onChange({ sort })}>
                {sortOptions.map((item) => <option key={item.value} value={item.value}>{optionLabel(item)}</option>)}
            </FilterSelect>

            {filtersError && <Text role="status" size="xs" color="muted">{t('برخی گزینه‌های فیلتر بارگذاری نشدند؛ می‌توانید با جست‌وجو و دسته‌بندی ادامه دهید.')}</Text>}
            {filtersLoading && <Text role="status" size="xs" color="muted">{t('در حال آماده‌سازی گزینه‌های فیلتر…')}</Text>}
        </div>
    );
}

/** Removable chips for every active filter, in a horizontally scrollable strip. */
function ArtworkActiveFilterChips({ activeFilterCount, search, category, medium, availability, sort, categories, filters, onRemove }) {
    const { t, locale } = useLanguage();
    const scrollRef = useRef(null);
    const labelKey = locale === 'en' ? 'label_en' : 'label';
    const visibleFades = useHorizontalOverflow(scrollRef, {
        enabled: activeFilterCount > 0,
        direction: locale !== 'en' ? 'rtl' : 'ltr',
        contentKey: [activeFilterCount, search, category, medium, availability, sort].join('|'),
    });

    if (activeFilterCount === 0) return null;

    const chips = [
        search && { key: 'q', label: search, reset: { q: '' } },
        category && { key: 'category', label: localizedValue(categories.find((item) => item.slug === category), 'name', locale) || category, reset: { category: '' } },
        medium && { key: 'medium', label: medium, reset: { medium: '' } },
        availability && { key: 'availability', label: filters.availability?.find((item) => item.value === availability)?.[labelKey] ?? availability, reset: { availability: '' } },
        sort !== 'newest' && { key: 'sort', label: filters.sorts?.find((item) => item.value === sort)?.[labelKey] ?? sort, reset: { sort: 'newest' } },
    ].filter(Boolean);

    return (
        <div className="relative min-w-0" role="group" aria-label={t('معیارهای فعال')}>
            <div ref={scrollRef} className="flex min-w-0 items-center gap-2 overflow-x-auto overscroll-x-contain whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <Text as="span" size="xs" color="muted" className="shrink-0 font-bold">{t('انتخاب شما:')}</Text>
                {chips.map((chip) => (
                    <Button key={chip.key} variant="secondary" size="sm" onClick={() => onRemove(chip.reset)} className="min-h-8 hover:border-terracotta">
                        {chip.label}<X size={12} aria-hidden="true" />
                    </Button>
                ))}
            </div>
            <ScrollFade edge="start" visible={visibleFades.start} />
            <ScrollFade edge="end" visible={visibleFades.end} />
        </div>
    );
}

/** The result count, active-filter strip and mobile filter trigger; used inline and in the sticky toolbar. */
const ResultsBar = forwardRef(function ResultsBar({ loading, total, activeFilterCount, chips, onOpenFilters, className }, ref) {
    const { t, locale } = useLanguage();
    const numberLocale = locale === 'fa' ? 'fa-IR' : 'en-US';
    return (
        <div ref={ref} className={cn('flex min-w-0 items-center gap-3', className)}>
            <p aria-live="polite" className="rd-type-label shrink-0 whitespace-nowrap">
                {loading ? t('در حال دریافت آثار…') : total.toLocaleString(numberLocale) + ' ' + t('اثر')}
            </p>
            <Separator orientation="vertical" className="h-6" />
            <div className="min-w-0 flex-1">
                {activeFilterCount > 0 ? chips : <Text size="xs" color="muted" className="truncate">{t('نمایش آثار عمومی و تأییدشده')}</Text>}
            </div>
            <Separator orientation="vertical" className="h-6 lg:hidden" />
            <Button variant="secondary" size="sm" onClick={onOpenFilters} aria-haspopup="dialog" className="shrink-0 lg:hidden">
                <SlidersHorizontal size={15} aria-hidden="true" />
                {t('فیلترها')}
                {activeFilterCount > 0 && <Badge className="ms-1 min-w-5 justify-center px-1.5 py-0.5 tabular-nums">{activeFilterCount.toLocaleString(numberLocale)}</Badge>}
            </Button>
        </div>
    );
});

export default function ArtworkCatalogue() {
    const { t, locale } = useLanguage();
    const [params, setParams] = useSearchParams();
    const search = params.get('q') ?? '';
    const category = params.get('category') ?? '';
    const medium = params.get('medium') ?? '';
    const availability = params.get('availability') ?? '';
    const sort = params.get('sort') ?? 'newest';
    const currentFilters = { q: search, category, medium, availability, sort };
    const [searchInput, setSearchInput] = useState(search);
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
    const [draftFilters, setDraftFilters] = useState(currentFilters);
    const loadMoreRef = useRef(null);
    const filterSummaryEndRef = useRef(null);
    const archiveSectionRef = useRef(null);
    const sidebarScrollRef = useRef(null);
    const stickyToolbarRef = useRef(null);
    const [stickyToolbarHeight, setStickyToolbarHeight] = useState(0);
    const mobileFilterScrollRef = useRef(null);
    const [viewportHeight, setViewportHeight] = useState(() => (typeof window === 'undefined' ? 0 : window.innerHeight));
    const [bottomNavigationInset, setBottomNavigationInset] = useState(0);
    const {
        enabled: stickyToolbarEnabled,
        visible: stickyToolbarVisible,
        headerOffset: stickyToolbarTop,
        suppressDirectionFor,
    } = useStickyOnScroll({ activationRef: filterSummaryEndRef, direction: 'up' });

    const scrollToArchiveStart = () => scrollToElement(archiveSectionRef.current, {
        behavior: 'smooth',
        offset: 12,
        onBeforeScroll: () => suppressDirectionFor(1500),
    });

    useLayoutEffect(() => {
        const toolbar = stickyToolbarRef.current;
        if (!stickyToolbarEnabled || !toolbar) {
            setStickyToolbarHeight(0);
            return undefined;
        }

        const measureToolbar = () => {
            const height = toolbar.getBoundingClientRect().height;
            setStickyToolbarHeight((current) => (
                Math.abs(current - height) > 1 ? height : current
            ));
        };

        measureToolbar();
        const observer = typeof window.ResizeObserver === 'function'
            ? new window.ResizeObserver(measureToolbar)
            : null;
        observer?.observe(toolbar);
        window.addEventListener('resize', measureToolbar);
        window.visualViewport?.addEventListener('resize', measureToolbar);

        return () => {
            observer?.disconnect();
            window.removeEventListener('resize', measureToolbar);
            window.visualViewport?.removeEventListener('resize', measureToolbar);
        };
    }, [stickyToolbarEnabled]);

    useLayoutEffect(() => {
        const navigation = document.querySelector(
            '[data-testid="public-bottom-navigation"], [data-testid="authenticated-bottom-navigation"]',
        );

        const updateAvailableViewport = () => {
            const height = document.documentElement.clientHeight || window.innerHeight;
            setViewportHeight((current) => (Math.abs(current - height) > 1 ? height : current));

            if (!navigation) {
                setBottomNavigationInset(0);
                return;
            }

            const rect = navigation.getBoundingClientRect();
            const inset = rect.top < height && rect.bottom > 0
                ? Math.max(0, height - Math.max(0, rect.top))
                : 0;
            setBottomNavigationInset((current) => (
                Math.abs(current - inset) > 1 ? inset : current
            ));
        };

        updateAvailableViewport();
        const observer = typeof window.ResizeObserver === 'function' && navigation
            ? new window.ResizeObserver(updateAvailableViewport)
            : null;
        observer?.observe(navigation);
        window.addEventListener('resize', updateAvailableViewport);
        window.addEventListener('scroll', updateAvailableViewport, { passive: true });
        window.visualViewport?.addEventListener('resize', updateAvailableViewport);

        return () => {
            observer?.disconnect();
            window.removeEventListener('resize', updateAvailableViewport);
            window.removeEventListener('scroll', updateAvailableViewport);
            window.visualViewport?.removeEventListener('resize', updateAvailableViewport);
        };
    }, []);

    useEffect(() => setSearchInput(search), [search]);

    const filtersQuery = useQuery({
        queryKey: artworkKeys.filters(),
        queryFn: ({ signal }) => fetchArtworkFilters({ signal }),
        staleTime: 5 * 60_000,
    });

    const artworksQuery = useInfiniteQuery({
        queryKey: artworkKeys.list({ search, category, medium, availability, sort }),
        initialPageParam: 1,
        queryFn: ({ signal, pageParam }) => fetchArtworks({
            params: {
                q: search || undefined,
                category: category || undefined,
                medium: medium || undefined,
                availability: availability || undefined,
                sort: sort === 'newest' ? undefined : sort,
                page: pageParam,
            },
            signal,
        }),
        getNextPageParam: (lastPage) => (
            lastPage.current_page < lastPage.last_page ? lastPage.current_page + 1 : undefined
        ),
        staleTime: 30_000,
    });

    const categories = filtersQuery.data?.categories ?? [];
    const filters = filtersQuery.data?.filters ?? emptyFilters;
    const artworkPages = artworksQuery.data?.pages ?? [];
    const artworks = artworkPages.flatMap((pageData) => pageData.data ?? []);
    const latestPage = artworkPages[artworkPages.length - 1];
    const meta = {
        current_page: latestPage?.current_page ?? 1,
        last_page: latestPage?.last_page ?? 1,
        total: latestPage?.total ?? 0,
    };
    const loading = artworksQuery.isPending;
    const error = artworksQuery.isError && !artworksQuery.data;
    const loadingMore = artworksQuery.isFetchingNextPage;
    const filtersLoading = filtersQuery.isPending;
    const filtersError = filtersQuery.isError;

    const activeFilterCount = useMemo(
        () => [search, category, medium, availability, sort !== 'newest' ? sort : ''].filter(Boolean).length,
        [search, category, medium, availability, sort],
    );
    const stickyToolbarHeightForLayout = stickyToolbarVisible ? stickyToolbarHeight : 0;
    const sidebarFades = useScrollOverflow(sidebarScrollRef, {
        axis: 'vertical',
        contentKey: [activeFilterCount, viewportHeight, stickyToolbarHeight, stickyToolbarVisible, bottomNavigationInset, filtersLoading, filtersError].join('|'),
    });
    const mobileFilterFades = useScrollOverflow(mobileFilterScrollRef, {
        axis: 'vertical',
        enabled: mobileFiltersOpen,
        contentKey: [filtersLoading, filtersError].join('|'),
    });

    const updateFilters = (changes) => {
        suppressDirectionFor(1500);
        const next = { ...currentFilters, ...changes };
        const query = {};
        if (next.q) query.q = next.q;
        if (next.category) query.category = next.category;
        if (next.medium) query.medium = next.medium;
        if (next.availability) query.availability = next.availability;
        if (next.sort && next.sort !== 'newest') query.sort = next.sort;
        setParams(query);
        scrollToArchiveStart();
    };

    const submitSearch = (value) => updateFilters({ q: value.trim() });
    const clearFilters = () => {
        suppressDirectionFor(1500);
        setSearchInput('');
        setDraftFilters(defaultFilterValues);
        setParams({});
        scrollToArchiveStart();
    };

    const openMobileFilters = () => {
        setDraftFilters(currentFilters);
        setSearchInput(search);
        setMobileFiltersOpen(true);
    };

    const applyMobileFilters = () => {
        const nextFilters = { ...draftFilters, q: draftFilters.q.trim() };
        setSearchInput(nextFilters.q);
        updateFilters(nextFilters);
        setMobileFiltersOpen(false);
    };

    const { hasNextPage, fetchNextPage } = artworksQuery;

    useEffect(() => {
        const sentinel = loadMoreRef.current;
        if (!sentinel || !hasNextPage || loadingMore || error) return undefined;
        if (typeof window.IntersectionObserver !== 'function') return undefined;

        const observer = new window.IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                fetchNextPage();
            }
        }, { rootMargin: '640px 0px' });

        observer.observe(sentinel);
        return () => observer.disconnect();
    }, [hasNextPage, fetchNextPage, loadingMore, error]);

    const filterControlProps = {
        categories,
        filters,
        filtersLoading,
        filtersError,
    };

    const chips = (
        <ArtworkActiveFilterChips
            activeFilterCount={activeFilterCount}
            search={search}
            category={category}
            medium={medium}
            availability={availability}
            sort={sort}
            categories={categories}
            filters={filters}
            onRemove={updateFilters}
        />
    );
    const resultsBarProps = { loading, total: meta.total, activeFilterCount, chips, onOpenFilters: openMobileFilters };

    return (
        <div className="w-full min-w-0 min-h-[65vh] py-10 lg:py-14">
            <Container width="wide">
                <PageHeader
                    eyebrow={t('آرشیو عمومی راد آرت')}
                    title={t('گالری آثار')}
                    description={t('در میان آثار تأییدشده هنرمندان جست‌وجو کنید؛ بر اساس دسته، تکنیک و وضعیت اثر مسیر کشف خود را دقیق‌تر کنید.')}
                />

                <div className="mt-8 grid min-w-0 gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-9">
                    <div
                        className="relative hidden min-w-0 lg:sticky lg:block lg:self-start"
                        style={{
                            top: stickyToolbarTop + 16 + (stickyToolbarVisible ? stickyToolbarHeight : 0),
                            transition: 'top 200ms cubic-bezier(0.4, 0, 0.2, 1)',
                        }}
                    >
                        <aside
                            ref={sidebarScrollRef}
                            data-testid="artwork-filter-sidebar"
                            tabIndex={0}
                            style={{
                                maxHeight: `max(0px, ${viewportHeight}px - ${stickyToolbarTop}px - ${stickyToolbarHeightForLayout}px - ${bottomNavigationInset}px - 32px)`,
                                transition: 'max-height 200ms cubic-bezier(0.4, 0, 0.2, 1)',
                            }}
                            className="min-w-0 overscroll-y-contain overflow-y-auto pe-3"
                            aria-label={t('فیلتر و مرتب‌سازی آثار')}
                        >
                            <div className="flex items-center justify-between gap-3 border-b border-ink pb-4">
                                <Heading as="h2" size="md">{t('فیلتر و مرتب‌سازی آثار')}</Heading>
                                {activeFilterCount > 0 && (
                                    <Button variant="ghost" size="sm" onClick={clearFilters} className="px-1 text-terracotta-strong">{t('پاک‌کردن فیلترها')}</Button>
                                )}
                            </div>
                            <div className="pt-5">
                                <ArtworkFilterControls
                                    {...filterControlProps}
                                    values={currentFilters}
                                    idPrefix="desktop"
                                    searchValue={searchInput}
                                    onSearchChange={(event) => setSearchInput(event.target.value)}
                                    onSearch={submitSearch}
                                    onChange={updateFilters}
                                />
                            </div>
                        </aside>
                        <ScrollFade edge="top" visible={sidebarFades.start} testId="artwork-sidebar-fade-top" />
                        <ScrollFade edge="bottom" visible={sidebarFades.end} testId="artwork-sidebar-fade-bottom" />
                    </div>

                    <div className="min-w-0">
                        <ResultsBar ref={archiveSectionRef} className="border-b border-ink pb-4" {...resultsBarProps} />
                        <div ref={filterSummaryEndRef} className="h-px w-full" aria-hidden="true" />

                        {loading ? (
                            <div className={gridClass}>{[0, 1, 2, 3, 4, 5].map((item) => <ArtworkCardSkeleton key={item} />)}</div>
                        ) : error ? (
                            <ErrorState className="mt-8" title={t('دریافت گالری با خطا روبه‌رو شد')} description={t('اتصال را بررسی کنید و دوباره تلاش کنید.')} onRetry={() => artworksQuery.refetch()} />
                        ) : artworks.length ? (
                            <div className={gridClass}>{artworks.map((artwork) => <ArtworkCard key={artwork.id} artwork={artwork} />)}</div>
                        ) : (
                            <div className="mt-8">
                                <EmptyState title={t('اثری با این مشخصات پیدا نشد')} description={t('عبارت جست‌وجو یا گزینه‌های فیلتر را تغییر دهید.')} />
                                {activeFilterCount > 0 && (
                                    <div className="mt-4 flex justify-center">
                                        <Button variant="outline" onClick={clearFilters}>{t('پاک‌کردن فیلترها')}</Button>
                                    </div>
                                )}
                            </div>
                        )}

                        {!loading && !error && artworks.length > 0 && (
                            <div className="mt-10 flex min-h-16 flex-col items-center justify-center gap-3 border-t border-border pt-6" aria-live="polite">
                                {artworksQuery.isFetchNextPageError && <Text role="alert" size="sm" color="danger">{t('دریافت آثار بیشتر انجام نشد.')}</Text>}
                                {artworksQuery.hasNextPage ? (
                                    <>
                                        <span ref={loadMoreRef} className="h-px w-full" aria-hidden="true" />
                                        <Button variant="outline" disabled={loadingMore} onClick={() => artworksQuery.fetchNextPage()}>
                                            {loadingMore ? t('در حال دریافت آثار…') : t('بارگذاری آثار بیشتر')}
                                        </Button>
                                    </>
                                ) : (
                                    <Text size="xs" color="muted">
                                        {locale === 'fa' ? 'همه ' + meta.total.toLocaleString('fa-IR') + ' اثر نمایش داده شدند.' : 'All ' + meta.total.toLocaleString('en-US') + ' artworks are displayed.'}
                                    </Text>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </Container>

            {stickyToolbarEnabled && (
                <div
                    ref={stickyToolbarRef}
                    aria-hidden={!stickyToolbarVisible}
                    style={{ top: stickyToolbarTop }}
                    className={cn(
                        'fixed inset-x-0 z-40 border-b border-divider-section bg-canvas/95 text-ink shadow-soft backdrop-blur transition-[transform,opacity,visibility] duration-200 motion-reduce:transition-none',
                        stickyToolbarVisible ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-full opacity-0 pointer-events-none',
                    )}
                >
                    <Container width="wide">
                        <ResultsBar className="py-3" {...resultsBarProps} />
                    </Container>
                </div>
            )}

            <Dialog open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
                <DialogContent
                    placement="center"
                    className="flex h-[min(88dvh,48rem)] min-h-0 flex-col gap-0 overflow-hidden p-0"
                    aria-label={t('فیلتر و مرتب‌سازی آثار')}
                >
                    <div className="flex shrink-0 items-start justify-between gap-4 border-b border-divider-section p-5">
                        <DialogTitle className="text-lg">{t('فیلترها')}</DialogTitle>
                        <DialogClose asChild>
                            <Button variant="ghost" size="icon" aria-label={t('بستن')}><X size={18} aria-hidden="true" /></Button>
                        </DialogClose>
                    </div>
                    <div className="relative min-h-0 flex-1 overflow-hidden">
                        <div
                            ref={mobileFilterScrollRef}
                            data-testid="mobile-artwork-filter-scroll"
                            className="absolute inset-0 touch-pan-y overflow-x-hidden overflow-y-auto overscroll-y-contain p-5"
                        >
                            <ArtworkFilterControls
                                {...filterControlProps}
                                values={draftFilters}
                                idPrefix="mobile"
                                searchValue={draftFilters.q}
                                onSearchChange={(event) => setDraftFilters((current) => ({ ...current, q: event.target.value }))}
                                onSearch={(value) => setDraftFilters((current) => ({ ...current, q: value.trim() }))}
                                onChange={(changes) => setDraftFilters((current) => ({ ...current, ...changes }))}
                            />
                        </div>
                        <ScrollFade edge="top" tone="paper" visible={mobileFilterFades.start} testId="mobile-artwork-filter-fade-top" className="z-30" />
                        <ScrollFade edge="bottom" tone="paper" visible={mobileFilterFades.end} testId="mobile-artwork-filter-fade-bottom" className="z-20" />
                    </div>
                    <div className="sticky bottom-0 flex shrink-0 items-center gap-3 border-t border-divider-section bg-paper p-4">
                        <Button variant="ghost" onClick={() => setDraftFilters(defaultFilterValues)} className="flex-1">{t('بازنشانی')}</Button>
                        <Button onClick={applyMobileFilters} className="flex-[1.4]">{t('اعمال فیلترها')}</Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
