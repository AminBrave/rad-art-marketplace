import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchArtists } from '../api/artists';
import { artistKeys } from '../model/queryKeys';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../../../shared/i18n';
import { ArtistCard } from '../components/ArtistCard';
import { ArtistCardSkeleton } from '../components/skeletons';
import { Band, Breadcrumbs, Container, EmptyState, ErrorState, PageHero, Pagination, SearchField, SectionHeader, Text } from '../../../shared/ui';

const gridClass = 'mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3';

export default function ArtistDirectoryPage() {
    const { t, locale } = useLanguage();
    const [params, setParams] = useSearchParams();
    const query = params.get('q') ?? '';
    const page = Math.max(1, Number.parseInt(params.get('page') ?? '1', 10) || 1);
    const [input, setInput] = useState(query);

    useEffect(() => setInput(query), [query]);

    const artistsQuery = useQuery({
        queryKey: artistKeys.directory({ query, page }),
        queryFn: ({ signal }) => fetchArtists({ query, page, signal }),
        placeholderData: (previousData) => previousData,
        staleTime: 30_000,
    });

    const artists = artistsQuery.data?.data ?? [];
    const lastPage = artistsQuery.data?.last_page ?? 1;
    const total = artistsQuery.data?.total ?? 0;
    const loading = artistsQuery.isPending;
    const error = artistsQuery.isError;

    const updatePage = (nextPage) => {
        const next = {};
        if (query) next.q = query;
        if (nextPage > 1) next.page = String(nextPage);
        setParams(next);
    };
    const submitSearch = (value) => setParams(value.trim() ? { q: value.trim() } : {});

    return (
        <div className="w-full min-w-0 min-h-[65vh] pb-16 pt-8 sm:pt-12">
            <Container width="wide">
                <Breadcrumbs items={[{ label: t('خانه'), to: '/' }, { label: t('هنرمندان') }]} />
            </Container>

            <PageHero
                className="mt-6"
                titleSize="display"
                eyebrow={t('جامعه خلاق راد آرت')}
                title={t('هنرمند را کشف کنید.')}
                description={t('با هنرمندان مستقل آشنا شوید؛ از نگاه و مسیر هنری آن‌ها بخوانید و مجموعه آثار تأییدشده‌شان را ببینید.')}
            >
                <SearchField value={input} onChange={(event) => setInput(event.target.value)} onSearch={submitSearch} label={t('جست‌وجوی هنرمند')} placeholder={t('نام هنرمند یا شهر…')} />
            </PageHero>

            <Band space="sm" aria-labelledby="artist-directory-heading">
                <SectionHeader
                    id="artist-directory-heading"
                    eyebrow={t('جامعه هنرمندان')}
                    title={query ? t('نتایج جست‌وجو') : t('چهره‌های خلاق')}
                    actions={(
                        <Text size="xs" color="muted" aria-live="polite">
                            {loading ? t('در حال دریافت هنرمندان…') : total.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US') + ' ' + t('هنرمند')}
                            {artistsQuery.isFetching && !loading ? ' · ' + t('به‌روزرسانی…') : ''}
                        </Text>
                    )}
                />

                {loading ? (
                    <div className={gridClass}>{[0, 1, 2, 3, 4, 5].map((item) => <ArtistCardSkeleton key={item} />)}</div>
                ) : error ? (
                    <ErrorState className="mt-8" title={t('دریافت فهرست هنرمندان ممکن نشد')} description={t('لطفاً دوباره تلاش کنید.')} onRetry={() => artistsQuery.refetch()} />
                ) : artists.length ? (
                    <div className={gridClass}>{artists.map((artist) => <ArtistCard key={artist.id} artist={artist} />)}</div>
                ) : (
                    <EmptyState className="mt-8" title={t('هنرمندی پیدا نشد')} description={t('نام یا شهر دیگری را جست‌وجو کنید.')} />
                )}

                {!loading && !error && lastPage > 1 && (
                    <Pagination className="mt-10" label={t('صفحه‌بندی هنرمندان')} currentPage={page} lastPage={lastPage} onPageChange={updatePage} />
                )}
            </Band>
        </div>
    );
}
