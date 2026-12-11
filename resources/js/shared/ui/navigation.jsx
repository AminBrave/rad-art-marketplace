import { Children, cloneElement, isValidElement, useState } from 'react';
import {
    Button as AriaButton,
    Menu as AriaMenu,
    MenuItem as AriaMenuItem,
    MenuSection as AriaMenuSection,
    Header as AriaHeader,
    MenuTrigger as AriaMenuTrigger,
    Popover as AriaPopover,
    Separator as AriaSeparator,
    Tabs as AriaTabs,
    TabList as AriaTabList,
    Tab as AriaTab,
    TabPanel as AriaTabPanel,
} from 'react-aria-components';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { Button } from './controls';
import { useLanguage } from '../i18n';
import { cn } from '../../lib/utils';

export function Tabs({ value, defaultValue, onValueChange, orientation = 'horizontal', children, ...props }) {
    return (
        <AriaTabs
            {...props}
            orientation={orientation}
            selectedKey={value}
            defaultSelectedKey={defaultValue}
            onSelectionChange={onValueChange}
        >
            {children}
        </AriaTabs>
    );
}

export function TabsList({ className = '', children, ...props }) {
    return (
        <AriaTabList
            className={cn('inline-flex max-w-full flex-wrap gap-1 border-b border-border', className)}
            {...props}
        >
            {children}
        </AriaTabList>
    );
}

export function TabsTrigger({ value, className = '', disabled = false, ...props }) {
    return (
        <AriaTab
            id={value}
            isDisabled={disabled}
            className={cn(
                'min-h-11 border-b-2 border-transparent px-4 py-2 text-sm font-semibold text-muted outline-none transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-terracotta-strong aria-selected:border-terracotta aria-selected:text-ink disabled:cursor-not-allowed disabled:opacity-50',
                className,
            )}
            {...props}
        />
    );
}

export function TabsContent({ value, className = '', ...props }) {
    return (
        <AriaTabPanel
            id={value}
            className={cn('pt-5 outline-none focus-visible:ring-2 focus-visible:ring-terracotta-strong', className)}
            {...props}
        />
    );
}

export function DropdownMenu({ open, defaultOpen = false, onOpenChange, children }) {
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const isOpen = open === undefined ? internalOpen : open;
    const setOpen = (nextOpen) => {
        if (open === undefined) setInternalOpen(nextOpen);
        onOpenChange?.(nextOpen);
    };

    return (
        <AriaMenuTrigger isOpen={isOpen} onOpenChange={setOpen}>
            {children}
        </AriaMenuTrigger>
    );
}

export function DropdownMenuTrigger({ asChild = false, render, children, className = '', onClick, ...props }) {
    const target = render ?? (asChild ? children : null);
    if (isValidElement(target)) {
        return cloneElement(target, {
            ...props,
            slot: 'trigger',
            className: cn(target.props.className, className),
            onClick: (event) => {
                target.props.onClick?.(event);
                onClick?.(event);
            },
        });
    }

    return (
        <AriaButton slot="trigger" className={className} onPress={onClick} {...props}>
            {children}
        </AriaButton>
    );
}

export function DropdownMenuPortal({ children }) {
    // React Aria's Popover owns the overlay portal and its dismissal/focus lifecycle.
    return children;
}


function getMenuItemText(children) {
    return Children.toArray(children).map((child) => {
        if (typeof child === 'string' || typeof child === 'number') return String(child);
        if (isValidElement(child)) return getMenuItemText(child.props.children);
        return '';
    }).join(' ').replace(/\s+/g, ' ').trim();
}

function groupMenuSections(children) {
    const items = Children.toArray(children);
    const grouped = [];

    for (let index = 0; index < items.length; index += 1) {
        const child = items[index];
        if (isValidElement(child) && child.type === DropdownMenuLabel) {
            const sectionItems = [child];
            while (index + 1 < items.length
                && !(isValidElement(items[index + 1]) && (
                    items[index + 1].type === DropdownMenuLabel
                    || items[index + 1].type === DropdownMenuSeparator
                ))) {
                sectionItems.push(items[++index]);
            }
            grouped.push(
                <AriaMenuSection key={child.key ?? 'menu-section-' + index}>
                    {sectionItems}
                </AriaMenuSection>,
            );
        } else {
            grouped.push(child);
        }
    }

    return grouped;
}

export function DropdownMenuContent({
    className = '', side = 'bottom', sideOffset = 6, align = 'end',
    collisionPadding = 8, children, ...props
}) {
    const placement = align === 'center' ? side : `${side} ${align}`;
    const { locale, t } = useLanguage();
    const direction = locale === 'fa' ? 'rtl' : 'ltr';

    return (
        <AriaPopover
            dir={direction}
            placement={placement}
            offset={sideOffset}
            containerPadding={collisionPadding}
            className="z-50 font-[inherit] outline-none"
            style={{
                '--rd-menu-content-available-height': `calc(100dvh - ${Number(collisionPadding) * 2}px)`,
            }}
        >
            <AriaMenu
                dir={direction}
                aria-label={t('common.actionsMenu')}
                className={cn(
                    'max-h-[min(20rem,calc(100dvh-1rem))] min-w-44 overflow-y-auto border border-border bg-paper p-1.5 font-[inherit] text-start text-ink shadow-raised outline-none',
                    className,
                )}
                {...props}
            >
                {groupMenuSections(children)}
            </AriaMenu>
        </AriaPopover>
    );
}

