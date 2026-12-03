import { useState } from 'react';
import { useLanguage } from '../../../shared/i18n';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '../../../shared/api/httpClient';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../../../shared/auth';
import { Button, EmptyState, ErrorState, Fact, FilterTabs, FormField, Frame, Heading, MediaImage, Pagination, StatusBadge, SuccessState, Text, TextareaField, WorkspacePage } from '../../../shared/ui';
import { ArtworkModerationSkeleton } from '../components/skeletons';
import { localizedValue } from '../../../utils/localizedContent';
import { api, statuses, statusLabels, dateLabel } from '../model/adminUtils';

export function AdminArtworkModeration() {
    const { t, locale } = useLanguage();
    const [params, setParams] = useSearchParams();
    const { user } = useAuth();
    const status = statuses.some((item) => item.value === params.get('status')) ? params.get('status') : 'pending_review';
    const page = Math.max(1, Number(params.get('page')) || 1);
    const [notes, setNotes] = useState({});
    const [actionError, setActionError] = useState(''), [message, setMessage] = useState('');
    const queryClient = useQueryClient();
    const queryKey = ['admin', 'artworks', user?.id, status, page];
    const moderationMutation = useMutation({
        mutationKey: ['admin', 'artworks', 'moderate', user?.id],
        mutationFn: ({ artwork, action, note }) => axios.patch(api + '/artworks/' + artwork.id + '/moderation', { action, ...(action === 'approve' ? {} : { note }) }),
    });
    const busyId = moderationMutation.isPending ? moderationMutation.variables?.artwork?.id ?? null : null;
    const artworksQuery = useQuery({
        queryKey,
        queryFn: async ({ signal }) => {
            const { data } = await axios.get(api + '/artworks', { params: { status, page }, signal });
            return data;
        },
        enabled: user?.role === 'admin' && Boolean(user?.id),
    });
    const result = artworksQuery.data;
    const loading = artworksQuery.isPending;
    const load = () => { setActionError(''); return artworksQuery.refetch(); };
    const error = actionError || (artworksQuery.isError
        ? (artworksQuery.error.response?.status === 403 ? t("این حساب اجازه مشاهده صف بررسی آثار را ندارد.") : t("دریافت آثار انجام نشد. دوباره تلاش کنید."))
        : '');
    const chooseStatus = (value) => { setActionError(''); setMessage(''); setParams(value === 'pending_review' ? {} : { status: value }); };
    const changePage = (next) => setParams({ ...(status !== 'pending_review' ? { status } : {}), ...(next > 1 ? { page: String(next) } : {}) });
    const moderate = async (artwork, action) => {
        const note = (notes[artwork.id] ?? '').trim();
        if (action !== 'approve' && !note) { setActionError(t("برای رد اثر یا درخواست اصلاح، نوشتن توضیح الزامی است.")); return; }
        setActionError(''); setMessage('');
        try {
            const { data } = await moderationMutation.mutateAsync({ artwork, action, note });
            setMessage(t(data.message ?? "تصمیم ثبت شد.")); setNotes((current) => ({ ...current, [artwork.id]: '' })); await Promise.all([
                queryClient.invalidateQueries({ queryKey: ['admin', 'artworks', user?.id] }),
                queryClient.invalidateQueries({ queryKey: ['admin', 'dashboard', user?.id] }),
                queryClient.invalidateQueries({ queryKey: ['artist-workspace', 'artworks'] }),
                queryClient.invalidateQueries({ queryKey: ['home', 'artworks'] }),
                queryClient.invalidateQueries({ queryKey: ['artworks'] }),
            ]);
        } catch (e) { setActionError(e.response?.status === 403 ? t("سرور اجازه انجام این عملیات را نداد.") : t(e.response?.data?.errors?.note?.[0] ?? e.response?.data?.message ?? "ثبت تصمیم انجام نشد.")); }
    };
    return (
        <WorkspacePage
            eyebrow={t("مدیریت آثار")}
            title={t("صف بررسی و انتشار")}
            description={t("فقط آثار در انتظار بررسی قابل تصمیم‌گیری‌اند. رد اثر یا درخواست اصلاح به توضیح نیاز دارد.")}
            actions={<Button variant="outline" size="sm" onClick={load} loading={loading}>{t("به‌روزرسانی")}</Button>}
        >
            <FilterTabs label={t("فیلتر وضعیت آثار")} items={statuses.map((item) => ({ value: item.value, label: t(item.label) }))} value={status} onChange={chooseStatus} />
            {message && <SuccessState title={message} />}
            {error && <ErrorState title={t("عملیات انجام نشد")} description={error} onRetry={load} />}
            {loading ? <ArtworkModerationSkeleton count={4} /> : !result?.data?.length ? <EmptyState title={t("اثری در این وضعیت وجود ندارد")} description={t("با انتخاب وضعیت دیگر می‌توانید سوابق تصمیم‌ها را مرور کنید.")} /> : (
                <>
                    <div className="grid gap-x-6 gap-y-8 xl:grid-cols-2">
                        {result.data.map((artwork) => {
                            const actionable = artwork.status === 'pending_review';
                            const title = localizedValue(artwork, 'title', locale);
                            const description = localizedValue(artwork, 'description', locale);
                            return (
                                <article key={artwork.id} className="min-w-0 border-y border-ink py-4">
                                    <div className="grid sm:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
                                        <Frame className="border-0 bg-surface-muted">
                                            <MediaImage src={artwork.image_url} alt={t('تصویر اثر ') + title} className="size-full" imageClassName="object-contain" loading="lazy" decoding="async" />
                                        </Frame>
                                        <div className="grid min-w-0 content-start gap-3 py-4 sm:px-1">
                                            <div className="flex flex-wrap items-start justify-between gap-2">
                                                <Heading as="h2" size="md">{title}</Heading>
                                                <StatusBadge status={artwork.status} label={t(statusLabels[artwork.status] ?? artwork.status)} />
                                            </div>
                                            <Text size="xs" color="muted">{localizedValue(artwork.artist, 'display_name', locale) || '—'} · {localizedValue(artwork.category, 'name', locale) || '—'}</Text>
                                            <dl className="grid grid-cols-2 gap-3">
                                                {artwork.medium && <Fact label={t("تکنیک")}>{t(artwork.medium)}</Fact>}
                                                {artwork.dimensions && <Fact label={t("ابعاد")}>{artwork.dimensions}</Fact>}
                                                {artwork.year && <Fact label={t("سال")}>{artwork.year}</Fact>}
                                                <Fact label={t("تاریخ ثبت")}>{dateLabel(artwork.created_at, locale)}</Fact>
                                            </dl>
                                            {description && <Text size="sm" color="muted" className="line-clamp-4 leading-7">{description}</Text>}
                                            {artwork.rejection_note && <Text size="xs" color="muted" className="border-s-2 border-sand bg-surface-muted p-3 leading-6">{t('یادداشت ثبت‌شده:')} {t(artwork.rejection_note)}</Text>}
                                        </div>
                                    </div>
                                    {actionable && (
                                        <div className="mt-4 grid gap-4 border-t border-border py-5 sm:px-1">
                                            <FormField label={t("توضیح برای هنرمند")} hint={t("برای رد اثر یا درخواست اصلاح الزامی است؛ حداکثر ۲۰۰۰ نویسه.")}>
                                                <TextareaField value={notes[artwork.id] ?? ''} onChange={(event) => setNotes((current) => ({ ...current, [artwork.id]: event.target.value }))} maxLength={2000} rows={3} />
                                            </FormField>
                                            <div className="flex flex-wrap gap-2">
                                                <Button size="sm" onClick={() => moderate(artwork, 'approve')} loading={busyId === artwork.id} disabled={busyId !== null}>{t('تأیید و انتشار')}</Button>
                                                <Button size="sm" variant="outline" onClick={() => moderate(artwork, 'request_changes')} disabled={busyId !== null}>{t('درخواست اصلاح')}</Button>
                                                <Button size="sm" variant="danger" onClick={() => moderate(artwork, 'reject')} disabled={busyId !== null}>{t('رد اثر')}</Button>
                                            </div>
                                        </div>
                                    )}
                                </article>
                            );
                        })}
                    </div>
                    <Pagination currentPage={result.current_page ?? page} lastPage={result.last_page ?? 1} onPageChange={changePage} disabled={loading || busyId !== null} />
                    <Text size="xs" color="muted" className="text-center">{result.total ?? result.data.length} {t('اثر در این فهرست')}</Text>
                </>
            )}
        </WorkspacePage>
    );
}
