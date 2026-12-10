import { useEffect, useMemo, useState } from 'react';
import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchArtistProfile, followArtist, unfollowArtist } from '../api/artists';
import { artistKeys } from '../model/queryKeys';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../../../shared/auth';
import { useLanguage } from '../../../shared/i18n';
import { ArtworkCard } from '../../artworks';
import { EmptyState, ErrorState, SectionHeader, Button, Container, PublicBreadcrumbs, MediaCollection } from '../../../shared/ui';
import { ArtistProfileSkeleton } from '../components/skeletons';
import { localizedValue } from '../../../utils/localizedContent';

export default function ArtistProfilePage() {
    const { slug } = useParams();
    const { user } = useAuth();
    const { t, locale } = useLanguage();
    const queryClient = useQueryClient();
    const [categoryFilter, setCategoryFilter] = useState('');

    const profileQuery = useInfiniteQuery({
        queryKey: artistKeys.profile(slug, user?.id),
        queryFn: ({ pageParam, signal }) => fetchArtistProfile({ slug, pageParam, signal }),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => (
            lastPage.artworks_pagination?.has_more
                ? lastPage.artworks_pagination.next_page
                : undefined
        ),
        enabled: Boolean(slug),
        staleTime: 60_000,
    });

    const pages = useMemo(() => profileQuery.data?.pages ?? [], [profileQuery.data?.pages]);
    const profile = pages[0] ?? null;
    const pagination = pages[pages.length - 1]?.artworks_pagination;
    const allArtworks = useMemo(() => {
        const unique = new Map();
        pages.forEach((page) => (page.artworks ?? []).forEach((artwork) => unique.set(artwork.id, artwork)));
        return [...unique.values()];
    }, [pages]);

    useEffect(() => setCategoryFilter(''), [slug]);

    useEffect(() => {
        if (!profile) return undefined;
        const previousTitle = document.title;
        const descriptionTag = document.querySelector('meta[name="description"]');
        const previousDescription = descriptionTag?.getAttribute('content');
        document.title = localizedValue(profile, 'display_name', locale) + (locale === 'fa' ? ' | هنرمندان راد آرت' : ' | Rad Art Artists');
        if (descriptionTag) descriptionTag.setAttribute('content', localizedValue(profile, 'bio', locale) || (locale === 'en' ? 'Public portfolio of ' + localizedValue(profile, 'display_name', locale) + ' on Rad Art.' : 'پورتفولیوی عمومی ' + profile.display_name + ' در راد آرت؛ آثار تأییدشده و راه ارتباط با هنرمند.'));
        return () => {
            document.title = previousTitle;
            if (descriptionTag) {
                if (previousDescription === null) descriptionTag.removeAttribute('content');
                else descriptionTag.setAttribute('content', previousDescription);
            }
        };
    }, [profile, locale]);

    const portfolioCategories = useMemo(() => {
        const seen = new Map();
        allArtworks.forEach((artwork) => {
            if (artwork.category?.slug && !seen.has(artwork.category.slug)) seen.set(artwork.category.slug, artwork.category);
        });
        return [...seen.values()];
    }, [allArtworks]);
    const visibleArtworks = useMemo(
        () => categoryFilter ? allArtworks.filter((artwork) => artwork.category?.slug === categoryFilter) : allArtworks,
        [allArtworks, categoryFilter],
    );
    const followState = {
        followers_count: profile?.followers_count ?? null,
        is_following: profile?.is_following ?? false,
        is_own_profile: profile?.is_own_profile ?? false,
    };
    const canFollow = Boolean(profile) && ['buyer', 'artist'].includes(user?.role) && !followState.is_own_profile;
    const followMutation = useMutation({
        mutationFn: () => followState.is_following
            ? unfollowArtist({ slug })
            : followArtist({ slug }),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: artistKeys.profilePrefix(slug) }),
    });

    if (profileQuery.isPending) return <ArtistProfileSkeleton />;

    const status = profileQuery.error?.response?.status ?? 0;
    const actionClass = 'inline-flex min-h-10 items-center justify-center rounded-control border border-[color:var(--rd-hero-line)] bg-transparent px-4 py-2 text-sm font-bold text-[color:var(--rd-hero-foreground)] no-underline transition-colors hover:border-[color:var(--rd-hero-accent)] hover:text-[color:var(--rd-hero-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus';
    const primaryActionClass = 'inline-flex min-h-11 items-center justify-center rounded-control border border-transparent bg-terracotta px-5 py-2.5 text-sm font-bold text-inverse no-underline transition-colors hover:bg-terracotta-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus';

    return (
        <div className="w-full min-h-[65vh] overflow-x-clip">
            {profile ? (
                <>
                    <section aria-label={t("artists.artist-profile")} className="rd-hero-surface relative isolate overflow-hidden border-y border-[color:var(--rd-hero-line)] rd-bleed">
                        <span aria-hidden="true" className="rd-hero-grid pointer-events-none absolute inset-0" />
                        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[color:var(--rd-hero-accent)] opacity-60" />
                        <Container width="wide" className="relative py-6 sm:py-9 lg:py-12">
                            <PublicBreadcrumbs />
                            <div className="grid min-w-0 grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-7 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-9">
                                <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[color:var(--rd-hero-line)] bg-[color:var(--rd-hero-background-alt)] p-1 shadow-[0_12px_36px_-20px_var(--rd-hero-accent)]">
                                    <div className="h-full w-full overflow-hidden rounded-lg bg-[color:var(--rd-hero-background)] text-4xl font-black text-[color:var(--rd-hero-accent)] sm:text-6xl">
                                        {profile.avatar_url ? <img src={profile.avatar_url} alt={t("artists.artist-profile-image")} className="h-full w-full object-cover" /> : <div aria-hidden="true" className="grid h-full w-full place-items-center">{(localizedValue(profile, "display_name", locale) || (locale === "en" ? "A" : "ه")).trim().slice(0, 1)}</div>}
                                    </div>
                                </div>
                                <div className="min-w-0">
                                    <div className="flex min-w-0 flex-wrap items-center gap-3">
                                        <h1 className="min-w-0 break-words text-[clamp(1.7rem,4vw,3.4rem)] font-black leading-[1.12] tracking-[-.055em] text-[color:var(--rd-hero-foreground)] [overflow-wrap:anywhere]">{localizedValue(profile, 'display_name', locale)}</h1>
                                        {profile.is_own_profile && <span className="border border-[color:var(--rd-hero-line)] px-2.5 py-1 text-[10px] font-bold text-[color:var(--rd-hero-muted)]">{t("artists.your-profile")}</span>}
                                    </div>
                                    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[color:var(--rd-hero-line)] py-3 text-sm text-[color:var(--rd-hero-muted)]">
                                        <span><strong className="font-black tabular-nums text-[color:var(--rd-hero-foreground)]">{allArtworks.length.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')}</strong><span className="ms-1.5">{t("artists.artwork")}</span></span>
                                        {followState.followers_count !== undefined && followState.followers_count !== null && <span><strong className="font-black tabular-nums text-[color:var(--rd-hero-foreground)]">{Number(followState.followers_count).toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')}</strong><span className="ms-1.5">{t("artists.followers")}</span></span>}
                                        {localizedValue(profile, 'city', locale) && <span>{localizedValue(profile, 'city', locale)}</span>}
                                    </div>
                                    {localizedValue(profile, 'bio', locale) && <p className="mt-4 max-w-3xl whitespace-pre-line break-words text-sm leading-8 text-[color:var(--rd-hero-muted)] sm:text-[.95rem] [overflow-wrap:anywhere]">{localizedValue(profile, 'bio', locale)}</p>}
                                    <div className="mt-5 flex min-w-0 flex-wrap items-center gap-2">
                                        {canFollow && <Button variant="outline" type="button" disabled={followMutation.isPending} onClick={() => followMutation.mutate()} aria-pressed={Boolean(followState.is_following)} className={primaryActionClass}>{followMutation.isPending ? t('artists.updating') : followState.is_following ? t('artists.following') : t('artists.follow')}</Button>}
                                        {!user && <Link to="/login" state={{ from: { pathname: '/artists/' + slug } }} className={primaryActionClass}>{t("artists.follow")}</Link>}
                                        {profile.website_url && <a href={profile.website_url} target="_blank" rel="noreferrer" className={actionClass}>{t("artists.website")} ↗</a>}
                                        {profile.instagram_handle && <a href={'https://instagram.com/' + profile.instagram_handle} target="_blank" rel="noreferrer" className={actionClass}>{t("artists.instagram")} ↗</a>}
                                        {user?.role === 'buyer' && <Link to={'/dashboard/buyer/messages?artist=' + encodeURIComponent(profile.slug)} className={primaryActionClass}>{t("artists.send-message")}</Link>}
                                        {!user && <Link to="/login" state={{ from: { pathname: '/artists/' + slug } }} className={actionClass}>{t("artists.sign-in-to-connect")}</Link>}
                                    </div>
                                </div>
                            </div>
                        </Container>
                    </section>
                    {followMutation.isError && <Container width="wide" className="mt-3"><p role="alert" className="text-xs text-danger">{t("artists.could-not-update-the-follow-status-please-try-again")}</p></Container>}

                    <Container as="section" width="wide">
                    <section className="min-w-0 max-w-full" aria-labelledby="artist-portfolio-heading">
                        <SectionHeader
                            id="artist-portfolio-heading"
                            title={t("artists.approved-artworks")}
                            description={t("artists.explore-this-artist-s-public-works-and-latest-creative-")}
                            actions={<span className="text-xs font-semibold tabular-nums text-muted">{allArtworks.length.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} {t('artists.artwork')}</span>}
                        />

                        {portfolioCategories.length > 1 && (
                            <div className="mt-6 flex flex-wrap gap-2" aria-label={t("artists.filter-artworks-by-category")}>
                                <Button variant="outline" type="button" aria-pressed={!categoryFilter} onClick={() => setCategoryFilter('')} className={`min-h-10 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${!categoryFilter ? 'border-ink bg-ink text-inverse' : 'border-border bg-paper text-ink hover:border-terracotta'}`}>{t("artists.all-categories")}</Button>
                                {portfolioCategories.map((category) => (
                                    <Button variant="outline" type="button" key={category.slug} aria-pressed={categoryFilter === category.slug} onClick={() => setCategoryFilter(category.slug)} className={`min-h-10 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus ${categoryFilter === category.slug ? 'border-ink bg-ink text-inverse' : 'border-border bg-paper text-ink hover:border-terracotta'}`}>{localizedValue(category, 'name', locale)}</Button>
                                ))}
                            </div>
                        )}

                        {visibleArtworks.length ? (
                            <MediaCollection className="mt-7" gridClassName="grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" masonryClassName="gap-5 md:columns-3 xl:columns-4" listClassName="gap-4" label={t('artists.artistArtworkCollection')}>
                                {visibleArtworks.map((item) => <ArtworkCard key={item.id} className="min-w-0 [overflow-wrap:anywhere]" artwork={{ ...item, artist: { display_name: profile.display_name, display_name_en: profile.display_name_en, slug: profile.slug } }} />)}
                            </MediaCollection>
                        ) : (
                            <EmptyState className="mt-7" title={t(categoryFilter ? 'در این دسته اثری بارگذاری نشده' : 'هنوز اثری برای نمایش وجود ندارد')} description={t('artists.this-artist-s-approved-artworks-will-appear-here')} />
                        )}
                        {profileQuery.isFetchNextPageError && <ErrorState className="mt-7" title={t("artists.could-not-load-more-artworks")} description={t("artists.could-not-load-more-artworks-please-try-again")} onRetry={() => profileQuery.fetchNextPage()} />}
                        {pagination?.has_more && <div className="mt-9 flex justify-center"><Button variant="outline" type="button" onClick={() => profileQuery.fetchNextPage()} disabled={profileQuery.isFetchingNextPage} className="min-h-11 rounded-md border border-border bg-paper px-7 py-3 text-sm font-bold text-ink transition-colors hover:border-terracotta disabled:cursor-wait disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">{profileQuery.isFetchingNextPage ? t('artists.loading') : t('artists.show-more-artworks')}</Button></div>}
                    </section>
                    </Container>
                </>
            ) : (
                <Container as="section" width="wide">
                <section className="border border-border bg-paper p-8">
                    <h1 className="text-2xl font-black">{t(status === 403 ? 'دسترسی به پروفایل مجاز نیست' : 'پروفایل در دسترس نیست')}</h1>
                    <p className="mt-3 text-sm leading-7 text-muted">{t("artists.this-profile-does-not-exist-or-is-not-publicly-availabl")}</p>
                    {profileQuery.isError && status !== 403 && status !== 404 && <p role="alert" className="mt-3 text-sm text-danger">{t("artists.could-not-connect-to-the-server")} <Button variant="outline" type="button" onClick={() => profileQuery.refetch()} className="font-bold underline">{t("artists.try-again")}</Button></p>}
                </section>
                </Container>
            )}
        </div>
    );
}