export function DropdownMenuItem({ className = '', children, onClick, onSelect, disabled = false, ...props }) {
    return (
        <AriaMenuItem
            dir={typeof document !== "undefined" && document.documentElement.dir === "rtl" ? "rtl" : "ltr"}
            isDisabled={disabled}
            textValue={props.textValue ?? getMenuItemText(children)}
            onAction={() => {
                onClick?.();
                onSelect?.();
            }}
            className={cn(
                'flex min-h-10 w-full cursor-pointer items-center px-3 py-2 font-[inherit] text-start text-sm outline-none transition-colors hover:bg-surface-muted data-[hovered]:bg-surface-muted data-[focused]:bg-surface-muted data-[focus-visible]:bg-surface-muted data-[disabled]:pointer-events-none data-[disabled]:opacity-40',
                className,
            )}
            {...props}
        >
            {children}
        </AriaMenuItem>
    );
}

export function DropdownMenuLabel({ className = '', ...props }) {
    return <AriaHeader className={cn('px-3 py-2 font-[inherit] text-xs font-bold text-muted', className)} {...props} />;
}

export function DropdownMenuSeparator({ className = '', ...props }) {
    return <AriaSeparator className={cn('my-1 h-px bg-border', className)} {...props} />;
}
DropdownMenu.Root = DropdownMenu;
DropdownMenu.Trigger = DropdownMenuTrigger;
DropdownMenu.Portal = DropdownMenuPortal;
DropdownMenu.Content = DropdownMenuContent;
DropdownMenu.Item = DropdownMenuItem;
DropdownMenu.Label = DropdownMenuLabel;
DropdownMenu.Separator = DropdownMenuSeparator;

export function Breadcrumbs({ items = [], ariaLabel = 'common.breadcrumb', className = '' }) {
    const { t } = useLanguage();
    if (!items.length) return null;

    return (
        <nav aria-label={t(ariaLabel)} className={cn('flex min-w-0 items-center', className)}>
            <ol className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                {items.map((item, index) => {
                    const current = index === items.length - 1;
                    return (
                        <li key={item.to ?? item.label} className="inline-flex min-w-0 items-center gap-2">
                            {index > 0 && (
                                <ChevronLeft
                                    aria-hidden="true"
                                    size={12}
                                    strokeWidth={1.7}
                                    className="shrink-0 text-subtle ltr:rotate-180"
                                />
                            )}
                            {current ? (
                                <span aria-current="page" className="max-w-full truncate font-semibold text-ink">
                                    {item.label}
                                </span>
                            ) : (
                                <Link
                                    to={item.to}
                                    className="inline-flex min-h-7 items-center text-muted no-underline transition-colors hover:text-terracotta-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                                >
                                    {item.label}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
export function Pagination({ currentPage = 1, lastPage = 1, onPageChange, disabled = false, className = '' }) {
    const { t, formatNumber } = useLanguage();
    if (!lastPage || lastPage < 2) return null;
    const page = Math.min(Math.max(1, currentPage), lastPage);
    const pages = Array.from({ length: lastPage }, (_, index) => index + 1);
    const visiblePages = pages.length <= 7
        ? pages
        : [...new Set([1, page - 1, page, page + 1, lastPage].filter((number) => number >= 1 && number <= lastPage))];

    return (
        <nav aria-label={t('common.pagination.label')} className={cn('flex flex-wrap items-center justify-between gap-3', className)}>
            <Button variant="outline" size="sm" disabled={disabled || page <= 1} onClick={() => onPageChange(page - 1)}>{t('common.previous')}</Button>
            <div className="flex flex-wrap items-center gap-1">
                {visiblePages.map((number, index) => (
                    <span key={number} className="inline-flex items-center gap-1">
                        {index > 0 && number - visiblePages[index - 1] > 1 && <span aria-hidden="true" className="px-1 text-muted">…</span>}
                        <Button
                            variant="ghost"
                            size="sm"
                            type="button"
                            aria-label={t("common.pagination.pageNumber", { number: formatNumber(number) })}
                            aria-current={number === page ? 'page' : undefined}
                            disabled={disabled}
                            onClick={() => onPageChange(number)}
                            className={cn('h-9 min-h-9 min-w-9 px-2 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-terracotta-strong disabled:opacity-50', number === page ? 'bg-ink text-inverse' : 'text-ink hover:bg-surface-muted')}
                        >
                            {number}
                        </Button>
                    </span>
                ))}
            </div>
            <Button variant="outline" size="sm" disabled={disabled || page >= lastPage} onClick={() => onPageChange(page + 1)}>{t('common.next')}</Button>
        </nav>
    );
}
