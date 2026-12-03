import { LoaderCircle } from 'lucide-react';
import { useLanguage } from '../../../shared/i18n';
import { Button, Notice } from '../../../shared/ui';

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
    const retry = (onClick) => <Button variant="ghost" size="sm" onClick={onClick} className="shrink-0 font-bold underline underline-offset-4">{t('تلاش دوباره')}</Button>;

    return (
        <>
            {notice && <Notice role="status">{notice}</Notice>}
            {error && <Notice tone="danger" role="alert">{t(error)}</Notice>}
            {inboxError && <Notice tone="danger" role="alert" action={retry(onRetryInbox)}>{t('دریافت گفتگوها انجام نشد. دوباره تلاش کنید.')}</Notice>}
            {directStartLoading && (
                <Notice tone="muted" role="status">
                    <LoaderCircle size={16} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />{t('در حال آماده‌سازی گفتگوی مستقیم و اتصال آن به اثر…')}
                </Notice>
            )}
            {directStartError && <Notice tone="danger" role="alert" action={retry(onRetryDirectStart)}>{t(directStartError)}</Notice>}
        </>
    );
}
