import { cn } from '../../../lib/utils';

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
