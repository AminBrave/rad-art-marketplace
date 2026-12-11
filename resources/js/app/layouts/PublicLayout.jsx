import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from '../../shared/api/httpClient';
import { Menu, X } from 'lucide-react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../shared/auth';
import { useLanguage } from '../../shared/i18n';
import {
    Button, Container, Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger, BrandLogo, Breadcrumbs,
} from '../../shared/ui';
import {
    LanguageControl, NotificationBell, PublicBottomNavigation, SidebarNavigation, ThemeControl,
    useBottomNavigationHeight,
} from './layoutNavigation';
import { getPublicWorkspaceLinks, publicDiscoveryLinks, publicInfoLinks, translateNavigationKey } from './navigationConfig';
import { PublicBreadcrumbContext } from '../../shared/ui/compositions';
import { getRouteBreadcrumbItems } from './routeBreadcrumbs';

export function PublicLayout() {
    useBottomNavigationHeight();
    const { user, logout } = useAuth();
    const { t, locale } = useLanguage();
    const artistProfileQuery = useQuery({
        queryKey: ['artist-profile', 'me', user?.id],
        queryFn: async ({ signal }) => {
            const { data } = await axios.get('/api/v1/artist-profile/me', { signal });
            return data.data ?? null;
        },
        enabled: user?.role === 'artist' && Boolean(user?.id),
        staleTime: 60_000,
    });
    const profileHref = artistProfileQuery.data?.slug ? '/artists/' + artistProfileQuery.data.slug : '/dashboard/artist/profile';
    const [logoutFailed, setLogoutFailed] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { pathname } = useLocation();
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

    return (
        <Dialog open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <div data-experience="discover" className="min-h-screen bg-canvas text-ink pb-[var(--rd-bottom-nav-clearance)]">
            <a href="#main-content" className="sr-only z-[60] bg-paper px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:inset-x-4 focus:top-4">
                {t("public.skipToMainContent")}
            </a>
            <header data-site-header className="sticky top-0 z-40 border-b border-divider-section bg-canvas">
                <Container as="div" width="wide" className="flex min-h-[var(--header-height)] items-center justify-between gap-2 sm:gap-5">
                    <Link to="/" className="group flex shrink-0 items-center text-ink no-underline" aria-label={t('common.brand.homeLink')}><BrandLogo /></Link>

                    <div className="flex shrink-0 items-center">
                        <DialogTrigger asChild>
                            <Button variant="ghost" type="button" aria-label={t('public.openMainMenu')}
                                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-border-strong bg-paper text-ink transition-colors hover:border-terracotta hover:text-terracotta-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                                <Menu size={21} aria-hidden="true" />
                            </Button>
                        </DialogTrigger>
                    </div>
                </Container>

                <DialogContent placement="drawer" className="flex min-h-0 flex-col p-0">
                    <div className="flex shrink-0 items-center justify-between border-b border-border px-4 py-5">
                        <div className="min-w-0">
                            <DialogTitle className="text-base font-extrabold text-ink">{t('public.menu')}</DialogTitle>
                        </div>
                        <DialogClose asChild><Button variant="ghost" type="button" aria-label={t('public.closeMenu')} className="grid h-10 w-10 place-items-center p-0 text-muted hover:bg-surface-muted"><X size={19} aria-hidden="true" /></Button></DialogClose>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 border-b border-border px-4 py-3">
                        <LanguageControl /><ThemeControl />
                        {user && user.role !== 'admin' && <NotificationBell user={user} onNavigate={() => setMobileMenuOpen(false)} />}
                        {user && <span className="ms-auto min-w-0 truncate text-sm font-semibold text-ink">{user.name}</span>}
                    </div>
                    <SidebarNavigation
                        description={t('public.discoverArtArtistsAndYourWorkspace')}
                        sections={[
                            { label: t('public.discover'), items: publicDiscoveryLinks.map((item) => ({ ...item, label: translateNavigationKey(item.label, t) })) },
                            { label: user ? (user.role === 'artist' ? t('navigation.artistWorkspace') : user.role === 'admin' ? t('navigation.adminWorkspace') : t('navigation.buyerWorkspace')) : t('navigation.account'), items: getPublicWorkspaceLinks(user, profileHref, t) },
                            { label: t('common.brand.name'), items: publicInfoLinks.map((item) => ({ ...item, label: translateNavigationKey(item.label, t) })) },
                        ]}
                        onNavigate={() => setMobileMenuOpen(false)}
                        onLogout={handleLogout}
                        unreadConversationCount={unreadConversationCount}
                        locale={locale}
                    />
                </DialogContent>
                {logoutFailed && <Container width="wide" className="pb-3"><p role="alert" className="text-xs text-danger">{t('public.signOutFailedCheckYourConnection')}</p></Container>}
            </header>

            <main id="main-content" className="rd-page-frame">
                <PublicBreadcrumbContext.Provider value={breadcrumbItems}>
                    <Container width="wide" className="py-3">
                        <Breadcrumbs items={breadcrumbItems} ariaLabel={t('public.breadcrumb')} />
                    </Container>
                    <Outlet />
                </PublicBreadcrumbContext.Provider>
            </main>

            <footer className="border-t border-border bg-surface-muted">
                <Container width="wide" className="pb-10 pt-14 sm:pb-14 sm:pt-20">
                    <div className="grid gap-10 border-b border-divider-section pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-16 lg:pb-14">
                        <div className="max-w-md">
                            <Link to="/" className="inline-flex text-ink no-underline" aria-label={t('common.brand.homeLink')}><BrandLogo size="footer" /></Link>
                            <p className="mt-5 text-sm leading-8 text-muted">
                                {t('public.aPlaceToDiscoverIndependentArtMeetArtistsAndCo')}
                            </p>
                            <Link to="/artworks" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-control border border-border-strong px-4 text-sm font-bold text-ink no-underline transition-colors hover:border-terracotta hover:text-terracotta-strong">
                                {t('public.exploreTheGallery')}
                                <span aria-hidden="true">←</span>
                            </Link>
                        </div>

                        <nav aria-label={t('public.label')} className="flex flex-col items-start gap-3">
                            <h2 className="mb-1 text-sm font-extrabold text-ink">{t('public.discover')}</h2>
                            <Link to="/artworks" className="text-sm text-muted no-underline transition-colors hover:text-terracotta-strong">{t('public.artworkGallery')}</Link>
                            <Link to="/artists" className="text-sm text-muted no-underline transition-colors hover:text-terracotta-strong">{t('public.artists')}</Link>
                            <Link to="/collections" className="text-sm text-muted no-underline transition-colors hover:text-terracotta-strong">{t('public.featuredCollections')}</Link>
                        </nav>

                        <nav aria-label={t('public.label')} className="flex flex-col items-start gap-3">
                            <h2 className="mb-1 text-sm font-extrabold text-ink">{t('common.brand.name')}</h2>
                            <Link to="/about" className="text-sm text-muted no-underline transition-colors hover:text-terracotta-strong">{t('public.aboutUs')}</Link>
                            <Link to="/help" className="text-sm text-muted no-underline transition-colors hover:text-terracotta-strong">{t('public.help')}</Link>
                            <Link to="/contact" className="text-sm text-muted no-underline transition-colors hover:text-terracotta-strong">{t('public.contactUs')}</Link>
                        </nav>
                    </div>

                    <div className="flex flex-col gap-2 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
                        <p>{t('common.brand.descriptor')}</p>
                        <p className="font-latin tracking-wide">{t('common.brand.discoverIndependentArt')}</p>
                    </div>
                </Container>
            </footer>
            <PublicBottomNavigation user={user} unreadConversationCount={unreadConversationCount} />
        </div>
        </Dialog>
    );
}


