import { useState } from 'react';
import { useLanguage } from '../../../shared/i18n';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '../../../shared/api/httpClient';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../../../shared/auth';
import { Badge, Button, EmptyState, ErrorState, FormField, Pagination, SuccessState, TextareaField, PageHeader, Container } from '../../../shared/ui';
import { MessageReportsSkeleton } from '../components/skeletons';
import { api, dateLabel } from '../model/adminUtils';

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
        ? (reportsQuery.error.response?.status === 403 ? t("admin.youDoNotHavePermissionToAccessMessageReports") : t("admin.couldNotLoadReports"))
        : '');
    const review = async (report, action) => {
        if (action === 'remove_message' && confirmRemovalId !== report.id) {
            setConfirmRemovalId(report.id);
            return;
        }
        setActionError(''); setMessage('');
        try {
            const { data } = await reviewMutation.mutateAsync({ report, action, note: (notes[report.id] ?? '').trim() || null });
            setMessage(data.message ? t(data.message) : t("admin.decisionSaved"));
            setConfirmRemovalId(null);
            setNotes((current) => { const next = { ...current }; delete next[report.id]; return next; });
            await queryClient.invalidateQueries({ queryKey: ['admin', 'message-reports', user?.id] });
        } catch (e) {
            setActionError(t(e.response?.data?.message ?? 'errors.request'));
        }
    };
    return <div className="w-full">
        <PageHeader title={t("admin.messageReports")} description={t("admin.reviewReportsInTheContextOfTheirConversationsDe")} actions={<Button variant="outline" size="sm" onClick={load} loading={loading}>{t("admin.refresh")}</Button>} />
        <Container as="section" width="wide" className="space-y-6">
        <div className="grid gap-3 sm:grid-cols-2">
            <div className="border-y border-border bg-transparent py-4"><p className="text-xs text-muted">{t("admin.reportsOnThisPage")}</p><p className="mt-2 text-2xl font-black tabular-nums">{result?.data?.length?.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US') ?? '—'}</p></div>
            <div className="border border-border bg-paper p-4"><p className="text-xs text-muted">{t("admin.totalReports")}</p><p className="mt-2 text-2xl font-black tabular-nums">{result?.total?.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US') ?? '—'}</p></div>
        </div>
        {message && <SuccessState title={message} />}{error && <ErrorState title={t("admin.actionFailed")} description={error} onRetry={load} />}
        {loading ? <MessageReportsSkeleton count={3} /> : !result?.data?.length ? <EmptyState title={t("admin.noReportsToDisplay")} description={t("admin.newReportsAppearHereAfterAParticipantSubmitsThe")} /> : <>
            <div className="space-y-4">{result.data.map((report) => {
                const isOpen = report.status === 'open';
                const confirmingRemoval = confirmRemovalId === report.id;
                return <article key={report.id} className="overflow-hidden border-t border-border bg-transparent pt-1">
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border py-5">
                        <div><p className="text-xs font-bold text-terracotta-strong">{t('admin.reportNumber')} {report.id}</p><h2 className="mt-1 font-black">{report.reason}</h2><p className="mt-2 text-xs text-muted" >{t('admin.reportedBy')} {report.reporter?.name ?? t("admin.user")} · {dateLabel(report.created_at, locale)}</p></div>
                        <Badge variant={isOpen ? 'warning' : report.status === 'dismissed' ? 'neutral' : 'success'}>{isOpen ? t("admin.awaitingReview") : report.status === 'dismissed' ? t("admin.dismissReport") : t("admin.reviewed")}</Badge>
                    </div>
                    <div className="space-y-5 py-5">
                        {report.details && <div><p className="text-xs font-bold text-muted">{t("admin.reportDetails")}</p><p className="mt-2 whitespace-pre-line text-sm leading-7">{report.details}</p></div>}
                        {report.message ? <div className="border-s-2 border-terracotta bg-surface-muted/50 p-4 sm:p-5"><p className="text-[11px] font-bold tracking-wide text-muted">{t("admin.reportedContent")}</p><blockquote className="mt-2 whitespace-pre-line text-sm leading-7">{report.message.body ?? t('admin.theMessageTextHasBeenDeleted')}</blockquote></div> : <p className="text-xs text-muted" >{t('admin.theRelatedMessageIsUnavailable')}</p>}
                        {isOpen && <>
                            <FormField label={t("admin.reviewNoteOptional")}><TextareaField value={notes[report.id] ?? ''} onChange={(event) => setNotes((current) => ({ ...current, [report.id]: event.target.value }))} maxLength={1000} rows={2} placeholder={t("admin.briefDecisionOrReviewContext")} /></FormField>
                            <div className="flex flex-wrap gap-2">
                                <Button size="sm" variant="primary" disabled={busyId !== null} loading={busyId === report.id} onClick={() => review(report, 'reviewed')}>{t("admin.markReviewed")}</Button>
                                <Button size="sm" variant="outline" disabled={busyId !== null} onClick={() => review(report, 'dismissed')}>{t("admin.dismissReport")}</Button>
                                {report.message && <Button size="sm" variant="danger" disabled={busyId !== null} onClick={() => review(report, 'remove_message')}>{t("admin.deleteMessage")}</Button>}
                            </div>
                            {confirmingRemoval && <div className="border border-[color:color-mix(in_srgb,var(--color-danger)_30%,transparent)] bg-[color:color-mix(in_srgb,var(--color-danger)_5%,transparent)] p-4">
                                <p className="text-sm font-bold text-ink">{t("admin.confirmMessageDeletion")}</p>
                                <p className="mt-1 text-xs leading-6 text-muted">{t("admin.thisActionDeletesTheReportedMessageContinueOnly")}</p>
                                <div className="mt-3 flex flex-wrap gap-2"><Button size="sm" variant="danger" disabled={busyId !== null} loading={busyId === report.id} onClick={() => review(report, 'remove_message')}>{t("admin.yesDeleteMessage")}</Button><Button size="sm" variant="ghost" disabled={busyId !== null} onClick={() => setConfirmRemovalId(null)}>{t("admin.cancel")}</Button></div>
                            </div>}
                        </>}
                    </div>
                </article>;
            })}</div>
            <Pagination currentPage={result.current_page ?? page} lastPage={result.last_page ?? 1} onPageChange={(next) => { setConfirmRemovalId(null); setParams(next > 1 ? { page: String(next) } : {}); }} disabled={loading || busyId !== null} />
        </>}
        </Container>
    </div>;
}
