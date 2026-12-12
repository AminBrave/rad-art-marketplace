import { useLanguage } from '../../../shared/i18n';
import { useQuery } from '@tanstack/react-query';
import axios from '../../../shared/api/httpClient';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../shared/auth';
import { Badge, Button, ErrorState, Skeleton, SkeletonLines, PageHeader, SectionHeader, DashboardMetricCard, DashboardMetricSkeleton, MediaImage, Container } from '../../../shared/ui';
import { localizedValue } from '../../../utils/localizedContent';
import { api, dateLabel } from '../model/adminUtils';

export function AdminDashboardHome() {
    const { t, locale } = useLanguage();
    const statusLabelByValue = {
        pending_review: t('admin.status.pendingReview'),
        approved: t('admin.status.approved'),
        changes_requested: t('admin.status.changesRequested'),
        rejected: t('admin.status.rejected'),
    };
    const { user } = useAuth();
    const dashboardQuery = useQuery({
        queryKey: ['admin', 'dashboard', user?.id],
        queryFn: async ({ signal }) => {
            const responses = await Promise.allSettled([
                axios.get(api + '/artworks', { params: { status: 'pending_review', page: 1, per_page: 1 }, signal }),
                axios.get(api + '/users', { params: { page: 1, per_page: 1 }, signal }),
                axios.get(api + '/message-reports', { params: { page: 1 }, signal }),
            ]);
            const summary = { pending: null, users: null, reports: null, latest: null };
            const errors = [];
            if (responses[0].status === 'fulfilled') {
                summary.pending = responses[0].value.data.total ?? null;
                summary.latest = responses[0].value.data.data?.[0] ?? null;
            } else errors.push('admin.couldNotLoadTheArtworkReviewQueue');
            if (responses[1].status === 'fulfilled') summary.users = responses[1].value.data.total ?? null;
            else errors.push('admin.couldNotLoadTheUserCount');
            if (responses[2].status === 'fulfilled') summary.reports = responses[2].value.data.total ?? null;
            else errors.push('admin.couldNotLoadMessageReports');
            return { summary, errors };
        },
        enabled: user?.role === 'admin' && Boolean(user?.id),
    });
    const summary = dashboardQuery.data?.summary ?? { pending: null, users: null, reports: null, latest: null };
    const errors = dashboardQuery.data?.errors ?? (dashboardQuery.isError ? [t('admin.couldNotLoadAdminStatistics')] : []);
    const loading = dashboardQuery.isPending;
    const load = () => dashboardQuery.refetch();


    const shortcuts = [
        { to: '/admin/artworks', title: t('admin.artworkReview'), description: t('admin.reviewQueuePublicationDecisionsAndRevisionOrReje'), symbol: '▧' },
        { to: '/admin/users', title: t('admin.userManagement'), description: t('admin.reviewAccountsAndManagePermittedRoles'), symbol: '◎' },
        { to: '/admin/editorial', title: t('admin.featuredCollections'), description: t('admin.configureCollectionsAndSelectFeaturedArtists'), symbol: '✳' },
        { to: '/admin/message-reports', title: t('admin.messageReports'), description: t('admin.reviewReportsAndFlaggedContent'), symbol: '⚑' },
        { to: '/admin/artwork-comment-reports', title: t('admin.commentReports'), description: t('admin.reviewCommentsReportedOnArtworkPages'), symbol: '≋' },
    ];

    return (
        <div className="w-full">
            <PageHeader
                title={<>{t('admin.welcome')}{user?.name ?? t('admin.administrator')}</>}
                description={t("admin.manageThePublishingQueueUserAccountsEditorialCol")}
                actions={<Button variant="secondary" onClick={load} loading={loading}>{t("admin.refreshMetrics")}</Button>}
            />

            <Container as="section" width="wide" className="space-y-8">
            {errors.length > 0 && <ErrorState title="admin.someInformationCouldNotBeLoaded" description={errors} onRetry={load} />}

            <section aria-label={t("admin.operationalMetrics")} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {loading ? <DashboardMetricSkeleton count={3} /> : <>
                    <DashboardMetricCard as={Link} label={t("admin.artworksAwaitingReview")} value={summary.pending?.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} detail={t('admin.totalArtworksAwaitingAPublishingDecision')} to="/admin/artworks" />
                    <DashboardMetricCard as={Link} label={t("admin.userAccounts")} value={summary.users?.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} detail={t('admin.totalRegisteredAccounts')} to="/admin/users" />
                    <DashboardMetricCard as={Link} label={t("admin.messageReports")} value={summary.reports?.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} detail={t('admin.totalReportsSubmittedForReview')} to="/admin/message-reports" />
                </>}
            </section>

            <section className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(18rem,.8fr)]">
                <div className="border-y border-border bg-transparent py-6 sm:py-7">
                    <SectionHeader title={t("admin.artworkReviewQueue")} actions={<Link to="/admin/artworks" className="text-sm font-bold text-terracotta-strong underline underline-offset-4">{t("admin.viewQueue")}</Link>} />
                    {loading ? <div aria-hidden="true" className="mt-5 grid gap-5 sm:grid-cols-[8rem_minmax(0,1fr)]"><Skeleton className="aspect-artwork w-full rounded-none sm:max-w-32" /><div className="grid gap-3"><SkeletonLines lines={3} /><SkeletonLines lines={1} /></div></div> : summary.latest ? (
                        <div className="mt-5 grid gap-5 sm:grid-cols-[8rem_minmax(0,1fr)]">
                            <div className="aspect-artwork overflow-hidden bg-surface-muted p-3">
                                <MediaImage src={summary.latest.image_url} alt={t('admin.artworkImage') + localizedValue(summary.latest, 'title', locale)} className="h-full w-full" imageClassName="object-contain" loading="lazy" decoding="async" fallback={<div className="grid h-full place-items-center text-xs text-muted">{t('admin.noImage')}</div>} />
                            </div>
                            <div className="flex min-w-0 flex-col items-start">
                                <Badge variant="warning">{statusLabelByValue[summary.latest.status] ?? summary.latest.status}</Badge>
                                <h3 className="mt-3 text-lg font-black">{localizedValue(summary.latest, 'title', locale)}</h3>
                                <p className="mt-2 text-sm text-muted">{localizedValue(summary.latest.artist, 'display_name', locale) || t('admin.unknownArtist')} · {dateLabel(summary.latest.created_at, locale)}</p>
                                <Link to="/admin/artworks" className="mt-auto pt-5 text-sm font-bold text-terracotta-strong underline underline-offset-4">{t("admin.reviewArtwork")}</Link>
                            </div>
                        </div>
                    ) : (
                        <p className="mt-5 text-sm leading-7 text-muted">{summary.pending === null ? null : summary.pending === 0 ? t('admin.emptyReviewQueue') : t('admin.reviewQueueSampleUnavailable')}</p>
                    )}
                </div>

                <aside className="border-y border-border bg-surface-muted/60 py-6 sm:px-6 sm:py-7">
                    <SectionHeader title={t("admin.consistentTraceableModeration")} className="border-0 pb-0" />
                    <p className="mt-3 text-sm leading-7 text-muted">{t("admin.recordPublishingDecisionsWithExplanationsManageRo")}</p>
                    <Link to="/admin/artworks" className="mt-5 inline-flex min-h-11 items-center bg-ink px-4 py-3 text-sm font-bold text-inverse transition-colors hover:bg-terracotta">{t('admin.startReviewingArtworks')} <span aria-hidden="true" className="ms-3 rtl:rotate-180">→</span></Link>
                </aside>
            </section>

            <section aria-labelledby="admin-shortcuts-heading">
                <SectionHeader id="admin-shortcuts-heading" title={t("admin.administration")} />
                <div className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2 xl:grid-cols-3">
                    {shortcuts.map((item, index) => <Link key={item.to} to={item.to} className="group flex min-h-40 flex-col border-t border-border py-5 transition-colors hover:border-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                        <div className="flex items-center justify-between gap-3"><span dir="ltr" className="font-latin text-[10px] font-bold tracking-widest text-terracotta-strong">AREA / 0{index + 1}</span><span aria-hidden="true" className="text-lg text-muted transition-colors group-hover:text-terracotta-strong">{item.symbol}</span></div>
                        <h3 className="mt-1 font-black text-ink">{item.title}</h3>
                        <p className="mt-2 text-xs leading-6 text-muted">{item.description}</p>
                        <span className="mt-auto pt-4 text-xs font-bold text-terracotta-strong">{t('admin.openSection')} <span aria-hidden="true" className="rtl:rotate-180">→</span></span>
                    </Link>)}
                </div>
            </section>
            </Container>
        </div>
    );
}
