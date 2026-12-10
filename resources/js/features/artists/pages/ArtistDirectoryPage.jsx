import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchArtists } from '../api/artists';
import { artistKeys } from '../model/queryKeys';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../../../shared/i18n';
import { ArtistCard } from '../components/ArtistCard';
import { MediaCollection } from '../../../shared/ui';
import { EmptyState, ErrorState, SearchField, SectionHeader, Button, Container, PageHeader } from '../../../shared/ui';
import { ArtistCardSkeleton } from '../components/skeletons';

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
    const meta = {
        current_page: artistsQuery.data?.current_page ?? page,
        last_page: artistsQuery.data?.last_page ?? 1,
        total: artistsQuery.data?.total ?? 0,
    };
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
        <div className="w-full min-w-0 min-h-[65vh] ">
            <PageHeader
                title={t("artists.discover-an-artist")}
                description={t("artists.meet-independent-artists-explore-their-perspectives-and")}
            />
            <Container as="section" width="wide">
                <div className="max-w-2xl">
                    <SearchField value={input} onChange={(event) => setInput(event.target.value)} onSearch={submitSearch} label={t("artists.search-artists")} placeholder={t("artists.artist-name-or-city")} />
                </div>
            </Container>

            <Container as="section" width="wide" aria-labelledby="artist-directory-heading">
                <SectionHeader
                    id="artist-directory-heading"
                    title={query ? t('artists.search-results') : t('artists.creative-voices')}
                    actions={<p className="text-xs text-muted" aria-live="polite">{loading ? t('artists.loading-artists') : meta.total.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US') + ' ' + t('artists.artist')}{artistsQuery.isFetching && !loading ? ' · ' + t('artists.updating') : ''}</p>}
                />

                {loading ? (
                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[0, 1, 2, 3, 4, 5].map((item) => <ArtistCardSkeleton key={item} />)}</div>
                ) : error ? (
                    <ErrorState className="mt-8" title={t("artists.could-not-load-artists")} description={t("artists.please-try-again")} onRetry={() => artistsQuery.refetch()} />
                ) : artists.length ? (
                    <MediaCollection className="mt-6" gridClassName="grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" masonryClassName="gap-4 lg:columns-3" listClassName="gap-3" label={t('artists.directoryTitle')}>{artists.map((artist) => <ArtistCard key={artist.id} artist={artist} />)}</MediaCollection>
                ) : (
                    <EmptyState className="mt-8" title={t("artists.no-artists-found")} description={t("artists.try-another-name-or-city")} />
                )}
            </Container>

            {!loading && !error && meta.last_page > 1 && (
                <Container as="nav" width="wide" className="rd-section flex items-center justify-center gap-4" aria-label={t("artists.artist-pagination")}>
                    <Button variant="outline" type="button" disabled={page <= 1} onClick={() => updatePage(page - 1)} className="min-h-11 border border-border px-5 py-2 text-sm font-semibold transition-colors hover:border-terracotta disabled:cursor-not-allowed disabled:opacity-40">{t("artists.previous")}</Button>
                    <span className="text-sm text-muted">{locale === 'fa' ? `صفحه ${meta.current_page.toLocaleString('fa-IR')} از ${meta.last_page.toLocaleString('fa-IR')}` : `Page ${meta.current_page.toLocaleString('en-US')} of ${meta.last_page.toLocaleString('en-US')}`}</span>
                    <Button variant="outline" type="button" disabled={page >= meta.last_page} onClick={() => updatePage(page + 1)} className="min-h-11 border border-border px-5 py-2 text-sm font-semibold transition-colors hover:border-terracotta disabled:cursor-not-allowed disabled:opacity-40">{t("artists.next")}</Button>
                </Container>
            )}
        </div>
    );
}
