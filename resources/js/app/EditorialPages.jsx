import { useLanguage } from '../shared/i18n';
import { useQuery } from '@tanstack/react-query';
import axios from '../shared/api/httpClient';
import { Link, useParams } from 'react-router-dom';
import { ArtworkCard } from '../features/artworks';
import { EmptyState, ErrorState, PageHeader, Container, MediaCollection } from '../shared/ui';
import { CollectionCardSkeleton, CollectionDetailSkeleton } from '../features/collections';
import { localizedValue } from '../utils/localizedContent';

export function CollectionIndexPage() {
    const { t, locale } = useLanguage();
    const collectionsQuery = useQuery({
        queryKey: ['collections'],
        queryFn: async ({ signal }) => {
            const { data } = await axios.get('/api/v1/collections', { signal });
            return data.data ?? [];
        },
        staleTime: 60_000,
    });
    const items = collectionsQuery.data ?? [];

    return <div className="w-full min-h-[65vh]">
        <PageHeader title={t("public.featuredCollections")} description={t('collections.pageDescription')} />
        <Container as="section" width="wide">
            {collectionsQuery.isError ? <ErrorState title={t("public.couldNotLoadCollections")} description={t("public.pleaseTryAgain")} onRetry={() => collectionsQuery.refetch()} /> : collectionsQuery.isPending ? <CollectionCardSkeleton count={6} /> : items.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map((item) => <Link key={item.id} to={'/collections/' + item.slug} className="group border-y border-border bg-transparent px-1 py-7 transition-colors hover:border-terracotta sm:px-2"><p className="text-xs text-terracotta-strong">{item.artwork_count} {locale === 'en' ? 'selected artworks' : 'اثر منتخب'}</p><h2 className="mt-3 text-2xl font-black tracking-tight group-hover:text-terracotta-strong">{localizedValue(item, 'title', locale)}</h2><p className="mt-3 line-clamp-4 text-sm leading-7 text-muted">{localizedValue(item, 'intro', locale) || t('home.collectionFallback')}</p><span className="mt-6 inline-flex min-h-10 items-center text-sm font-bold underline underline-offset-4">{t("public.viewCollection")}</span></Link>)}</div> : <EmptyState title={t("public.noCollectionsHaveBeenPublishedYet")} description={t("public.featuredCollectionsWillAppearHereOnceTheyAreRea")} />}
        </Container>
    </div>;
}
export function CollectionDetailPage() {
    const { t, locale } = useLanguage();
    const { slug } = useParams();
    const collectionQuery = useQuery({
        queryKey: ['collection', slug],
        queryFn: async ({ signal }) => {
            const { data } = await axios.get('/api/v1/collections/' + encodeURIComponent(slug), { signal });
            return data.data;
        },
        enabled: Boolean(slug),
        staleTime: 60_000,
    });
    const item = collectionQuery.data ?? null;

    if (collectionQuery.isPending) return <CollectionDetailSkeleton />;
    if (collectionQuery.isError || !item) return <Container as="section" width="wide"><ErrorState title={t("public.thisCollectionIsUnavailable")} description={t("public.itMayHaveBeenUnpublishedOrItsAddressMayHaveCh")} onRetry={() => collectionQuery.refetch()} /><Link className="mt-5 inline-block text-sm font-bold underline" to="/collections">{t("public.backToCollections")}</Link></Container>;

    return <div className="w-full min-h-[65vh]">
        <PageHeader title={localizedValue(item, 'title', locale)} description={localizedValue(item, 'intro', locale)} />
        <Container as="section" width="wide">
            {item.artworks?.length ? <MediaCollection gridClassName="grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" masonryClassName="gap-5 lg:columns-3" listClassName="gap-4" label={t('collections.artworksInCollection')}>{item.artworks.map((artwork) => <ArtworkCard key={artwork.id} artwork={artwork} />)}</MediaCollection> : <EmptyState title={t("public.noArtworksInThisCollection")} />}
        </Container>
    </div>;
}

