import { Container, Frame, Skeleton } from '../../../shared/ui';
import { cn } from '../../../lib/utils';

/** Skeletons reuse the real geometry (Frame, same gaps) so layout never shifts on load. */
export function ArtworkCardSkeleton({ className }) {
    return (
        <article aria-hidden="true" className={cn('grid min-w-0 gap-4', className)}>
            <Frame><Skeleton className="size-full" /></Frame>
            <div className="grid gap-2 border-b border-border pb-4">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-5 w-4/5" />
                <Skeleton className="h-4 w-2/5" />
                <Skeleton className="h-4 w-1/3" />
            </div>
        </article>
    );
}

export function ArtworkStudioListSkeleton({ count = 3, className, announce = true }) {
    return (
        <section
            role={announce ? 'status' : undefined}
            aria-live={announce ? 'polite' : undefined}
            aria-busy={announce ? 'true' : undefined}
            aria-label={announce ? 'در حال دریافت آثار هنرمند' : undefined}
            aria-hidden={announce ? undefined : 'true'}
            className={cn('grid gap-4 sm:grid-cols-2 xl:grid-cols-3', className)}
        >
            {Array.from({ length: count }, (_, index) => (
                <article key={index} className="min-w-0 overflow-hidden border-y border-border">
                    <Frame className="border-0 bg-surface-muted"><Skeleton className="size-full" /></Frame>
                    <div className="grid gap-3 p-4">
                        <div className="flex flex-wrap items-start justify-between gap-2"><Skeleton className="h-5 w-2/3" /><Skeleton className="h-6 w-20" /></div>
                        <Skeleton className="h-3 w-1/3" />
                        <div className="grid gap-2"><Skeleton className="h-3 w-full" /><Skeleton className="h-3 w-4/5" /></div>
                        <Skeleton className="h-9 w-28" />
                    </div>
                </article>
            ))}
        </section>
    );
}

export function ArtworkDetailSkeleton() {
    return (
        <Container width="wide" className="min-h-[65vh] py-10 lg:py-14" role="status" aria-busy="true" aria-label="در حال دریافت اثر هنری">
            <span className="sr-only">در حال دریافت اثر هنری…</span>
            <nav aria-hidden="true" className="flex items-center gap-2"><Skeleton className="h-3 w-10" /><Skeleton className="h-3 w-2" /><Skeleton className="h-3 w-20" /><Skeleton className="h-3 w-2" /><Skeleton className="h-3 w-16" /></nav>
            <article className="mt-7 grid items-start gap-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-10">
                <Frame className="p-3 sm:p-6 lg:p-8"><Skeleton className="size-full" /></Frame>
                <div className="border-y border-border py-6 sm:py-9 lg:sticky lg:top-28 lg:border-y-0 lg:py-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="mt-3 h-10 w-4/5 max-w-md sm:h-12" />
                    <Skeleton className="mt-3 h-4 w-2/5" />
                    <div className="mt-7 grid gap-2"><Skeleton className="h-3 w-full" /><Skeleton className="h-3 w-full" /><Skeleton className="h-3 w-11/12" /><Skeleton className="h-3 w-4/5" /></div>
                    <dl className="mt-7 grid grid-cols-2 gap-x-5 gap-y-6 border-y border-border py-6">{[0, 1, 2, 3].map((item) => <div key={item} className="grid gap-2"><Skeleton className="h-3 w-2/3" /><Skeleton className="h-4 w-4/5" /></div>)}</dl>
                    <Skeleton className="mt-5 h-4 w-2/3" />
                    <Skeleton className="mt-7 h-12 w-52" />
                </div>
            </article>
        </Container>
    );
}
