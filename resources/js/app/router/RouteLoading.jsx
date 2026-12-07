import { useLocation } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import { Container, FormFieldSkeleton, Section, Skeleton } from '../../shared/ui';
import { cn } from '../../lib/utils';
import { ArtworkCardSkeleton, ArtworkDetailSkeleton } from '../../features/artworks';
import { ArtistCardSkeleton, ArtistProfileSkeleton } from '../../features/artists';
import {
    AdminDashboardSkeleton, ArtworkModerationSkeleton, AdminUserCardsSkeleton,
    MessageReportsSkeleton, AdminEditorialSkeleton,
} from '../../features/admin';
import { ArtistWorkspaceOverviewSkeleton, ArtworkStudioListSkeleton } from '../../features/artist';
import { BuyerDashboardSkeleton } from '../../features/buyer';
import { ConversationInboxSkeleton, MessageHistorySkeleton } from '../../features/messaging';
import { CollectionCardSkeleton, CollectionDetailSkeleton } from '../../features/collections';
import { HomePageSkeleton } from '../../features/home';

/** Placeholder for a page's eyebrow + title + description (and an optional header action). */
function PageHeadingSkeleton({ action = false, ink = false }) {
    return (
        <div className={cn('mb-8 flex items-center justify-between gap-5 border-b pb-6', ink ? 'border-ink' : 'border-border')}>
            <div className="grid min-w-0 flex-1 gap-3">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-9 w-2/3 max-w-sm" />
                <Skeleton className="h-4 w-full max-w-xl" />
            </div>
            {action && <Skeleton className="h-10 w-28 shrink-0" />}
        </div>
    );
}

/** Placeholder for StatGroup (two headline numbers). */
function StatPairSkeleton() {
    return (
        <dl aria-hidden="true" className="mb-4 grid grid-cols-2 gap-4 border-y border-border py-4 sm:max-w-xl sm:gap-8">
            {[0, 1].map((item) => <div key={item}><Skeleton className="h-3 w-28" /><Skeleton className="mt-2 h-8 w-16" /></div>)}
        </dl>
    );
}

