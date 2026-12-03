import { useLanguage } from '../../../shared/i18n';
import { Badge, Button, FormField, Heading, Notice, Text, TextareaField } from '../../../shared/ui';
import { dateLabel } from '../model/adminUtils';

/** The reported content, quoted. Shared by comment reports and message reports. */
export function ReportQuote({ label, children }) {
    return (
        <div className="grid gap-2 border-s-2 border-terracotta bg-surface-muted/50 p-4 sm:p-5">
            <Text size="xs" color="muted" className="font-bold">{label}</Text>
            {children}
        </div>
    );
}

/**
 * One report under review. `removal` describes the destructive action
 * ({ action, label, confirmTitle, confirmText, confirmLabel }) or is null when it does not apply.
 */
export function ReportCard({ report, note, onNoteChange, busyId, onReview, removal, confirmingRemoval, onCancelRemoval, children }) {
    const { t, locale } = useLanguage();
    const isOpen = report.status === 'open';
    const busy = busyId !== null;
    const statusLabel = isOpen ? t('در انتظار بررسی') : report.status === 'dismissed' ? t('رد گزارش') : t('بررسی‌شده');

    return (
        <article className="overflow-hidden border-t border-border pt-1">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border py-5">
                <div className="grid gap-1">
                    <Text size="xs" color="accent" className="font-bold">{t('گزارش شماره')} {report.id}</Text>
                    <Heading as="h2" size="md">{report.reason}</Heading>
                    <Text size="xs" color="muted" className="mt-1">{t('گزارش‌دهنده:')} {report.reporter?.name ?? t('کاربر')} · {dateLabel(report.created_at, locale)}</Text>
                </div>
                <Badge variant={isOpen ? 'warning' : report.status === 'dismissed' ? 'neutral' : 'success'}>{statusLabel}</Badge>
            </div>
            <div className="grid gap-5 py-5">
                {report.details && (
                    <div className="grid gap-2">
                        <Text size="xs" color="muted" className="font-bold">{t('شرح گزارش')}</Text>
                        <Text size="sm" className="whitespace-pre-line break-words leading-7">{report.details}</Text>
                    </div>
                )}
                {children}
                {isOpen && (
                    <>
                        <FormField label={t('یادداشت رسیدگی (اختیاری)')}>
                            <TextareaField value={note} onChange={(event) => onNoteChange(event.target.value)} maxLength={1000} rows={2} placeholder={t('خلاصه تصمیم یا زمینه بررسی…')} />
                        </FormField>
                        <div className="flex flex-wrap gap-2">
                            <Button size="sm" disabled={busy} loading={busyId === report.id} onClick={() => onReview('reviewed')}>{t('ثبت بررسی')}</Button>
                            <Button size="sm" variant="outline" disabled={busy} onClick={() => onReview('dismissed')}>{t('رد گزارش')}</Button>
                            {removal && <Button size="sm" variant="danger" disabled={busy} onClick={() => onReview(removal.action)}>{removal.label}</Button>}
                        </div>
                        {removal && confirmingRemoval && (
                            <Notice tone="danger" className="items-start p-4">
                                <div className="grid gap-1">
                                    <Text size="sm" className="font-bold">{removal.confirmTitle}</Text>
                                    <Text size="xs" color="muted" className="leading-6">{removal.confirmText}</Text>
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        <Button size="sm" variant="danger" disabled={busy} loading={busyId === report.id} onClick={() => onReview(removal.action)}>{removal.confirmLabel}</Button>
                                        <Button size="sm" variant="ghost" disabled={busy} onClick={onCancelRemoval}>{t('انصراف')}</Button>
                                    </div>
                                </div>
                            </Notice>
                        )}
                    </>
                )}
            </div>
        </article>
    );
}
