import { useLanguage } from '../../../shared/i18n';
import { useQuery } from '@tanstack/react-query';
import axios from '../../../shared/api/httpClient';
import { useAuth } from '../../../shared/auth';
import { Button, ButtonLink, Container, DashboardMetricCard, DashboardMetricSkeleton, ErrorState, ForwardIcon, Frame, Heading, LinkTile, MediaImage, SectionHeader, Skeleton, SkeletonLines, StatusBadge, Surface, Text, TextLink, WorkspaceHero } from '../../../shared/ui';
import { localizedValue } from '../../../utils/localizedContent';
import { api, statusLabels, dateLabel } from '../model/adminUtils';

export function AdminDashboardHome() {
    const { t, locale } = useLanguage();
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
            } else errors.push(t('دریافت صف بررسی آثار انجام نشد.'));
            if (responses[1].status === 'fulfilled') summary.users = responses[1].value.data.total ?? null;
            else errors.push(t('دریافت تعداد کاربران انجام نشد.'));
            if (responses[2].status === 'fulfilled') summary.reports = responses[2].value.data.total ?? null;
            else errors.push(t('دریافت گزارش‌های پیام انجام نشد.'));
            return { summary, errors };
        },
        enabled: user?.role === 'admin' && Boolean(user?.id),
    });
    const summary = dashboardQuery.data?.summary ?? { pending: null, users: null, reports: null, latest: null };
    const errors = dashboardQuery.data?.errors ?? (dashboardQuery.isError ? [t('دریافت آمار مدیریت انجام نشد.')] : []);
    const loading = dashboardQuery.isPending;
    const load = () => dashboardQuery.refetch();


    const shortcuts = [
        { to: '/admin/artworks', eyebrow: t('محتوا'), title: t('بررسی آثار'), description: t('صف انتظار، تصمیم‌های انتشار و سوابق اصلاح یا رد آثار') },
        { to: '/admin/users', eyebrow: t('حساب‌ها'), title: t('مدیریت کاربران'), description: t('مرور حساب‌ها و مدیریت نقش‌های مجاز در سامانه') },
        { to: '/admin/editorial', eyebrow: t('انتخاب سردبیر'), title: t('مجموعه‌های منتخب'), description: t('تنظیم مجموعه‌ها و انتخاب هنرمندان برجسته') },
        { to: '/admin/message-reports', eyebrow: t('اعتماد و ایمنی'), title: t('گزارش‌های پیام'), description: t('رسیدگی به گزارش‌ها و بررسی محتوای علامت‌گذاری‌شده') },
        { to: '/admin/artwork-comment-reports', eyebrow: t('گفت‌وگوی عمومی'), title: t('گزارش دیدگاه‌ها'), description: t('بررسی دیدگاه‌های گزارش‌شده در صفحه آثار') },
    ];
    const numberLocale = locale === 'fa' ? 'fa-IR' : 'en-US';
    const latest = summary.latest;

    return (
        <div className="w-full space-y-8">
            <WorkspaceHero
                eyebrow={t('مرکز کنترل راد آرت')}
                title={<>{t('خوش آمدید، ')}{user?.name ?? t('مدیر')}</>}
                description={t("از اینجا صف انتشار، حساب‌های کاربری، مجموعه‌های سردبیری و گزارش‌های ایمنی را مدیریت کنید. شاخص‌ها از داده‌های واقعی سامانه دریافت می‌شوند.")}
                actions={<Button variant="secondary" onClick={load} loading={loading}>{t("به‌روزرسانی آمار")}</Button>}
            />

            <Container width="wide" className="space-y-8">
                {errors.length > 0 && <ErrorState title={t("بخشی از اطلاعات دریافت نشد")} description={errors.map(t).join(' ')} onRetry={load} />}

                <section aria-label={t("شاخص‌های عملیاتی")} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {loading ? <DashboardMetricSkeleton count={3} /> : (
                        <>
                            <DashboardMetricCard label={t("آثار در انتظار بررسی")} value={summary.pending?.toLocaleString(numberLocale)} detail={t('تعداد کل آثار منتظر تصمیم انتشار')} to="/admin/artworks" eyebrow={t('انتشار')} />
                            <DashboardMetricCard label={t("حساب‌های کاربری")} value={summary.users?.toLocaleString(numberLocale)} detail={t('تعداد کل حساب‌های ثبت‌شده')} to="/admin/users" eyebrow={t('جامعه')} />
                            <DashboardMetricCard label={t("گزارش‌های پیام")} value={summary.reports?.toLocaleString(numberLocale)} detail={t('مجموع گزارش‌های ثبت‌شده برای رسیدگی')} to="/admin/message-reports" eyebrow={t('ایمنی')} />
                        </>
                    )}
                </section>

                <section className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(18rem,.8fr)]">
                    <div className="border-y border-border py-6 sm:py-7">
                        <SectionHeader eyebrow={t("اولویت امروز")} title={t("صف بررسی آثار")} actions={<TextLink to="/admin/artworks">{t("مشاهده صف")}</TextLink>} />
                        {loading ? (
                            <div aria-hidden="true" className="mt-5 grid gap-5 sm:grid-cols-[8rem_minmax(0,1fr)]">
                                <Skeleton className="aspect-artwork h-auto w-full sm:max-w-32" />
                                <div className="grid gap-3"><SkeletonLines lines={3} /><SkeletonLines lines={1} /></div>
                            </div>
                        ) : latest ? (
                            <div className="mt-5 grid gap-5 sm:grid-cols-[8rem_minmax(0,1fr)]">
                                <Frame className="bg-surface-muted p-3 sm:p-3">
                                    <MediaImage src={latest.image_url} alt={t('تصویر اثر ') + localizedValue(latest, 'title', locale)} className="size-full" imageClassName="object-contain" loading="lazy" decoding="async" fallback={<Text size="xs" color="muted" className="grid h-full place-items-center">{t('بدون تصویر')}</Text>} />
                                </Frame>
                                <div className="flex min-w-0 flex-col items-start gap-2">
                                    <StatusBadge status={latest.status} label={t(statusLabels[latest.status] ?? latest.status)} />
                                    <Heading as="h3" size="md">{localizedValue(latest, 'title', locale)}</Heading>
                                    <Text size="sm" color="muted">{localizedValue(latest.artist, 'display_name', locale) || t('هنرمند نامشخص')} · {dateLabel(latest.created_at, locale)}</Text>
                                    <TextLink to="/admin/artworks" className="mt-auto pt-3">{t("رفتن به بررسی اثر")}</TextLink>
                                </div>
                            </div>
                        ) : (
                            <Text size="sm" color="muted" className="mt-5 leading-7">{t(summary.pending === 0 ? 'در حال حاضر اثری در صف بررسی نیست.' : 'نمونه‌ای از صف بررسی در دسترس نیست.')}</Text>
                        )}
                    </div>

                    <Surface as="aside" variant="muted" className="grid content-start gap-3 border-x-0 py-6 sm:px-6 sm:py-7">
                        <SectionHeader eyebrow={t("راهنمای عملیات")} title={t("رسیدگی منظم و قابل پیگیری")} className="border-0 pb-0" />
                        <Text size="sm" color="muted" className="leading-7">{t("تصمیم‌های انتشار را همراه با توضیح ثبت کنید، نقش‌ها را با دقت مدیریت کنید و گزارش‌های ایمنی را از مسیر اختصاصی بررسی کنید.")}</Text>
                        <ButtonLink to="/admin/artworks" variant="contrast" className="group mt-2 w-fit">{t('شروع بررسی آثار')}<ForwardIcon /></ButtonLink>
                    </Surface>
                </section>

                <section aria-labelledby="admin-shortcuts-heading">
                    <SectionHeader id="admin-shortcuts-heading" eyebrow={t("دسترسی سریع")} title={t("بخش‌های مدیریتی")} />
                    <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {shortcuts.map((item) => (
                            <LinkTile key={item.to} to={item.to} eyebrow={item.eyebrow} title={item.title} description={item.description} className="min-h-40" footer={<>{t('ورود به بخش')}<ForwardIcon size={14} /></>} />
                        ))}
                    </div>
                </section>
            </Container>
        </div>
    );
}
