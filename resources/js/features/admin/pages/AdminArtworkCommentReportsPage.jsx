import { useState } from 'react';
import { useLanguage } from '../../../shared/i18n';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '../../../shared/api/httpClient';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../../../shared/auth';
import { Button, EmptyState, ErrorState, Pagination, StatGroup, SuccessState, Text, TextLink, WorkspacePage } from '../../../shared/ui';
import { MessageReportsSkeleton } from '../components/skeletons';
import { ReportCard, ReportQuote } from '../components/ReportCard';
import { localizedValue } from '../../../utils/localizedContent';
import { api } from '../model/adminUtils';

export function AdminArtworkCommentReportsPage() {
    const { t, locale } = useLanguage();
    const { user } = useAuth();
    const [params, setParams] = useSearchParams();
    const page = Math.max(1, Number(params.get('page')) || 1);
    const [notes, setNotes] = useState({});
    const [confirmRemovalId, setConfirmRemovalId] = useState(null);
    const [actionError, setActionError] = useState('');
    const [message, setMessage] = useState('');
    const queryClient = useQueryClient();
    const queryKey = ['admin', 'artwork-comment-reports', user?.id, page];

    const reportsQuery = useQuery({
        queryKey,
        queryFn: async ({ signal }) => {
            const { data } = await axios.get(api + '/artwork-comment-reports', { params: { page }, signal });
            return data;
        },
        enabled: user?.role === 'admin' && Boolean(user?.id),
    });
    const reviewMutation = useMutation({
        mutationKey: ['admin', 'artwork-comment-reports', 'review', user?.id],
        mutationFn: ({ report, action, note }) => axios.patch(api + '/artwork-comment-reports/' + report.id, { action, note }),
    });

    const result = reportsQuery.data;
    const busyId = reviewMutation.isPending ? reviewMutation.variables?.report?.id ?? null : null;
    const loading = reportsQuery.isPending;
    const load = () => { setActionError(''); return reportsQuery.refetch(); };
    const error = actionError || (reportsQuery.isError
        ? (reportsQuery.error.response?.status === 403 ? t("دسترسی به گزارش‌های دیدگاه مجاز نیست.") : t("دریافت گزارش‌ها انجام نشد."))
        : '');

    const review = async (report, action) => {
        if (action === 'remove_comment' && confirmRemovalId !== report.id) {
            setConfirmRemovalId(report.id);
            return;
        }

        setActionError('');
        setMessage('');
        try {
            const { data } = await reviewMutation.mutateAsync({
                report,
                action,
                note: (notes[report.id] ?? '').trim() || null,
            });
            setMessage(data.message ?? t("تصمیم ثبت شد."));
            setConfirmRemovalId(null);
            setNotes((current) => {
                const next = { ...current };
                delete next[report.id];
                return next;
            });
            await queryClient.invalidateQueries({ queryKey: ['admin', 'artwork-comment-reports', user?.id] });
        } catch (e) {
            setActionError(t(e.response?.data?.message ?? "ثبت تصمیم انجام نشد."));
        }
    };

    const numberLocale = locale === 'fa' ? 'fa-IR' : 'en-US';
    const removal = {
        action: 'remove_comment',
        label: t("حذف دیدگاه"),
        confirmTitle: t("حذف دیدگاه را تأیید می‌کنید؟"),
        confirmText: t("متن دیدگاه برای کاربران پنهان می‌شود و اقدام در سابقه رسیدگی ثبت خواهد شد."),
        confirmLabel: t("بله، حذف دیدگاه"),
    };

    return (
        <WorkspacePage
            eyebrow={t("اعتماد و ایمنی محتوا")}
            title={t("گزارش دیدگاه‌های آثار")}
            description={t("گزارش‌ها را با توجه به متن دیدگاه و زمینه اثر بررسی کنید. حذف دیدگاه پس از تأیید نهایی انجام می‌شود و سابقه رسیدگی ثبت خواهد شد.")}
            actions={<Button variant="outline" size="sm" onClick={load} loading={loading}>{t("به‌روزرسانی")}</Button>}
        >
            <StatGroup items={[
                { label: t("گزارش‌های این صفحه"), value: result?.data?.length?.toLocaleString(numberLocale) },
                { label: t("کل گزارش‌ها"), value: result?.total?.toLocaleString(numberLocale) },
            ]} />
            {message && <SuccessState title={message} />}
            {error && <ErrorState title={t("عملیات انجام نشد")} description={error} onRetry={load} />}
            {loading ? <MessageReportsSkeleton count={3} /> : !result?.data?.length ? (
                <EmptyState title={t("گزارشی برای نمایش وجود ندارد")} description={t("گزارش دیدگاه‌های آثار پس از ثبت در این بخش نمایش داده می‌شوند.")} />
            ) : (
                <>
                    <div className="grid gap-4">
                        {result.data.map((report) => (
                            <ReportCard
                                key={report.id}
                                report={report}
                                note={notes[report.id] ?? ''}
                                onNoteChange={(value) => setNotes((current) => ({ ...current, [report.id]: value }))}
                                busyId={busyId}
                                onReview={(action) => review(report, action)}
                                removal={removal}
                                confirmingRemoval={confirmRemovalId === report.id}
                                onCancelRemoval={() => setConfirmRemovalId(null)}
                            >
                                <ReportQuote label={t("دیدگاه گزارش‌شده")}>
                                    <blockquote className="rd-type-small whitespace-pre-line break-words leading-7">{report.comment?.body ?? t("متن دیدگاه حذف شده است.")}</blockquote>
                                    <Text size="xs" color="muted">{t('نویسنده:')} {report.comment?.author ?? t("کاربر")}</Text>
                                    {report.comment?.artwork?.slug && <TextLink to={'/artworks/' + report.comment.artwork.slug + '#comment-' + report.comment.id} className="min-h-0 w-fit text-xs underline">{localizedValue(report.comment.artwork, 'title', locale) || t("مشاهده اثر")}</TextLink>}
                                </ReportQuote>
                            </ReportCard>
                        ))}
                    </div>
                    <Pagination
                        currentPage={result.current_page ?? page}
                        lastPage={result.last_page ?? 1}
                        onPageChange={(next) => { setConfirmRemovalId(null); setParams(next > 1 ? { page: String(next) } : {}); }}
                        disabled={loading || busyId !== null}
                    />
                </>
            )}
        </WorkspacePage>
    );
}
