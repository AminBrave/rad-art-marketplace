import { useEffect, useRef, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from '../../shared/api/httpClient';
import { LogOut, Menu, X } from 'lucide-react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../shared/auth';
import { useLanguage } from '../../shared/i18n';
import {
    Button, Container, Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle,
    DialogTrigger, BrandLogo, Breadcrumbs,
} from '../../shared/ui';
import {
    AuthenticatedBottomNavigation, LanguageControl, NotificationBell, SidebarNavigation, ThemeControl,
    useBottomNavigationHeight,
} from './layoutNavigation';
import { publicDiscoveryLinks, publicInfoLinks, workspaceNavigationLabels, translateNavigationKey } from './navigationConfig';
import { PublicBreadcrumbContext } from '../../shared/ui/compositions';
import { getRouteBreadcrumbItems } from './routeBreadcrumbs';

export function WorkspaceLayout({ title, links, outletContext }) {
    useBottomNavigationHeight();
    const { user, logout } = useAuth();
    const { t, locale } = useLanguage();
    const { pathname } = useLocation();
    const queryClient = useQueryClient();
    const isMessagingRoute = pathname.endsWith('/messages');
    const unreadInboxEndpoint = user?.role === 'artist' ? '/api/v1/artist/conversations'
        : user?.role === 'buyer' ? '/api/v1/buyer/conversations' : null;
    const unreadInboxQuery = useQuery({
        queryKey: ['messaging', 'unread-conversations', user?.id],
        queryFn: async ({ signal }) => {
            const { data } = await axios.get(unreadInboxEndpoint, { params: { filter: 'unread' }, signal });
            return Number(data.total ?? 0);
        },
        enabled: Boolean(user?.id && unreadInboxEndpoint),
        staleTime: 15_000,
        refetchInterval: 30_000,
        refetchOnWindowFocus: true,
    });
    const unreadConversationCount = unreadInboxQuery.data ?? 0;
    const breadcrumbItems = getRouteBreadcrumbItems(pathname, t);
    const workspaceSectionLabel = user?.role === 'artist' ? t('navigation.artistWorkspace')
        : user?.role === 'admin' ? t('navigation.adminWorkspace') : t('navigation.buyerWorkspace');
    const wasMessagingRoute = useRef(isMessagingRoute);
    const baseWorkspaceLinks = user?.role === 'artist'
        ? links.map((item) => item.to === '/dashboard/artist/profile'
            ? (outletContext?.profile?.slug
                ? { ...item, to: '/artists/' + outletContext.profile.slug, label: 'navigation.profilePreview', shortLabel: 'navigation.profilePreviewShort' }
                : { ...item, label: 'navigation.completeProfile', shortLabel: 'navigation.completeProfileShort' })
            : item)
        : links;
    const workspaceLinks = baseWorkspaceLinks;
    const mobileWorkspaceLinks = workspaceLinks.filter((item) => item.mobilePrimary !== false);
    const [logoutFailed, setLogoutFailed] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const handleLogout = async () => {
        setMobileMenuOpen(false);
        setLogoutFailed(false);
        try {
            await logout();
        } catch {
            setLogoutFailed(true);
        }
    };

    useEffect(() => setMobileMenuOpen(false), [pathname]);

    useEffect(() => {
        if (wasMessagingRoute.current && !isMessagingRoute && unreadInboxEndpoint) {
            void queryClient.invalidateQueries({ queryKey: ['messaging', 'unread-conversations', user?.id] });
        }
        wasMessagingRoute.current = isMessagingRoute;
    }, [isMessagingRoute, unreadInboxEndpoint, queryClient, user?.id]);

    return (
        <Dialog open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <div data-experience={user?.role ?? 'workspace'} className={isMessagingRoute ? "flex h-dvh flex-col overflow-hidden bg-canvas text-ink" : "min-h-screen bg-canvas text-ink"}>
            <header data-site-header className="sticky top-0 z-40 shrink-0 border-b border-divider-section bg-canvas">
                <Container as="div" width="wide" className="flex min-h-[var(--header-height)] items-center justify-between gap-2 sm:gap-5">
                    <Link to="/" className="group flex shrink-0 items-center text-ink no-underline" aria-label={t('common.brand.homeLink')}><BrandLogo /></Link>

                    <div className="flex shrink-0 items-center">
                        <DialogTrigger asChild>
                            <Button variant="ghost" type="button" aria-label={t('common.openAccountMenu')}
                                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-border-strong bg-paper text-ink transition-colors hover:border-terracotta hover:bg-surface-muted hover:text-terracotta-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                                <Menu size={21} aria-hidden="true" />
                            </Button>
                        </DialogTrigger>
                    </div>
                </Container>
                {logoutFailed && <Container width="wide" className="pb-3"><p role="alert" className="text-xs text-danger">{t('common.signOutFailed')}</p></Container>}
            </header>

            <DialogContent
                placement="drawer"
                className="flex min-h-0 flex-col p-0"
            >
                <div className="flex shrink-0 items-center justify-between border-b border-border px-4 py-5">
                    <div className="min-w-0">
                        <DialogTitle className="text-sm font-extrabold text-ink">{title}</DialogTitle>
                        <DialogDescription className="mt-1 max-w-48 truncate text-xs text-muted">{user?.name}</DialogDescription>
                    </div>
                    <DialogClose asChild>
                        <Button variant="ghost"
                            type="button"
                            aria-label={t('common.closeMenu')}
                            className="min-h-0 p-0 grid h-10 w-10 shrink-0 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
                        >
                            <X size={19} aria-hidden="true" />
                        </Button>
                    </DialogClose>
                </div>

                <div className="flex shrink-0 items-center gap-2 border-b border-border px-4 py-3"><LanguageControl /><ThemeControl />{user?.role !== "admin" && <NotificationBell user={user} onNavigate={() => setMobileMenuOpen(false)} />}</div>
                <SidebarNavigation
                    description={t('common.discoverArtArtistsAndYourWorkspace')}
                    sections={[
                        { label: t('common.discover'), items: publicDiscoveryLinks.map((item) => ({ ...item, label: translateNavigationKey(item.label, t) })) },
                        { label: workspaceSectionLabel, items: workspaceLinks.map((item) => ({
                            ...item,
                            label: translateNavigationKey(item.label ?? workspaceNavigationLabels[item.to], t),
                            ...(item.shortLabel ? { shortLabel: translateNavigationKey(item.shortLabel, t) } : {}),
                        })).concat([{ action: 'logout', label: t('common.signOut'), Icon: LogOut }]) },
                        { label: t('common.brand.name'), items: publicInfoLinks.map((item) => ({ ...item, label: translateNavigationKey(item.label, t) })) },
                    ]}
                    onNavigate={() => setMobileMenuOpen(false)}
                        onLogout={handleLogout}
                    unreadConversationCount={unreadConversationCount}
                    locale={locale}
                />
            </DialogContent>

            <div className={isMessagingRoute
                ? 'flex h-[calc(100dvh-4.5rem-var(--rd-bottom-nav-height))] sm:h-[calc(100dvh-5rem-var(--rd-bottom-nav-height))] w-full min-w-0'
                : 'w-full min-w-0 pb-[var(--rd-bottom-nav-clearance)]'}>
                <main className={isMessagingRoute ? 'flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden' : 'rd-workspace-main min-w-0 w-full'}>
                    {isMessagingRoute
                        ? <PublicBreadcrumbContext.Provider value={breadcrumbItems}><Outlet context={outletContext} /></PublicBreadcrumbContext.Provider>
                        : <div className="rd-page-frame rd-page-frame--workspace">
                            <PublicBreadcrumbContext.Provider value={breadcrumbItems}>
                                <Container width="wide" className="py-3">
                                    <Breadcrumbs items={breadcrumbItems} ariaLabel={t('common.breadcrumb')} />
                                </Container>
                                <Outlet context={outletContext} />
                            </PublicBreadcrumbContext.Provider>
                        </div>}
                </main>
            </div>
            <AuthenticatedBottomNavigation mobileLinks={mobileWorkspaceLinks} unreadConversationCount={unreadConversationCount} />
        </div>
        </Dialog>
    );
}

