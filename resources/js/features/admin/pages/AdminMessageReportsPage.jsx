import { useState } from 'react';
import { useLanguage } from '../../../shared/i18n';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '../../../shared/api/httpClient';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../../../shared/auth';
import { Button, EmptyState, ErrorState, Pagination, StatGroup, SuccessState, Text, WorkspacePage } from '../../../shared/ui';
import { MessageReportsSkeleton } from '../components/skeletons';
import { ReportCard, ReportQuote } from '../components/ReportCard';
import { api } from '../model/adminUtils';

export function AdminMessageReportsPage() {
    const { t, locale } = useLanguage();
    const { user } = useAuth();
    const [params, setParams] = useSearchParams();
    const page = Math.max(1, Number(params.get('page')) || 1);
    const [notes, setNotes] = useState({});
    const [confirmRemovalId, setConfirmRemovalId] = useState(null);
    const [actionError, setActionError] = useState('');
    const [message, setMessage] = useState('');
    const queryClient = useQueryClient();
    const queryKey = ['admin', 'message-reports', user?.id, page];
    const reviewMutation = useMutation({
        mutationKey: ['admin', 'message-reports', 'review', user?.id],
        mutationFn: ({ report, action, note }) => axios.patch(api + '/message-reports/' + report.id, { action, note }),
    });
    const busyId = reviewMutation.isPending ? reviewMutation.variables?.report?.id ?? null : null;
    const reportsQuery = useQuery({
        queryKey,
        queryFn: async ({ signal }) => {
            const { data } = await axios.get(api + '/message-reports', { params: { page }, signal });
            return data;
        },
        enabled: user?.role === 'admin' && Boolean(user?.id),
    });
    const result = reportsQuery.data;
    const loading = reportsQuery.isPending;
    const load = () => { setActionError(''); return reportsQuery.refetch(); };
    const error = actionError || (reportsQuery.isError
        ? (reportsQuery.error.response?.status === 403 ? t("دسترسی به گزارش‌های پیام مجاز نیست.") : t("دریافت گزارش‌ها انجام نشد."))
        : '');
    const review = async (report, action) => {
        if (action === 'remove_message' && confirmRemovalId !== report.id) {
            setConfirmRemovalId(report.id);
            return;
        }
        setActionError(''); setMessage('');
        try {
            const { data } = await reviewMutation.mutateAsync({ report, action, note: (notes[report.id] ?? '').trim() || null });
            setMessage(data.message ?? t("تصمیم ثبت شد."));
            setConfirmRemovalId(null);
            setNotes((current) => { const next = { ...current }; delete next[report.id]; return next; });
            await queryClient.invalidateQueries({ queryKey: ['admin', 'message-reports', user?.id] });
        } catch (e) {
            setActionError(t(e.response?.data?.message ?? "ثبت تصمیم انجام نشد."));
        }
    };
    const numberLocale = locale === 'fa' ? 'fa-IR' : 'en-US';
    const removal = {
        action: 'remove_message',
        label: t("حذف پیام"),
        confirmTitle: t("حذف پیام را تأیید می‌کنید؟"),
        confirmText: t("این اقدام پیام گزارش‌شده را حذف می‌کند. فقط در صورت احراز تخلف آن را ادامه دهید."),
        confirmLabel: t("بله، حذف پیام"),
    };

    return (
        <WorkspacePage
            eyebrow={t("ایمنی گفتگوها")}
            title={t("گزارش‌های پیام")}
            description={t("گزارش‌ها را با توجه به زمینه گفتگو بررسی کنید. حذف پیام یک اقدام برگشت‌ناپذیر در این پنل است و پیش از اجرا تأیید جداگانه می‌خواهد.")}
            actions={<Button variant="outline" size="sm" onClick={load} loading={loading}>{t("به‌روزرسانی")}</Button>}
        >
            <StatGroup items={[
                { label: t("گزارش‌های این صفحه"), value: result?.data?.length?.toLocaleString(numberLocale) },
                { label: t("کل گزارش‌ها"), value: result?.total?.toLocaleString(numberLocale) },
            ]} />
            {message && <SuccessState title={message} />}
            {error && <ErrorState title={t("عملیات انجام نشد")} description={error} onRetry={load} />}
            {loading ? <MessageReportsSkeleton count={3} /> : !result?.data?.length ? (
                <EmptyState title={t("گزارش بازی وجود ندارد")} description={t("گزارش‌های جدید پس از ثبت از سوی یکی از طرفین گفتگو در اینجا نمایش داده می‌شوند.")} />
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
                                removal={report.message ? removal : null}
                                confirmingRemoval={confirmRemovalId === report.id}
                                onCancelRemoval={() => setConfirmRemovalId(null)}
                            >
                                {report.message ? (
                                    <ReportQuote label={t("محتوای مورد گزارش")}>
                                        <blockquote className="rd-type-small whitespace-pre-line leading-7">{report.message.body ?? t('متن پیام حذف شده است.')}</blockquote>
                                    </ReportQuote>
                                ) : <Text size="xs" color="muted">{t('متن پیام مرتبط در دسترس نیست.')}</Text>}
                            </ReportCard>
                        ))}
                    </div>
                    <Pagination currentPage={result.current_page ?? page} lastPage={result.last_page ?? 1} onPageChange={(next) => { setConfirmRemovalId(null); setParams(next > 1 ? { page: String(next) } : {}); }} disabled={loading || busyId !== null} />
                </>
            )}
        </WorkspacePage>
    );
}
