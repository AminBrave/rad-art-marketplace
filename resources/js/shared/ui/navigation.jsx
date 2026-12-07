import { Menu as DropdownMenuPrimitive } from '@base-ui/react/menu';
import { Tabs as TabsPrimitive } from '@base-ui/react/tabs';
import { Link } from 'react-router-dom';
import { ChevronLeft, Home } from 'lucide-react';
import { Button } from './controls';
import { cn } from '../../lib/utils';

export const Tabs = TabsPrimitive.Root;

export function TabsList({ className = '', ...props }) {
    return (
        <TabsPrimitive.List
            className={cn('inline-flex max-w-full flex-wrap gap-1 border-b border-border', className)}
            {...props}
        />
    );
}

export function TabsTrigger({ className = '', ...props }) {
    return (
        <TabsPrimitive.Tab
            className={cn('min-h-11 border-b-2 border-transparent px-4 py-2 text-sm font-semibold text-muted outline-none transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-terracotta-strong data-[active]:border-terracotta data-[active]:text-ink disabled:cursor-not-allowed disabled:opacity-50', className)}
            {...props}
        />
    );
}

export function TabsContent({ className = '', ...props }) {
    return <TabsPrimitive.Panel className={cn('pt-5 outline-none focus-visible:ring-2 focus-visible:ring-terracotta-strong', className)} {...props} />;
}

export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

export function DropdownMenuContent({ className = '', side = 'bottom', sideOffset = 6, align = 'end', ...props }) {
    return (
        <DropdownMenuPrimitive.Positioner side={side} sideOffset={sideOffset} align={align} className="z-50">
            <DropdownMenuPrimitive.Popup
                className={cn('min-w-44 border border-border bg-paper p-1.5 text-ink shadow-raised outline-none', className)}
                {...props}
            />
        </DropdownMenuPrimitive.Positioner>
    );
}

export function DropdownMenuItem({ className = '', ...props }) {
    return (
        <DropdownMenuPrimitive.Item
            className={cn('flex min-h-10 cursor-pointer items-center px-3 py-2 text-sm outline-none data-[highlighted]:bg-surface-muted data-[highlighted]:text-ink data-[disabled]:pointer-events-none data-[disabled]:opacity-40', className)}
            {...props}
        />
    );
}

export function DropdownMenuLabel({ className = '', ...props }) {
    return <div className={cn('px-3 py-2 text-xs font-bold text-muted', className)} {...props} />;
}

export function DropdownMenuSeparator({ className = '', ...props }) {
    return <DropdownMenuPrimitive.Separator className={cn('my-1 h-px bg-border', className)} {...props} />;
}

export function DropdownMenu(props) {
    return <DropdownMenuPrimitive.Root {...props} />;
}

DropdownMenu.Root = DropdownMenu;
DropdownMenu.Trigger = DropdownMenuPrimitive.Trigger;
DropdownMenu.Portal = DropdownMenuPrimitive.Portal;
DropdownMenu.Content = DropdownMenuContent;
DropdownMenu.Item = DropdownMenuItem;
DropdownMenu.Label = DropdownMenuLabel;
DropdownMenu.Separator = DropdownMenuSeparator;

export function Breadcrumbs({ items = [], className = '' }) {
    if (!items.length) return null;

    return (
        <nav aria-label="مسیر صفحه" className={cn('relative flex min-w-0 items-center gap-3 py-1', className)}>
            <span aria-hidden="true" className="hidden h-px w-8 shrink-0 bg-terracotta sm:block" />
            <ol className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-2 text-xs">
                {items.map((item, index) => {
                    const current = index === items.length - 1;
                    const home = index === 0;
                    return (
                        <li key={item.to ?? item.label} className="inline-flex min-w-0 items-center gap-2">
                            {index > 0 && (
                                <ChevronLeft
                                    aria-hidden="true"
                                    size={13}
                                    strokeWidth={1.7}
                                    className="shrink-0 text-terracotta-strong ltr:rotate-180"
                                />
                            )}
                            {current ? (
                                <span aria-current="page" className="inline-flex min-h-8 max-w-full items-center gap-2 border border-[color:var(--rd-hero-line)] bg-surface-muted px-3 py-1 font-bold text-ink">
                                    <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                                    <span className="truncate">{item.label}</span>
                                </span>
                            ) : (
                                <Link
                                    to={item.to}
                                    aria-label={home ? item.label : undefined}
                                    className="inline-flex min-h-8 items-center gap-1.5 px-1 text-muted no-underline transition-colors hover:text-terracotta-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                                >
                                    {home && <Home size={13} strokeWidth={1.8} aria-hidden="true" />}
                                    <span className={home ? 'sr-only sm:not-sr-only' : 'underline decoration-transparent underline-offset-4 hover:decoration-current'}>
                                        {item.label}
                                    </span>
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
            <span aria-hidden="true" className="ms-auto hidden h-px min-w-6 flex-1 bg-border sm:block" />
        </nav>
    );
}

export function Pagination({ currentPage = 1, lastPage = 1, onPageChange, disabled = false, className = '' }) {
    if (!lastPage || lastPage < 2) return null;
    const page = Math.min(Math.max(1, currentPage), lastPage);
    const pages = Array.from({ length: lastPage }, (_, index) => index + 1);
    const visiblePages = pages.length <= 7
        ? pages
        : [...new Set([1, page - 1, page, page + 1, lastPage].filter((number) => number >= 1 && number <= lastPage))];

    return (
        <nav aria-label="صفحه‌بندی" className={cn('flex flex-wrap items-center justify-between gap-3', className)}>
            <Button variant="outline" size="sm" disabled={disabled || page <= 1} onClick={() => onPageChange(page - 1)}>قبلی</Button>
            <div className="flex flex-wrap items-center gap-1">
                {visiblePages.map((number, index) => (
                    <span key={number} className="inline-flex items-center gap-1">
                        {index > 0 && number - visiblePages[index - 1] > 1 && <span aria-hidden="true" className="px-1 text-muted">…</span>}
                        <Button
                            variant="ghost"
                            size="sm"
                            type="button"
                            aria-label={`صفحه ${number}`}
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
            <Button variant="outline" size="sm" disabled={disabled || page >= lastPage} onClick={() => onPageChange(page + 1)}>بعدی</Button>
        </nav>
    );
}
