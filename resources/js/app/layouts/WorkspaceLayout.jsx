import { useEffect, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { LogOut } from 'lucide-react';
import { Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../shared/auth';
import { useLanguage } from '../LanguageContext';
import { Dialog } from '../../shared/ui';
import { cn } from '../../lib/utils';
import { AuthenticatedBottomNavigation } from './BottomNavigation';
import { SidebarNavigation } from './SidebarNavigation';
import { publicDiscoveryLinks, publicInfoLinks, workspaceNavigationLabels } from './navigationConfig';
import { AppHeader } from './AppHeader';
import { NavigationDrawer } from './NavigationDrawer';
import { useUnreadConversations } from './useUnreadConversations';

export function WorkspaceLayout({ title, links, outletContext }) {
    const { user, logout } = useAuth();
    const { t, locale } = useLanguage();
    const { pathname } = useLocation();
    const queryClient = useQueryClient();
    const isMessagingRoute = pathname.endsWith('/messages');
    const { count: unreadConversationCount, endpoint: unreadInboxEndpoint } = useUnreadConversations(user);
    const wasMessagingRoute = useRef(isMessagingRoute);
    const baseWorkspaceLinks = user?.role === 'artist'
        ? links.map((item) => item.to === '/dashboard/artist/profile'
            ? (outletContext?.profile?.slug
                ? { ...item, to: '/artists/' + outletContext.profile.slug, label: 'پیش‌نمایش پروفایل', shortLabel: 'پیش‌نمایش' }
                : { ...item, label: 'تکمیل پروفایل', shortLabel: 'تکمیل' })
            : item)
        : links;
    const workspaceLinks = baseWorkspaceLinks.map((item) => ({ ...item, label: t(item.label), shortLabel: item.shortLabel ? t(item.shortLabel) : undefined }));
    const mobileWorkspaceLinks = workspaceLinks.filter((item) => item.mobilePrimary !== false);
    const [logoutError, setLogoutError] = useState('');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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

    useEffect(() => {
        if (wasMessagingRoute.current && !isMessagingRoute && unreadInboxEndpoint) {
            void queryClient.invalidateQueries({ queryKey: ['messaging', 'unread-conversations', user?.id] });
        }
        wasMessagingRoute.current = isMessagingRoute;
    }, [isMessagingRoute, unreadInboxEndpoint, queryClient, user?.id]);

    const workspaceLabel = user?.role === 'artist' ? 'فضای هنرمند' : user?.role === 'admin' ? 'مدیریت' : 'فضای خریدار';
    const workspaceItems = workspaceLinks
        .map((item) => ({ ...item, label: item.shortLabel ?? (workspaceNavigationLabels[item.to] ? t(workspaceNavigationLabels[item.to]) : item.label) }))
        .concat([{ action: 'logout', label: t('خروج از حساب'), Icon: LogOut }]);

    return (
        <Dialog open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <div data-experience={user?.role ?? 'workspace'} className={cn('bg-canvas text-ink', isMessagingRoute ? 'flex h-dvh flex-col overflow-hidden' : 'min-h-screen')}>
                <AppHeader menuLabel={t('باز کردن منوی حساب کاربری')} className="bg-paper/95" heightClassName="min-h-18 sm:min-h-20" logoutError={logoutError} />
                <NavigationDrawer title={t(title)} user={user} onNavigate={closeMenu}>
                    <SidebarNavigation
                        description={t('کشف هنر، هنرمندان و فضای کاربری')}
                        sections={[
                            { label: t('کشف'), items: publicDiscoveryLinks.map((item) => ({ ...item, label: t(item.label) })) },
                            { label: t(workspaceLabel), items: workspaceItems },
                            { label: t('ردّمن'), items: publicInfoLinks.map((item) => ({ ...item, label: t(item.label) })) },
                        ]}
                        onNavigate={closeMenu}
                        onLogout={handleLogout}
                        unreadConversationCount={unreadConversationCount}
                        locale={locale}
                    />
                </NavigationDrawer>

                <div className={isMessagingRoute
                    ? 'mx-auto flex h-[calc(100dvh-4.5rem-var(--workspace-bottom-nav-height)-env(safe-area-inset-bottom))] w-full min-w-0 max-w-content px-page-gutter py-3 sm:h-[calc(100dvh-5rem-var(--workspace-bottom-nav-height)-env(safe-area-inset-bottom))] sm:py-4 lg:py-6'
                    : 'mx-auto w-full max-w-content px-page-gutter py-5 pb-[calc(var(--workspace-bottom-nav-height)+env(safe-area-inset-bottom)+1rem)] sm:py-8 sm:pb-[calc(var(--workspace-bottom-nav-height)+2rem)]'}>
                    <main className={isMessagingRoute ? 'flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden' : 'rd-workspace-main w-full min-w-0'}>
                        {isMessagingRoute
                            ? <Outlet context={outletContext} />
                            : <div className="rd-page-frame rd-page-frame--workspace"><Outlet context={outletContext} /></div>}
                    </main>
                </div>
                <AuthenticatedBottomNavigation mobileLinks={mobileWorkspaceLinks} unreadConversationCount={unreadConversationCount} />
            </div>
        </Dialog>
    );
}
