import { useQuery } from '@tanstack/react-query';
import { useLanguage } from '../../../shared/i18n';
import { fetchArtistWorkspaceArtworks, artistKeys } from '../../artists';
import { Link, useOutletContext } from 'react-router-dom';
import { Badge, ButtonLink, DashboardMetricCard, DashboardMetricSkeleton, EmptyState, ErrorState, ForwardIcon, Heading, PageHeader, Progress, SectionHeader, StatusBadge, Text, TextLink } from '../../../shared/ui';
import { ArtistRecentWorkSkeleton } from '../components/skeletons';
import { localizedValue } from '../../../utils/localizedContent';

const statusLabels = {
    pending_review: 'در انتظار بررسی', approved: 'منتشرشده', rejected: 'ردشده',
    changes_requested: 'نیازمند اصلاح',
};

function formatCount(value, locale) {
    return typeof value === 'number' ? value.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US') : (value ?? '—');
}

const quickLinks = [
    { to: '/dashboard/artist/messages', title: 'پیام‌های مستقیم', description: 'گفت‌وگو با خریداران' },
    { to: '/dashboard/artist/profile', title: 'پروفایل هنرمند', description: 'اطلاعات و معرفی هنری' },
    { to: '/dashboard/artist/settings', title: 'تنظیمات', description: 'پوسته و اعلان‌ها' },
];

function StatusLabel({ status }) {
    const { t } = useLanguage();
    return <StatusBadge status={status} label={t(statusLabels[status] ?? status ?? 'نامشخص')} className="shrink-0" />;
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
    const errors = artworksQuery.isError ? [t("آمار آثار دریافت نشد.")] : [];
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
            <div className="min-w-0 w-full space-y-7">
                <PageHeader
                    bleed={false}
                    eyebrow={t("استودیوی هنرمند")}
                    title={<>{t('خوش آمدید، ')}{user?.name}</>}
                    description={t("وضعیت آثار و ارتباط‌های خود را در یک نگاه دنبال کنید.")}
                    actions={<>
                        <ButtonLink to={profile?.slug ? '/artists/' + profile.slug : '/dashboard/artist/profile'}>{profile?.slug ? t("پیش‌نمایش پروفایل") : t("تکمیل پروفایل")}</ButtonLink>
                        <ButtonLink to="/dashboard/artist/artworks" variant="outline">{t("مدیریت آثار")}</ButtonLink>
                    </>}
                />

                {profileError && <ErrorState title={t("پروفایل دریافت نشد")} description={profileError} />}

                <section aria-label={t("وضعیت پروفایل هنرمند")} className="flex min-w-0 flex-col gap-4 border-b border-divider-group pb-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                        <Text size="xs" color="accent" className="font-bold">{t("پروفایل هنری")}</Text>
                        <div className="mt-1 flex flex-wrap items-center gap-3">
                            <Heading size="md">{profileReady ? localizedValue(profile, 'display_name', locale) : t('پروفایل هنری شما کامل نیست')}</Heading>
                            {!profileLoading && <Badge variant={profile?.is_public ? 'success' : 'neutral'}>{profile?.is_public ? t('عمومی') : t('خصوصی')}</Badge>}
                        </div>
                        <Text size="xs" color="muted" className="mt-1 max-w-2xl">
                            {profileReady
                                ? (profile.is_public ? t('پروفایل شما برای بازدیدکنندگان قابل مشاهده است.') : t('برای نمایش عمومی، وضعیت و اطلاعات پروفایل را بررسی کنید.'))
                                : t('اطلاعات حرفه‌ای خود را تکمیل کنید تا مخاطبان با مسیر هنری شما آشنا شوند.')}
                        </Text>
                    </div>
                    <div className="flex min-w-0 flex-wrap items-center gap-3 sm:shrink-0">
                        {profile?.slug && <ButtonLink to={'/artists/' + profile.slug} variant="outline" size="sm">{t("پیش‌نمایش عمومی")}</ButtonLink>}
                        <ButtonLink to="/dashboard/artist/profile" variant="secondary" size="sm">{t("ویرایش پروفایل")}</ButtonLink>
                    </div>
                    <div className="flex min-w-0 items-center gap-4 sm:w-64 sm:shrink-0">
                        <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2 text-xs">
                                <span className="font-semibold text-muted">{t("تکمیل پروفایل")}</span>
                                <strong className="tabular-nums text-ink">{profileLoading ? '—' : progress.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US') + '٪'}</strong>
                            </div>
                            <Progress value={progress} label={t("تکمیل فیلدهای پروفایل")} className="mt-2 h-1.5" />
                        </div>
                        <TextLink to="/dashboard/artist/profile" className="min-h-0 shrink-0 text-xs underline">{profileReady ? t('ویرایش') : t('تکمیل')}</TextLink>
                    </div>
                </section>

                <section aria-label={t("آمار آثار")} className="grid gap-3 sm:grid-cols-3">
                    {loading ? <DashboardMetricSkeleton count={3} /> : <>
                        <DashboardMetricCard label={t("مجموع آثار")} value={formatCount(counts.artworks, locale)} detail={t("تمام آثار ثبت‌شده")} to="/dashboard/artist/artworks" />
                        <DashboardMetricCard label={t("منتشرشده")} value={published.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} detail={t("قابل مشاهده در گالری")} to="/dashboard/artist/artworks" />
                        <DashboardMetricCard label={t("در انتظار بررسی")} value={pending.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US')} detail={t("نیازمند تصمیم انتشار")} to="/dashboard/artist/artworks" />
                    </>}
                </section>

                {errors.length > 0 && <ErrorState title={t("بخشی از اطلاعات بارگذاری نشد")} description={errors.join(' ')} onRetry={() => artworksQuery.refetch()} />}

                <section className="grid gap-7 xl:grid-cols-[minmax(0,1.35fr)_minmax(15rem,.65fr)]">
                    <div className="min-w-0">
                        <SectionHeader eyebrow={t("پورتفولیو")} title={t("آخرین آثار")} actions={<TextLink to="/dashboard/artist/artworks" className="min-h-0 text-xs">{t("همه آثار")}</TextLink>} />
                        {loading ? <div className="mt-4"><ArtistRecentWorkSkeleton /></div> : artworks.length === 0 ? (
                            <EmptyState className="mt-4" title={t("هنوز اثری ثبت نشده")} description={t("اولین اثر خود را ثبت کنید تا برای بررسی ارسال شود.")} action={<ButtonLink to="/dashboard/artist/artworks" variant="outline" size="sm">{t("ثبت اولین اثر")}</ButtonLink>} />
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
                        <SectionHeader eyebrow={t("حساب کاربری")} title={t("دسترسی سریع")} />
                        <div className="mt-2 grid gap-2">
                            {quickLinks.map((item) => (
                                <Link key={item.to} to={item.to} className="group flex min-h-14 items-center justify-between gap-3 border-b border-divider-nested py-3 no-underline transition-colors hover:text-terracotta-strong">
                                    <span className="grid gap-1">
                                        <Text as="span" size="sm" className="font-semibold">{t(item.title)}</Text>
                                        <Text as="span" size="xs" color="muted">{t(item.description)}</Text>
                                    </span>
                                    <ForwardIcon className="text-subtle" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
