import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Outlet, useLocation } from 'react-router-dom';
import { httpClient } from '../../shared/api';
import { useAuth } from '../AuthContext';
import { useLanguage } from '../LanguageContext';
import { Dialog } from '../../shared/ui';
import { PublicBottomNavigation } from './BottomNavigation';
import { SidebarNavigation } from './SidebarNavigation';
import { getPublicWorkspaceLinks, publicDiscoveryLinks, publicInfoLinks } from './navigationConfig';
import { AppHeader } from './AppHeader';
import { NavigationDrawer } from './NavigationDrawer';
import { SiteFooter } from './SiteFooter';
import { useUnreadConversations } from './useUnreadConversations';

export function PublicLayout() {
    const { user, logout } = useAuth();
    const { t, locale } = useLanguage();
    const { pathname } = useLocation();
    const artistProfileQuery = useQuery({
        queryKey: ['artist-profile', 'me', user?.id],
        queryFn: async ({ signal }) => {
            const { data } = await httpClient.get('/api/v1/artist-profile/me', { signal });
            return data.data ?? null;
        },
        enabled: user?.role === 'artist' && Boolean(user?.id),
        staleTime: 60_000,
    });
    const profileHref = artistProfileQuery.data?.slug ? '/artists/' + artistProfileQuery.data.slug : '/dashboard/artist/profile';
    const [logoutError, setLogoutError] = useState('');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { count: unreadConversationCount } = useUnreadConversations(user);
    const closeMenu = () => setMobileMenuOpen(false);

    const handleLogout = async () => {
        closeMenu();
        setLogoutError('');
        try {
            await logout();
        } catch {
            setLogoutError('خروج انجام نشد. اتصال را بررسی کنید.');
        }
    };

    useEffect(() => setMobileMenuOpen(false), [pathname]);

    const workspaceLabel = user ? (user.role === 'artist' ? 'فضای هنرمند' : user.role === 'admin' ? 'مدیریت' : 'فضای خریدار') : 'حساب کاربری';

    return (
        <Dialog open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <div data-experience="discover" className="min-h-screen bg-canvas pb-[calc(var(--workspace-bottom-nav-height)+env(safe-area-inset-bottom)+1rem)] text-ink">
                <a href="#main-content" className="sr-only z-60 bg-paper px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:inset-x-4 focus:top-4">
                    {t('رفتن به محتوای اصلی')}
                </a>
                <AppHeader marker menuLabel={t('باز کردن منوی اصلی')} className="bg-canvas/95" heightClassName="min-h-(--header-height) gap-2 sm:gap-5" logoutError={logoutError} />
                <NavigationDrawer title={t('منو')} user={user} onNavigate={closeMenu}>
                    <SidebarNavigation
                        description={t('کشف هنر، هنرمندان و فضای کاربری')}
                        sections={[
                            { label: t('کشف'), items: publicDiscoveryLinks.map((item) => ({ ...item, label: t(item.label) })) },
                            { label: t(workspaceLabel), items: getPublicWorkspaceLinks(user, profileHref, t) },
                            { label: t('ردّمن'), items: publicInfoLinks.map((item) => ({ ...item, label: t(item.label) })) },
                        ]}
                        onNavigate={closeMenu}
                        onLogout={handleLogout}
                        unreadConversationCount={unreadConversationCount}
                        locale={locale}
                    />
                </NavigationDrawer>

                <main id="main-content" className="rd-page-frame">
                    <Outlet />
                </main>

                <SiteFooter />
                <PublicBottomNavigation user={user} unreadConversationCount={unreadConversationCount} />
            </div>
        </Dialog>
    );
}
