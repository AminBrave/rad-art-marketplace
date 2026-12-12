import { useEffect, useState } from 'react';
import { AlertTriangle, ImageOff } from 'lucide-react';
import { Button } from './controls';
import { useLanguage } from '../i18n';


const translateFeedbackValue = (value, t) => (
    typeof value === 'string' && /^[A-Za-z][A-Za-z0-9_-]*(?:\.[A-Za-z0-9_-]+)+$/.test(value)
        ? t(value)
        : value
);

const skeletonClasses = 'block bg-[linear-gradient(100deg,var(--color-skeleton-base)_25%,var(--color-skeleton-highlight)_42%,var(--color-skeleton-base)_62%)] [background-size:200%_100%] animate-skeleton-shimmer motion-reduce:animate-none';

export function Skeleton({ className = '', width, height = '1rem' }) {
    return (
        <span
            aria-hidden="true"
            className={`${skeletonClasses} ${className}`}
            style={{ width, height }}
        />
    );
}

export function SkeletonLines({ lines = 3, className = '' }) {
    const { t } = useLanguage();
    return (
        <div aria-label={t("common.loading")} role="status" className={`grid gap-3 ${className}`}>
            {Array.from({ length: lines }, (_, index) => (
                <Skeleton key={index} width={index === lines - 1 ? '68%' : '100%'} height="0.8rem" />
            ))}
            <span className="sr-only" >{t('common.loading')}</span>
        </div>
    );
}

export function EmptyState({ title, description, action, className = '' }) {
    const { t } = useLanguage();
    return (
        <section className={`grid justify-items-center gap-3  border border-dashed border-border bg-surface px-5 py-10 text-center ${className}`}>
            <span aria-hidden="true" className="h-2 w-10  bg-sand" />
            <h2 className="text-base font-bold text-ink">{translateFeedbackValue(title, t)}</h2>
            {description && <p className="max-w-lg text-sm leading-7 text-muted">{translateFeedbackValue(description, t)}</p>}
            {action}
        </section>
    );
}

export function ErrorState({ title = 'common.errorTitle', description, onRetry, retryLabel = 'common.retry', className = '' }) {
    const { t } = useLanguage();
    return (
        <section role="alert" className={`grid justify-items-start gap-3  border border-[color:color-mix(in_srgb,var(--color-danger)_30%,transparent)] bg-surface p-5 ${className}`}>
            <h2 className="font-bold text-danger">{translateFeedbackValue(title, t)}</h2>
            {description && <p className="text-sm leading-7 text-muted">{Array.isArray(description) ? description.map((value) => translateFeedbackValue(value, t)).join(' ') : translateFeedbackValue(description, t)}</p>}
            {onRetry && <Button variant="outline" size="sm" onClick={onRetry}>{t(retryLabel)}</Button>}
        </section>
    );
}

export function SuccessState({ title, description, className = '' }) {
    const { t } = useLanguage();
    return (
        <div role="status" className={` border border-border border-s-2 border-s-success bg-surface px-4 py-3 ${className}`}>
            <p className="font-semibold text-olive">{translateFeedbackValue(title, t)}</p>
            {description && <p className="mt-1 text-sm leading-6 text-muted">{translateFeedbackValue(description, t)}</p>}
        </div>
    );
}

export function PermissionState({ title = 'common.permissionDenied', description, className = '' }) {
    const { t } = useLanguage();
    return (
        <section role="status" className={` border border-border bg-surface-muted p-5 ${className}`}>
            <h2 className="font-bold text-ink">{translateFeedbackValue(title, t)}</h2>
            {description && <p className="mt-2 text-sm leading-7 text-muted">{translateFeedbackValue(description, t)}</p>}
        </section>
    );
}

export function UploadFeedback({ fileName, status = 'idle', progress = 0, message }) {
    const { t } = useLanguage();
    if (status === 'idle' && !message) return null;
    const safeProgress = Math.max(0, Math.min(100, Number(progress) || 0));
    const labels = {
        uploading: 'common.uploading',
        success: 'common.uploadComplete',
        error: 'common.uploadFailed',
    };

    return (
        <div className="grid gap-2  border border-border bg-paper p-3 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-ink">{fileName || t('common.selectedFile')}</span>
                <span className={status === 'error' ? 'text-danger' : status === 'success' ? 'text-olive' : 'text-muted'}>
                    {t(labels[status] ?? message)}
                </span>
            </div>
            {status === 'uploading' && (
                <div
                    role="progressbar"
                    aria-label={t('common.uploadProgress')}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={safeProgress}
                    className="h-2 overflow-hidden  bg-surface-muted"
                >
                    <span className="block h-full bg-terracotta transition-[width]" style={{ width: `${safeProgress}%` }} />
                </div>
            )}
            {message && <p className="text-xs leading-6 text-muted">{t(message)}</p>}
        </div>
    );
}

