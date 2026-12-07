import { LayoutDashboard } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { BrandLogo, Button, CountBadge, Heading, Text } from '../../shared/ui';
import { useLanguage } from '../LanguageContext';
import { cn } from '../../lib/utils';
import { workspaceNavigationIcons } from './navigationConfig';

const itemClass = 'flex min-h-11 w-full items-center gap-3 border-s-2 border-transparent px-3 text-start text-sm font-semibold text-muted! no-underline transition-colors hover:text-terracotta! focus-visible:text-terracotta! aria-[current=page]:text-terracotta! hover:border-s-terracotta! aria-[current=page]:border-s-terracotta! motion-reduce:transition-none';

export function SidebarNavigation({ sections, description, onNavigate, onLogout, unreadConversationCount = 0, locale = 'fa' }) {
    const { t } = useLanguage();
    const numberLocale = locale === 'fa' ? 'fa-IR' : 'en-US';

    return (
        <div
            data-navigation-scroll-area
            role="region"
            aria-label={description}
            tabIndex={0}
            className="h-0 min-h-0 w-full flex-1 touch-pan-y overflow-x-hidden overflow-y-auto overscroll-y-contain py-5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus"
        >
            <Link to="/" onClick={onNavigate} className="mb-6 flex min-h-32 flex-col items-center justify-center gap-2 border-b border-border pb-5 no-underline" aria-label={t('ردّمن، صفحه اصلی')}>
                <BrandLogo size="sidebar" />
                <Text as="span" size="xs" color="muted" className="text-center leading-6">{description}</Text>
            </Link>
            {sections.filter((section) => section.items?.length).map((section, sectionIndex) => (
                <div key={section.label}>
                    {sectionIndex > 0 && <div className="my-5 border-t border-border" />}
                    <nav aria-label={section.label}>
                        <Heading as="h3" size="xs" className="mb-2 px-3 font-extrabold">{section.label}</Heading>
                        <div className="grid gap-1">
                            {section.items.map((item) => {
                                const Icon = item.Icon ?? workspaceNavigationIcons[item.to] ?? LayoutDashboard;
                                const unread = item.to?.endsWith('/messages') ? unreadConversationCount : 0;
                                const label = item.shortLabel ?? item.label;
                                const content = (
                                    <>
                                        <Icon size={19} strokeWidth={1.9} aria-hidden="true" className="shrink-0" />
                                        <span className="min-w-0 flex-1 truncate">{label}</span>
                                        <CountBadge count={unread} aria-hidden="true" className="ms-auto" />
                                    </>
                                );
                                if (item.action === 'logout') {
                                    return <Button key="logout" variant="ghost" onClick={onLogout} className={cn(itemClass, 'justify-start border-y-0 border-e-0 px-3 font-semibold text-muted hover:bg-transparent hover:text-ink')}>{content}</Button>;
                                }
                                return (
                                    <NavLink
                                        key={item.to}
                                        to={item.to}
                                        end={item.end}
                                        onClick={onNavigate}
                                        aria-label={unread > 0 ? label + '، ' + unread.toLocaleString(numberLocale) + ' ' + t('گفتگوهای خوانده‌نشده') : label}
                                        className={({ isActive }) => cn(itemClass, isActive && 'font-bold')}
                                    >
                                        {content}
                                    </NavLink>
                                );
                            })}
                        </div>
                    </nav>
                </div>
            ))}
        </div>
    );
}
