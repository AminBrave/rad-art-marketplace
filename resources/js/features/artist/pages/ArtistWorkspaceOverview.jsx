import { useQuery } from '@tanstack/react-query';
import { useLanguage } from '../../../shared/i18n';
import { fetchArtistWorkspaceArtworks } from '../../artists/api/artists';
import { artistKeys } from '../../artists/model/queryKeys';
import { Link, useOutletContext } from 'react-router-dom';
import { EmptyState, ErrorState, StatusBadge, Badge, PageHeader, SectionHeader, DashboardMetricCard, DashboardMetricSkeleton, Container } from '../../../shared/ui';
import { ArtistRecentWorkSkeleton } from '../components/skeletons';
import { localizedValue } from '../../../utils/localizedContent';

const statusLabels = {
    pending_review: 'admin.status.pendingReview',
    approved: 'admin.status.approved',
    rejected: 'admin.status.rejected',
    changes_requested: 'admin.status.changesRequested',
};

function formatCount(value, locale) {
    return typeof value === 'number' ? value.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US') : (value ?? '—');
}

function StatusLabel({ status }) {
    const { t } = useLanguage();
    return <StatusBadge status={status} label={statusLabels[status] ? t(statusLabels[status]) : (status ?? '—')} className="shrink-0" />;
}

