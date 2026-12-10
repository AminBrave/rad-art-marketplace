import { useLanguage } from '../../../shared/i18n';
import { Skeleton, Container } from '../../../shared/ui';
import { ArtworkCardSkeleton } from '../../artworks';
export function ArtistCardSkeleton({ className = '' }) {
    return (
        <article aria-hidden="true" className={`grid min-w-0 content-start gap-3 border-y border-border bg-transparent py-5 sm:py-6 ${className}`}>
            <div className="flex items-start justify-between gap-4">
                <Skeleton className="h-16 w-16 shrink-0 " />
                <Skeleton className="mt-1 h-3 w-24 " />
            </div>
            <div className="mt-2 grid gap-2"><Skeleton className="h-7 w-2/3 " /><Skeleton className="h-3 w-1/3 " /></div>
            <div className="mt-1 grid gap-2"><Skeleton className="h-3 w-full " /><Skeleton className="h-3 w-11/12 " /><Skeleton className="h-3 w-3/4 " /></div>
            <div className="mt-3 flex items-center justify-between border-t border-border pt-4"><Skeleton className="h-4 w-28 " /><Skeleton className="h-3 w-3 " /></div>
        </article>
    );
}

export function ArtistProfileSkeleton() {
    const { t } = useLanguage();
    return (
        <div className="w-full min-h-[65vh]" role="status" aria-busy="true" aria-label={t('artists.loadingProfile')}>
            <span className="sr-only">{t('artists.loadingProfile')}</span>
            <section aria-hidden="true" className="rd-hero-surface relative isolate overflow-hidden border-y border-[color:var(--rd-hero-line)] rd-bleed">
                <span className="rd-hero-grid pointer-events-none absolute inset-0" />
                <Container width="wide" className="relative py-6 sm:py-9 lg:py-12">
                    <div className="mb-6 flex items-center gap-2 border-b border-[color:var(--rd-hero-line)] pb-3">
                        <Skeleton className="h-3 w-12" /><Skeleton className="h-3 w-2" /><Skeleton className="h-3 w-20" />
                    </div>
                    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-7 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-9">
                        <Skeleton className="aspect-square w-full rounded-xl" />
                        <div className="min-w-0">
                            <Skeleton className="h-8 w-2/3 max-w-md sm:h-12" />
                            <div className="mt-4 flex flex-wrap gap-5 border-y border-[color:var(--rd-hero-line)] py-3">
                                <Skeleton className="h-4 w-16" /><Skeleton className="h-4 w-24" /><Skeleton className="h-4 w-20" />
                            </div>
                            <div className="mt-4 grid max-w-3xl gap-2"><Skeleton className="h-3 w-full" /><Skeleton className="h-3 w-11/12" /><Skeleton className="h-3 w-3/4" /></div>
                            <div className="mt-5 flex flex-wrap gap-2"><Skeleton className="h-11 w-28" /><Skeleton className="h-10 w-24" /></div>
                        </div>
                    </div>
                </Container>
            </section>
            <Container width="wide" className="mt-12">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5"><div className="grid gap-2"><Skeleton className="h-8 w-44" /><Skeleton className="h-3 w-64 max-w-full" /></div><Skeleton className="h-3 w-24" /></div>
                <div className="mt-6 flex gap-2"><Skeleton className="h-10 w-24" /><Skeleton className="h-10 w-20" /><Skeleton className="h-10 w-28" /></div>
                <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{[0, 1, 2, 3, 4, 5, 6, 7].map((item) => <ArtworkCardSkeleton key={item} />)}</div>
            </Container>
        </div>
    );
}
