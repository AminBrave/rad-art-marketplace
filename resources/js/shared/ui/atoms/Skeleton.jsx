import { cn } from '../../../lib/utils';
import { useLanguage } from '../../i18n';

/**
 * ATOM — Skeleton. Size with Tailwind classes (`h-5 w-2/3`). Inline width/height
 * props remain for compatibility; the old default inline `height: 1rem` silently
 * overrode every `h-*` class, so it is now a class default (`h-4`) instead.
 */
export function Skeleton({ className, width, height }) {
    const style = width !== undefined || height ? { width, height } : undefined;
    return (
        <span
            aria-hidden="true"
            style={style}
            className={cn('block h-4 animate-skeleton-shimmer bg-[linear-gradient(100deg,var(--rd-skeleton-base)_25%,var(--rd-skeleton-highlight)_42%,var(--rd-skeleton-base)_62%)] bg-[length:200%_100%] motion-reduce:animate-none', className)}
        />
    );
}

/** A short paragraph placeholder; the last line is shorter. Announces itself as loading. */
export function SkeletonLines({ lines = 3, className }) {
    const { t } = useLanguage();
    return (
        <div aria-label={t("در حال بارگذاری")} role="status" className={cn("grid gap-3", className)}>
            {Array.from({ length: lines }, (_, index) => (
                <Skeleton key={index} width={index === lines - 1 ? "68%" : "100%"} height="0.8rem" />
            ))}
            <span className="sr-only">{t("در حال بارگذاری…")}</span>
        </div>
    );
}