export default function ArtistWorkspaceOverview() {
    const { t, locale } = useLanguage();
    const { user, profile, profileLoading, profileError } = useOutletContext();
    const artworksQuery = useQuery({
        queryKey: artistKeys.workspaceArtworks(user?.id),
        queryFn: ({ signal }) => fetchArtistWorkspaceArtworks({ signal }),
        enabled: !profileLoading && Boolean(profile?.slug),
        staleTime: 60_000,
    });
    const artworks = artworksQuery.data?.data ?? [];
    const counts = { artworks: artworksQuery.data?.total ?? (artworksQuery.data ? artworks.length : null) };
    const loading = artworksQuery.isPending;
    const errors = artworksQuery.isError ? [t("public.couldNotLoadArtworkStatistics")] : [];
    const profileSteps = [
        Boolean(profile?.display_name?.trim()),
        Boolean(profile?.bio?.trim()),
        Boolean(profile?.city?.trim()),
        Boolean(profile?.website_url?.trim() || profile?.instagram_handle?.trim()),
        Boolean(profile?.slug && profile.is_public),
    ];
    const completedProfileSteps = profileSteps.filter(Boolean).length;
    const pending = artworks.filter((item) => item.status === 'pending_review').length;
    const published = artworks.filter((item) => item.status === 'approved').length;
    const profileReady = Boolean(profile?.slug && profile?.display_name?.trim());
    const progress = Math.round((completedProfileSteps / profileSteps.length) * 100);

    return (
        <div className="w-full">
            <div className="w-full">
                <PageHeader
                    title={<>{t('public.welcome')}{user?.name}</>}
                    description={t("public.trackYourArtworksAndConversationsAtAGlance")}
                    actions={<><Link to={profile?.slug ? '/artists/' + profile.slug : '/dashboard/artist/profile'} className="inline-flex min-h-11 items-center justify-center border border-terracotta bg-terracotta px-4 py-2 text-sm font-bold text-inverse no-underline transition-colors hover:bg-terracotta-strong">{profile?.slug ? t("public.profilePreview") : t("public.completeProfile")}</Link><Link to="/dashboard/artist/artworks" className="inline-flex min-h-11 items-center justify-center border border-border px-4 py-2 text-sm font-bold text-ink no-underline transition-colors hover:border-terracotta">{t("public.artworkManagement")}</Link></>}
                />
                <Container as="section" width="wide" className="space-y-7">

                {profileError && <ErrorState title={t("public.couldNotLoadProfile")} description={profileError} />}

                <section aria-label={t("public.artistProfileStatus")} className="flex min-w-0 flex-col gap-4 border-b border-divider-group pb-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                        <p className="text-xs font-bold text-terracotta-strong">{t("public.artistProfile")}</p>
                        <div className="mt-1 flex flex-wrap items-center gap-3">
                            <h2 className="text-lg font-bold text-ink">{profileReady ? localizedValue(profile, 'display_name', locale) : t('public.yourArtistProfileIsIncomplete')}</h2>
                            {!profileLoading && <Badge variant={profile?.is_public ? 'success' : 'neutral'}>{profile?.is_public ? t('public.public') : t('public.private')}</Badge>}
                        </div>
                        <p className="mt-1 max-w-2xl text-xs leading-6 text-muted">
                            {profileReady
                                ? (profile.is_public ? t('public.yourProfileIsVisibleToVisitors') : t('artist.profilePublicChecklist'))
                                : t('public.completeYourProfessionalDetailsSoVisitorsCanLear')}
                        </p>
                    </div>
                    <div className="flex min-w-0 flex-wrap items-center gap-3 sm:shrink-0">
                        {profile?.slug && <Link to={'/artists/' + profile.slug} className="inline-flex min-h-10 items-center border border-terracotta px-3 text-xs font-bold text-terracotta-strong no-underline hover:bg-accent-surface">{t("public.publicPreview")}</Link>}
                        <Link to="/dashboard/artist/profile" className="inline-flex min-h-10 items-center border border-border px-3 text-xs font-bold text-ink no-underline hover:border-terracotta">{t("public.editProfile")}</Link>
                    </div>
                    <div className="flex min-w-0 items-center gap-4 sm:w-64 sm:shrink-0">
                        <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2 text-xs">
                                <span className="font-semibold text-muted">{t("public.completeProfile")}</span>
                                <strong className="tabular-nums text-ink">{profileLoading ? '—' : progress.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US') + '٪'}</strong>
                            </div>
                            <div className="mt-2 h-1.5 bg-border" role="progressbar" aria-label={t("public.profileCompletion")} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
                                <div className="h-full bg-terracotta transition-all" style={{ width: progress + '%' }} />
                            </div>
                        </div>
                        <Link to="/dashboard/artist/profile" className="shrink-0 text-xs font-bold text-terracotta-strong underline underline-offset-4">{profileReady ? t('public.edit') : t('public.complete')}</Link>
                    </div>
                </section>

                <section aria-label={t("public.artworkStatistics")} className="grid gap-3 sm:grid-cols-3">
                    {loading ? <DashboardMetricSkeleton count={3} /> : <>
                        <DashboardMetricCard as={Link} label={t("public.totalArtworks")} value={formatCount(counts.artworks, locale)} detail={t("public.allSubmittedArtworks")} to="/dashboard/artist/artworks" />
                        <DashboardMetricCard as={Link} label={t("public.published")} value={published.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} detail={t("public.visibleInTheGallery")} to="/dashboard/artist/artworks" />
                        <DashboardMetricCard as={Link} label={t("public.awaitingReview")} value={pending.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} detail={t("public.awaitingPublishingDecision")} to="/dashboard/artist/artworks" />
                    </>}
                </section>

                {errors.length > 0 && <ErrorState title={t("public.someInformationCouldNotBeLoaded")} description={errors.join(' ')} onRetry={() => artworksQuery.refetch()} />}

                <section className="grid gap-7 xl:grid-cols-[minmax(0,1.35fr)_minmax(15rem,.65fr)]">
                    <div className="min-w-0">
                        <SectionHeader title={t("public.recentArtworks")} actions={<Link to="/dashboard/artist/artworks" className="text-xs font-bold text-terracotta-strong underline underline-offset-4">{t("public.allArtworks")}</Link>} />
                        {loading ? <div className="mt-4"><ArtistRecentWorkSkeleton /></div> : artworks.length === 0 ? (
                            <EmptyState className="mt-4" title={t("public.noArtworksSubmittedYet")} description={t("public.submitYourFirstArtworkForReview")} action={<Link to="/dashboard/artist/artworks" className="text-sm font-bold text-terracotta-strong underline">{t("public.submitYourFirstArtwork")}</Link>} />
                        ) : (
                            <ul className="mt-2 divide-y divide-divider-nested">
                                {artworks.slice(0, 4).map((item) => <li key={item.id} className="flex min-h-16 items-center justify-between gap-3 py-3">
                                    <div className="min-w-0"><p className="truncate text-sm font-bold text-ink">{localizedValue(item, 'title', locale)}</p>{localizedValue(item.category, 'name', locale) && <p className="mt-1 text-xs text-muted">{localizedValue(item.category, 'name', locale)}</p>}</div>
                                    <StatusLabel status={item.status} />
                                </li>)}
                            </ul>
                        )}
                    </div>

                    <div className="min-w-0">
                        <SectionHeader title={t("public.quickAccess")} />
                        <div className="mt-2 grid gap-2">
                            <Link to="/dashboard/artist/messages" className="flex min-h-14 items-center justify-between border-b border-divider-nested py-3 text-sm font-semibold text-ink no-underline transition-colors hover:text-terracotta-strong">
                                <span><span className="block">{t("public.directMessages")}</span><span className="mt-1 block text-xs font-normal text-muted">{t("public.conversationsWithBuyers")}</span></span><span aria-hidden="true" className="rtl:rotate-180">→</span>
                            </Link>
                            <Link to="/dashboard/artist/profile" className="flex min-h-14 items-center justify-between border-b border-divider-nested py-3 text-sm font-semibold text-ink no-underline transition-colors hover:text-terracotta-strong">
                                <span><span className="block">{t("public.artistProfile")}</span><span className="mt-1 block text-xs font-normal text-muted">{t("public.yourDetailsAndArtistStatement")}</span></span><span aria-hidden="true" className="rtl:rotate-180">→</span>
                            </Link>
                            <Link to="/dashboard/artist/settings" className="flex min-h-14 items-center justify-between border-b border-divider-nested py-3 text-sm font-semibold text-ink no-underline transition-colors hover:text-terracotta-strong">
                                <span><span className="block">{t("public.settings")}</span><span className="mt-1 block text-xs font-normal text-muted">{t("public.themeAndNotifications")}</span></span><span aria-hidden="true" className="rtl:rotate-180">→</span>
                            </Link>
                        </div>
                    </div>
                </section>
                </Container>
            </div>
        </div>
    );
}