export function Toast({ open, title, description, variant = 'info', onDismiss, duration = Infinity }) {
    const { t } = useLanguage();
    const [internalOpen, setInternalOpen] = useState(true);
    const isOpen = open ?? internalOpen;
    const variants = {
        success: 'border-s-success',
        error: 'border-s-danger',
        info: 'border-s-terracotta',
    };

    const dismiss = () => {
        if (open === undefined) setInternalOpen(false);
        onDismiss?.();
    };

    useEffect(() => {
        if (!isOpen || !Number.isFinite(duration) || duration <= 0) return undefined;
        const timeoutId = window.setTimeout(() => {
            if (open === undefined) setInternalOpen(false);
            onDismiss?.();
        }, duration);
        return () => window.clearTimeout(timeoutId);
    }, [duration, isOpen, onDismiss, open]);

    if (!isOpen) return null;

    return (
        <div
            role={variant === 'error' ? 'alert' : 'status'}
            aria-live={variant === 'error' ? 'assertive' : 'polite'}
            className={`fixed top-4 start-4 z-[100] flex w-[min(24rem,calc(100vw-2rem))] items-start justify-between gap-4 border-s-4 border-border bg-paper p-4 text-ink shadow-soft ${variants[variant] ?? variants.info}`}
        >
            <div>
                <p className="font-bold text-ink">{t(title)}</p>
                {description && <p className="mt-1 text-sm leading-6 text-muted">{t(description)}</p>}
            </div>
            {onDismiss && (
                <Button
                    variant="ghost"
                    type="button"
                    onClick={dismiss}
                    aria-label={t("common.dismissNotification")}
                    className="min-h-0 px-2 py-1 text-muted hover:bg-surface-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
                >
                    ×
                </Button>
            )}
        </div>
    );
}


export function MediaImage({
    src,
    alt = '',
    className = '',
    imageClassName = '',
    loading = 'lazy',
    decoding = 'async',
    fetchPriority,
    width,
    height,
    variant,
}) {
    const { t } = useLanguage();
    const imageSrc = src && variant
        ? `${src}${src.includes('?') ? '&' : '?'}variant=${encodeURIComponent(variant)}`
        : src;
    const [loadedSrc, setLoadedSrc] = useState(null);
    const [failedSrc, setFailedSrc] = useState(null);
    const loaded = Boolean(imageSrc) && loadedSrc === imageSrc;
    const failed = Boolean(imageSrc) && failedSrc === imageSrc;
    const unavailable = !imageSrc || failed;

    return (
        <span
            className={`relative isolate block overflow-hidden bg-surface-muted ${unavailable ? 'min-h-32' : ''} ${className}`}
            aria-busy={!loaded && !unavailable}
        >
            {unavailable ? (
                <span
                    role={alt ? 'img' : 'status'}
                    aria-label={alt ? `${alt}: ${t('common.imageUnavailable')}` : undefined}
                    className="absolute inset-0 grid min-h-32 place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_18%_20%,color-mix(in_srgb,var(--color-sand)_55%,transparent),transparent_42%),radial-gradient(ellipse_at_82%_78%,color-mix(in_srgb,var(--color-terracotta)_18%,transparent),transparent_45%),linear-gradient(135deg,var(--color-paper),var(--color-surface-muted))] text-center"
                >
                    <span aria-hidden="true" className="pointer-events-none absolute -end-8 -top-10 h-36 w-36  border border-terracotta/20" />
                    <span aria-hidden="true" className="pointer-events-none absolute -start-10 -bottom-16 h-44 w-44  border border-sand/70" />
                    <span className="relative z-10 flex flex-col items-center gap-2 px-4 pb-10 text-sm font-semibold text-muted">
                        <span className="grid h-14 w-14 place-items-center  border border-terracotta/30 bg-paper/80 text-terracotta shadow-sm">
                            <ImageOff size={27} strokeWidth={1.5} aria-hidden="true" />
                        </span>
                        <span className="tracking-wide" >{t('common.imageUnavailable')}</span>
                    </span>
                    <span
                        role="note"
                        className="absolute inset-x-0 bottom-0 z-20 flex items-start gap-2 border-t border-danger bg-danger px-3 py-2 text-start text-[11px] font-medium leading-5 text-white shadow-lg"
                       
                    >
                        <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                        <span className="min-w-0">
                            <span className="block font-bold" >{t('common.imageDisplayError')}</span>
                            <span className="block opacity-95">
                                {imageSrc
                                    ? t('common.theFileCouldNotBeFoundOrLoaded')
                                    : t('common.noImageUrlWasProvided')}
                            </span>
                        </span>
                    </span>
                </span>
            ) : (
                <>
                    {!loaded && <span aria-hidden="true" className={`${skeletonClasses} absolute inset-0 h-full w-full `} />}
                    <img
                        src={imageSrc}
                        alt={alt}
                        loading={loading}
                        decoding={decoding}
                        fetchpriority={fetchPriority}
                        width={width}
                        height={height}
                        onLoad={() => setLoadedSrc(imageSrc)}
                        onError={() => setFailedSrc(imageSrc)}
                        className={`absolute inset-0 block h-full w-full object-cover transition-opacity duration-200 ${loaded ? 'opacity-100' : 'opacity-0'} ${imageClassName}`}
                    />
                </>
            )}
        </span>
    );
}