export function WorkspaceAuthLoading({ children }) {
    const { pathname } = useLocation();
    const isMessagingRoute = pathname.endsWith('/messages');
    const navigationCount = pathname.startsWith('/dashboard/buyer') ? 3 : 5;
    const navigationItems = Array.from({ length: navigationCount }, (_, index) => index);

    return (
        <div
            className={isMessagingRoute ? 'flex h-dvh flex-col overflow-hidden bg-canvas text-ink' : 'min-h-screen bg-canvas text-ink'}
            aria-busy="true"
        >
            <header className="sticky top-0 z-40 shrink-0 border-b border-border bg-paper shadow-soft">
                <div className="mx-auto flex min-h-18 max-w-content items-center justify-between gap-3 px-page-gutter sm:min-h-20 sm:gap-4" aria-hidden="true">
                    <div className="flex min-w-0 items-center gap-2">
                        <Skeleton className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" />
                        <Skeleton className="h-5 w-24" />
                    </div>
                    <Skeleton className="h-11 w-11 shrink-0" />
                </div>
            </header>

            <div className={isMessagingRoute
                ? 'mx-auto flex h-[calc(100dvh-4.5rem-var(--workspace-bottom-nav-height)-env(safe-area-inset-bottom))] sm:h-[calc(100dvh-5rem-var(--workspace-bottom-nav-height)-env(safe-area-inset-bottom))] w-full min-w-0 max-w-content px-page-gutter py-3 sm:py-4 lg:py-6'
                : 'mx-auto w-full max-w-content px-page-gutter py-5 pb-[calc(var(--workspace-bottom-nav-height)+env(safe-area-inset-bottom)+1rem)] sm:py-8 sm:pb-[calc(var(--workspace-bottom-nav-height)+2rem)]'}>
                <main className={isMessagingRoute ? 'flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden' : 'min-w-0'}>
                    {children}
                </main>
            </div>

            <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-paper pb-[env(safe-area-inset-bottom)] shadow-raised lg:inset-x-auto lg:left-1/2 lg:bottom-6 lg:w-[min(54rem,calc(100vw_-_3rem))] lg:-translate-x-1/2 lg:border lg:pb-0" aria-hidden="true">
                <div className="mx-auto grid h-(--workspace-bottom-nav-primary-height) w-full grid-flow-col auto-cols-fr gap-1 px-2 lg:h-16 lg:px-3">
                    {navigationItems.map((item) => (
                        <div key={item} className="flex flex-col items-center justify-center gap-1">
                            <Skeleton className="h-5 w-5" />
                            <Skeleton className="h-2 w-10" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export function RouteLoading({ label = 'در حال آماده‌سازی صفحه…' }) {
    const { t } = useLanguage();
    const { pathname, search } = useLocation();
    const isWorkspace = pathname === '/dashboard' || pathname.startsWith('/dashboard/') || pathname.startsWith('/admin');
    const hasHeaderAction = ['/admin/artworks', '/admin/users', '/admin/message-reports'].includes(pathname);
    const isArtworkDetail = /^\/artworks\/[^/]+/.test(pathname);
    const isArtistProfile = /^\/artists\/[^/]+/.test(pathname);
    const isCollectionDetail = /^\/collections\/[^/]+/.test(pathname);
    const isMessaging = /^\/dashboard\/(artist|buyer)\/messages$/.test(pathname);
    const requestedConversationId = Number(new URLSearchParams(search).get('conversation'));
    const hasRequestedConversation = Number.isSafeInteger(requestedConversationId) && requestedConversationId > 0;

    if (pathname === '/') return <HomePageSkeleton />;
    if (isArtworkDetail) return <ArtworkDetailSkeleton />;
    if (isArtistProfile) return <ArtistProfileSkeleton />;
    if (isCollectionDetail) return <CollectionDetailSkeleton />;
    if (pathname === '/admin') return <AdminDashboardSkeleton />;
    if (pathname === '/dashboard/artist') return <ArtistWorkspaceOverviewSkeleton />;
    if (pathname === '/dashboard/buyer') return <BuyerDashboardSkeleton />;

    if (pathname === '/login' || pathname === '/register') {
        const registering = pathname === '/register';
        return (
            <Container as="div" width="reading" className="py-12" role="status" aria-live="polite" aria-busy="true" aria-label="در حال آماده‌سازی فرم حساب کاربری">
                <section className="border-y border-ink bg-paper p-6 sm:p-9">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="mt-5 h-8 w-2/3" />
                    <div className="mt-6 flex gap-5 border-b border-border pb-4"><Skeleton className="h-4 w-12" /><Skeleton className="h-4 w-16" /></div>
                    <div className="mt-6 grid gap-4">
                        {registering && <><FormFieldSkeleton /><FormFieldSkeleton /></>}
                        <FormFieldSkeleton />
                        <FormFieldSkeleton />
                        {registering && <FormFieldSkeleton />}
                        <Skeleton className="h-12 w-full" />
                    </div>
                    <Skeleton className="mt-5 h-3 w-4/5" />
                </section>
            </Container>
        );
    }

    if (pathname === '/dashboard/artist/profile') {
        return (
            <Container as="div" width="wide" className="min-h-[65vh] py-10 lg:py-14" role="status" aria-live="polite" aria-busy="true" aria-label={t(label)}>
                <span className="sr-only">{t(label)}</span>
                <PageHeadingSkeleton ink />
                <section className="grid gap-4 sm:grid-cols-2">
                    <FormFieldSkeleton className="sm:col-span-2" />
                    <FormFieldSkeleton className="sm:col-span-2" controlClassName="h-28" />
                    <FormFieldSkeleton />
                    <FormFieldSkeleton />
                    <FormFieldSkeleton className="sm:col-span-2" />
                    <div className="sm:col-span-2"><Skeleton className="h-5 w-48" /><Skeleton className="mt-4 h-11 w-36" /></div>
                </section>
            </Container>
        );
    }

    if (isMessaging) {
        return (
            <section className="flex h-full min-h-0 min-w-0 w-full flex-col overflow-hidden font-sans" role="status" aria-live="polite" aria-busy="true" aria-label={label}>
                <div className="grid h-full min-h-0 w-full min-w-0 flex-1 grid-cols-1 grid-rows-[minmax(0,1fr)] overflow-hidden border-y border-border bg-surface lg:grid-cols-[minmax(17rem,21rem)_minmax(0,1fr)]">
                    <aside className={hasRequestedConversation ? 'hidden h-full min-h-0 flex-col border-e-0 border-border bg-paper md:border-e lg:flex' : 'flex h-full min-h-0 flex-col border-e-0 border-border bg-paper md:border-e'}>
                        <div className="shrink-0 border-b border-border bg-paper px-4 py-4 sm:px-5">
                            <div className="flex items-start justify-between gap-3"><div className="grid min-w-0 flex-1 gap-2"><Skeleton className="h-4 w-20" /><Skeleton className="h-3 w-40" /></div><Skeleton className="h-6 w-16" /></div>
                        </div>
                        <div className="shrink-0 space-y-3 border-b border-border bg-paper px-3 py-3 sm:px-4">
                            <Skeleton className="h-10 w-full" />
                            <div className="grid grid-cols-3 gap-0 border-b border-border"><Skeleton className="h-10" /><Skeleton className="h-10" /><Skeleton className="h-10" /></div>
                        </div>
                        <ConversationInboxSkeleton count={6} announce={false} className="min-h-0 flex-1" />
                    </aside>
                    <div className={hasRequestedConversation ? 'flex h-full min-h-0 min-w-0 flex-col bg-canvas' : 'hidden h-full min-h-0 min-w-0 flex-col bg-canvas lg:flex'}>
                        {hasRequestedConversation ? <>
                            <div className="flex items-center gap-3 border-b border-border p-5"><Skeleton className="h-10 w-10 shrink-0" /><div className="grid min-w-0 flex-1 gap-2"><Skeleton className="h-4 w-40" /><Skeleton className="h-3 w-28" /></div><Skeleton className="h-8 w-8" /></div>
                            <div className="border-b border-border bg-paper px-4 py-3 sm:px-5"><Skeleton className="h-3 w-28" /></div>
                            <MessageHistorySkeleton count={5} announce={false} className="min-h-0 flex-1 overflow-y-auto overscroll-contain" />
                            <div className="border-t border-border bg-paper px-2.5 pb-[max(.5rem,env(safe-area-inset-bottom))] pt-2 sm:px-3 sm:py-2"><Skeleton className="h-12 w-full" /></div>
                        </> : <div className="m-auto p-8 text-center"><Skeleton className="h-4 w-56" /></div>}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <Container as="div" width="wide" className="min-h-[65vh] py-10 lg:py-14" role="status" aria-live="polite" aria-busy="true" aria-label={label}>
            <span className="sr-only">{label}</span>
            <PageHeadingSkeleton action={hasHeaderAction} />
            {pathname === '/artworks' ? (
                <>
                    <Section bleed className="mb-7 border-y border-divider-section bg-surface-muted py-4 sm:py-5"><Container width="wide" className="grid gap-3 sm:grid-cols-[minmax(0,1.5fr)_repeat(2,minmax(0,1fr))]">
                        <Skeleton className="h-11 w-full" /><Skeleton className="h-11 w-full" /><Skeleton className="h-11 w-full" />
                    </Container></Section>
                    <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {[0, 1, 2, 3, 4, 5].map((item) => <ArtworkCardSkeleton key={item} />)}
                    </section>
                </>
            ) : pathname === '/artists' ? (
                <>
                    <Section bleed className="rd-tone-hero mb-8 border-y border-border py-10"><Container width="wide" className="grid gap-4 px-6 sm:px-10">
                        <Skeleton className="h-3 w-28" /><Skeleton className="h-10 w-2/3 max-w-lg" /><Skeleton className="h-4 w-full max-w-2xl" /><Skeleton className="h-11 w-full max-w-2xl" />
                    </Container></Section>
                    <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {[0, 1, 2, 3, 4, 5].map((item) => <ArtistCardSkeleton key={item} />)}
                    </section>
                </>
            ) : pathname === '/collections' ? (
                <CollectionCardSkeleton count={6} announce={false} />
            ) : pathname === '/admin/artworks' ? (
                <>
                    <div className="mb-6 flex flex-wrap gap-2" aria-hidden="true">{[0, 1, 2, 3].map((item) => <Skeleton key={item} className="h-10 w-28" />)}</div>
                    <ArtworkModerationSkeleton count={4} announce={false} />
                </>
            ) : pathname === '/admin/users' ? (
                <>
                    <StatPairSkeleton />
                    <div className="mb-6 grid gap-2 border-s-2 border-sand bg-surface-muted p-4"><Skeleton className="h-3 w-full" /><Skeleton className="h-3 w-4/5" /></div>
                    <AdminUserCardsSkeleton count={4} announce={false} />
                </>
            ) : pathname === '/admin/message-reports' ? (
                <>
                    <StatPairSkeleton />
                    <MessageReportsSkeleton count={3} announce={false} />
                </>
            ) : pathname === '/admin/editorial' ? (
                <AdminEditorialSkeleton announce={false} />
            ) : pathname === '/dashboard/artist/artworks' || pathname === '/dashboard/artist/artworks/new' ? (
                <>
                    <section className="border border-border bg-paper p-5 sm:p-7">
                        <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-border pb-5"><Skeleton className="h-6 w-36" /><Skeleton className="h-4 w-64 max-w-full" /></div>
                        <div className="grid gap-5 sm:grid-cols-2">
                            {[0, 1, 2, 3, 4, 5, 6].map((item) => <FormFieldSkeleton key={item} />)}
                            <FormFieldSkeleton className="sm:col-span-2" controlClassName="h-28" />
                            <div className="grid gap-2 sm:col-span-2"><Skeleton className="h-4 w-36" /><Skeleton className="h-11 w-full" /><Skeleton className="h-3 w-2/3 max-w-md" /><Skeleton className="h-3 w-1/2 max-w-sm" /></div>
                            <Skeleton className="h-11 w-40 sm:col-span-2" />
                        </div>
                    </section>
                    <section className="mt-7 space-y-4">
                        <div className="flex items-center justify-between gap-3"><Skeleton className="h-6 w-40" /><Skeleton className="h-9 w-28" /></div>
                        <ArtworkStudioListSkeleton count={3} announce={false} />
                    </section>
                </>
            ) : /^\/(about|help|contact)$/.test(pathname) ? (
                <section className="grid gap-6">
                    {[0, 1, 2].map((item) => <div key={item} className="grid gap-3 border-b border-border pb-6"><Skeleton className="h-6 w-48" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /></div>)}
                </section>
            ) : (
                <>
                    {isWorkspace && <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{[0, 1, 2].map((item) => <Skeleton key={item} className="h-28 w-full" />)}</div>}
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {[0, 1, 2, 3, 4, 5].map((item) => <div key={item} className="overflow-hidden border border-border bg-paper"><Skeleton className="aspect-3/4 w-full" /><div className="grid gap-3 p-4"><Skeleton className="h-3 w-20" /><Skeleton className="h-5 w-4/5" /><Skeleton className="h-4 w-2/5" /></div></div>)}
                    </div>
                </>
            )}
        </Container>
    );
}
