import { Bookmark, Compass, Flag, House, LayoutDashboard, MessageCircle, UserRound, Users } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { CountBadge } from '../../shared/ui';
import { useLanguage } from '../LanguageContext';
import { cn } from '../../lib/utils';
import { workspaceNavigationIcons, workspaceNavigationLabels } from './navigationConfig';

/**
 * The fixed bottom bar. `items` are { to, href?, label, visibleLabel?, Icon, end }; an item whose route
 * ends in /messages carries the unread conversation count.
 */
function BottomNavigation({ testId, label, items, unreadConversationCount }) {
    const { t, locale } = useLanguage();
    const localizedUnread = unreadConversationCount.toLocaleString(locale === 'fa' ? 'fa-IR' : 'en-US');

    return (
        <div data-testid={testId} className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-paper/90 pb-[env(safe-area-inset-bottom)] shadow-raised backdrop-blur">
            <nav aria-label={label} data-nav-priority="primary" className="mx-auto grid h-(--workspace-bottom-nav-primary-height) w-full auto-cols-fr grid-flow-col gap-0 px-1 lg:h-16 lg:w-fit lg:auto-cols-[7rem]">
                {items.map(({ to, href, label: itemLabel, visibleLabel, Icon, end }) => {
                    const hasUnread = to.endsWith('/messages') && unreadConversationCount > 0;
                    const accessibleLabel = hasUnread ? `${itemLabel}، ${localizedUnread} ${t('گفتگوهای خوانده‌نشده')}` : itemLabel;
                    return (
                        <NavLink
                            key={to}
                            to={href ?? to}
                            end={end}
                            aria-label={accessibleLabel}
                            title={accessibleLabel}
                            className={({ isActive }) => cn(
                                'relative flex min-w-0 flex-col items-center justify-center gap-0.5 border-t-2 border-transparent px-1 text-xs font-bold leading-tight text-muted! no-underline transition-colors hover:text-terracotta! focus-visible:text-terracotta! aria-[current=page]:text-terracotta! hover:border-t-terracotta! aria-[current=page]:border-t-terracotta! focus-visible:z-10 focus-visible:-outline-offset-2 motion-reduce:transition-none',
                            )}
                        >
                            <span className="relative inline-flex">
                                <Icon size={20} strokeWidth={1.9} aria-hidden="true" />
                                {hasUnread && <CountBadge count={unreadConversationCount} aria-hidden="true" className="absolute -end-2 -top-2" />}
                            </span>
                            <span className="max-w-full truncate">{visibleLabel ?? itemLabel}</span>
                        </NavLink>
                    );
                })}
            </nav>
        </div>
    );
}

export function PublicBottomNavigation({ user, unreadConversationCount = 0 }) {
    const { t } = useLanguage();
    const role = user?.role;
    const dashboardHref = role === 'artist' ? '/dashboard/artist' : role === 'buyer' ? '/dashboard/buyer' : role === 'admin' ? '/admin' : '/login';
    const inboxHref = role === 'artist' ? '/dashboard/artist/messages' : role === 'buyer' ? '/dashboard/buyer/messages' : role === 'admin' ? '/admin/message-reports' : null;
    const items = [
        { to: '/', label: t('خانه'), Icon: House, end: true },
        { to: '/artworks', label: t('کشف'), Icon: Compass, end: true },
        { to: '/artists', label: t('هنرمندان'), Icon: Users, end: true },
        inboxHref
            ? { to: inboxHref, label: t(role === 'admin' ? 'گزارش‌ها' : 'پیام‌ها'), Icon: role === 'admin' ? Flag : MessageCircle, end: true }
            : { to: '/collections', label: t('مجموعه‌ها'), Icon: Bookmark, end: true },
        { to: dashboardHref, label: t(user ? 'حساب کاربری' : 'ورود'), Icon: UserRound, end: true },
    ];
    return <BottomNavigation testId="public-bottom-navigation" label={t('ناوبری بخش‌های عمومی')} items={items} unreadConversationCount={unreadConversationCount} />;
}

export function AuthenticatedBottomNavigation({ mobileLinks, unreadConversationCount = 0 }) {
    const { t } = useLanguage();
    const items = mobileLinks.map((item) => ({
        to: item.to,
        href: item.to === '/dashboard/artist/artworks' ? item.to + '#submitted-artworks' : item.to,
        end: item.end,
        label: t(item.label),
        visibleLabel: t(item.shortLabel ?? workspaceNavigationLabels[item.to] ?? item.label),
        Icon: item.to.startsWith('/artists/') ? UserRound : workspaceNavigationIcons[item.to] ?? LayoutDashboard,
    }));
    return <BottomNavigation testId="authenticated-bottom-navigation" label={t('بخش‌های اصلی حساب کاربری')} items={items} unreadConversationCount={unreadConversationCount} />;
}
