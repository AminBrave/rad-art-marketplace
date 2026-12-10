import { LoaderCircle } from 'lucide-react';
import { useLanguage } from '../../../shared/i18n';
import { Button } from '../../../shared/ui';

export default function MessagingStatusBanners({
    notice,
    error,
    inboxError,
    directStartLoading,
    directStartError,
    onRetryInbox,
    onRetryDirectStart,
}) {
    const { t } = useLanguage();
    return (
        <>
            {notice && <p role="status" className="rounded-md border border-border bg-surface-muted p-3 text-sm">{notice}</p>}
            {error && <p role="alert" className="rounded-md border border-[color:color-mix(in_srgb,var(--color-danger)_30%,transparent)] bg-danger-surface p-3 text-sm text-danger" >{t(error)}</p>}
            {inboxError && <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[color:color-mix(in_srgb,var(--color-danger)_30%,transparent)] bg-danger-surface p-3 text-sm text-danger"><span>{t("messaging.could-not-load-conversations-please-try-again")}</span><Button variant="ghost" type="button" onClick={onRetryInbox} className="shrink-0 font-bold underline underline-offset-4">{t("messaging.try-again")}</Button></div>}
            {directStartLoading && <div role="status" className="flex items-center gap-3 rounded-md border border-border bg-surface-muted p-3 text-sm text-muted"><LoaderCircle size={16} className="animate-spin" aria-hidden="true" />{t('messaging.preparing-the-direct-conversation-and-linking-it-to-the')}</div>}
            {directStartError && <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[color:color-mix(in_srgb,var(--color-danger)_30%,transparent)] bg-danger-surface p-3 text-sm text-ink"><span >{t(directStartError)}</span><Button variant="ghost" type="button" onClick={onRetryDirectStart} className="shrink-0 font-bold text-terracotta-strong underline underline-offset-4">{t("messaging.try-again")}</Button></div>}
        </>
    );
}
