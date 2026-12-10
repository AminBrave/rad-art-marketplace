import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState, useCallback, cloneElement, isValidElement } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { Button } from './controls';
import { cn } from '../../lib/utils';

const TabsContext = createContext(null);
const DropdownMenuContext = createContext(null);
const stableId = (id) => id.replace(/:/g, '');

export function Tabs({ value, defaultValue, onValueChange, orientation = 'horizontal', children, ...props }) {
    const id = stableId(useId());
    const [internalValue, setInternalValue] = useState(defaultValue);
    const selectedValue = value === undefined ? internalValue : value;
    const setSelectedValue = useCallback((next) => {
        if (value === undefined) setInternalValue(next);
        onValueChange?.(next);
    }, [value, onValueChange]);
    return <TabsContext.Provider value={{ id, value: selectedValue, setValue: setSelectedValue, orientation }}>
        <div data-orientation={orientation} {...props}>{children}</div>
    </TabsContext.Provider>;
}

export function TabsList({ className = '', children, ...props }) {
    const context = useContext(TabsContext);
    const onKeyDown = (event) => {
        const tabs = Array.from(event.currentTarget.querySelectorAll('[role="tab"]:not([disabled])'));
        if (!tabs.length) return;
        if (event.key === 'Home' || event.key === 'End') {
            event.preventDefault();
            (event.key === 'Home' ? tabs[0] : tabs[tabs.length - 1])?.focus();
            return;
        }
        const vertical = context?.orientation === 'vertical';
        const keys = vertical ? ['ArrowDown', 'ArrowUp'] : ['ArrowRight', 'ArrowLeft'];
        if (!keys.includes(event.key)) return;
        const rtl = !vertical && window.getComputedStyle(event.currentTarget).direction === 'rtl';
        event.preventDefault();
        const current = tabs.indexOf(document.activeElement);
        const forward = event.key === keys[0];
        const delta = forward === !rtl ? 1 : -1;
        tabs[(current + delta + tabs.length) % tabs.length]?.focus();
    };
    return <div role="tablist" aria-orientation={context?.orientation ?? 'horizontal'} onKeyDown={onKeyDown}
        className={cn('inline-flex max-w-full flex-wrap gap-1 border-b border-border', className)} {...props}>{children}</div>;
}

export function TabsTrigger({ value, className = '', disabled = false, onClick, ...props }) {
    const context = useContext(TabsContext);
    if (!context) throw new Error('TabsTrigger must be used inside Tabs.');
    const selected = context.value === value;
    const id = 'tabs-' + context.id + '-' + encodeURIComponent(String(value));
    return <button type="button" role="tab" id={id + '-trigger'} aria-controls={id + '-panel'}
        aria-selected={selected} tabIndex={selected ? 0 : -1} disabled={disabled}
        data-state={selected ? 'active' : 'inactive'}
        onFocus={() => context.setValue(value)}
        onClick={(event) => { onClick?.(event); if (!event.defaultPrevented) context.setValue(value); }}
        className={cn('min-h-11 border-b-2 border-transparent px-4 py-2 text-sm font-semibold text-muted outline-none transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-terracotta-strong aria-selected:border-terracotta aria-selected:text-ink disabled:cursor-not-allowed disabled:opacity-50', className)}
        {...props} />;
}

export function TabsContent({ value, className = '', style, ...props }) {
    const context = useContext(TabsContext);
    if (!context) throw new Error('TabsContent must be used inside Tabs.');
    const id = 'tabs-' + context.id + '-' + encodeURIComponent(String(value));
    return <div role="tabpanel" id={id + '-panel'} aria-labelledby={id + '-trigger'} tabIndex={0}
        hidden={context.value !== value}
        style={context.value === value ? style : { ...style, display: 'none' }}
        className={cn('pt-5 outline-none focus-visible:ring-2 focus-visible:ring-terracotta-strong', className)} {...props} />;
}

export function DropdownMenu({ open, defaultOpen = false, onOpenChange, children, ...props }) {
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const isOpen = open === undefined ? internalOpen : open;
    const rootRef = useRef(null);
    const triggerRef = useRef(null);
    const contentRef = useRef(null);
    const closeAutoFocusRef = useRef(null);
    const wasOpenRef = useRef(isOpen);
    const closeReasonRef = useRef('outside');
    const setOpen = useCallback((next) => {
        if (open === undefined) setInternalOpen(next);
        onOpenChange?.(next);
    }, [open, onOpenChange]);
    const close = useCallback((reason = 'outside') => {
        closeReasonRef.current = reason;
        setOpen(false);
    }, [setOpen]);

    useEffect(() => {
        if (!isOpen) return undefined;
        const outside = (event) => {
            if (!rootRef.current?.contains(event.target) && !contentRef.current?.contains(event.target)) close('outside');
        };
        const escape = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                close('escape');
            }
        };
        document.addEventListener('pointerdown', outside);
        document.addEventListener('keydown', escape);
        return () => {
            document.removeEventListener('pointerdown', outside);
            document.removeEventListener('keydown', escape);
        };
    }, [isOpen, close]);

    useEffect(() => {
        if (wasOpenRef.current && !isOpen) {
            const event = {
                defaultPrevented: false,
                preventDefault() { this.defaultPrevented = true; },
            };
            closeAutoFocusRef.current?.(event);
            if (!event.defaultPrevented && closeReasonRef.current !== 'outside') triggerRef.current?.focus();
        }
        wasOpenRef.current = isOpen;
    }, [isOpen]);

    const context = { open: isOpen, setOpen, close, triggerRef, contentRef, closeAutoFocusRef };
    return <DropdownMenuContext.Provider value={context}>
        <div ref={rootRef} className="relative inline-flex" {...props}>{children}</div>
    </DropdownMenuContext.Provider>;
}

export function DropdownMenuTrigger({ asChild = false, render, children, className = '', onClick, ...props }) {
    const context = useContext(DropdownMenuContext);
    if (!context) throw new Error('DropdownMenuTrigger must be used inside DropdownMenu.');
    const renderedChild = render ?? (asChild ? children : null);
    const triggerProps = {
        type: 'button',
        'aria-haspopup': 'menu',
        'aria-expanded': context.open,
        ref: context.triggerRef,
        className: cn('inline-flex items-center justify-center', className),
        ...props,
        onClick: (event) => {
            onClick?.(event);
            if (!event.defaultPrevented) context.setOpen(!context.open);
        },
    };
    if (isValidElement(renderedChild)) {
        return cloneElement(renderedChild, {
            ...renderedChild.props,
            ...triggerProps,
            className: cn(renderedChild.props.className, triggerProps.className),
            onClick: (event) => {
                renderedChild.props.onClick?.(event);
                triggerProps.onClick(event);
            },
        });
    }
    return <button {...triggerProps}>{children}</button>;
}

export function DropdownMenuPortal({ children }) {
    if (typeof document === 'undefined') return children;
    return createPortal(children, document.body);
}

export function DropdownMenuContent({
    className = '', side = 'bottom', sideOffset = 6, align = 'end',
    collisionPadding = 8, onCloseAutoFocus, children, onKeyDown, ...props
}) {
    const context = useContext(DropdownMenuContext);
    const menuRef = useRef(null);
    const [position, setPosition] = useState(null);
    const isOpen = context?.open;
    const triggerRef = context?.triggerRef;

    if (context) context.closeAutoFocusRef.current = onCloseAutoFocus;

    useLayoutEffect(() => {
        if (!isOpen) {
            setPosition(null);
            return undefined;
        }
        const updatePosition = () => {
            const trigger = triggerRef?.current;
            const menu = menuRef.current;
            if (!trigger || !menu) return;
            const anchor = trigger.getBoundingClientRect();
            const bounds = menu.getBoundingClientRect();
            const rtl = window.getComputedStyle(trigger).direction === 'rtl';
            const gap = Number(sideOffset) || 0;
            const padding = Number(collisionPadding) || 0;
            let top = side === 'top' ? anchor.top - bounds.height - gap
                : side === 'left' || side === 'right' ? anchor.top
                    : anchor.bottom + gap;
            let left = align === 'center'
                ? anchor.left + (anchor.width - bounds.width) / 2
                : align === 'start'
                    ? (rtl ? anchor.right - bounds.width : anchor.left)
                    : (rtl ? anchor.left : anchor.right - bounds.width);
            if (side === 'top' && top < padding) top = anchor.bottom + gap;
            if (side === 'bottom' && top + bounds.height > window.innerHeight - padding) {
                top = Math.max(padding, anchor.top - bounds.height - gap);
            }
            if (side === 'left') left = anchor.left - bounds.width - gap;
            if (side === 'right') left = anchor.right + gap;
            top = Math.max(padding, Math.min(top, window.innerHeight - bounds.height - padding));
            left = Math.max(padding, Math.min(left, window.innerWidth - bounds.width - padding));
            setPosition({ top, left });
        };
        updatePosition();
        window.addEventListener('resize', updatePosition);
        window.addEventListener('scroll', updatePosition, true);
        return () => {
            window.removeEventListener('resize', updatePosition);
            window.removeEventListener('scroll', updatePosition, true);
        };
    }, [isOpen, triggerRef, side, sideOffset, align, collisionPadding]);

    useEffect(() => {
        if (isOpen) menuRef.current?.querySelector('[role="menuitem"]:not([disabled])')?.focus();
    }, [isOpen]);

    if (!context) throw new Error('DropdownMenuContent must be used inside DropdownMenu.');
    if (!context.open) return null;

    return <div ref={(node) => { menuRef.current = node; context.contentRef.current = node; }} role="menu" data-side={side}
        onKeyDown={(event) => {
            onKeyDown?.(event);
            if (event.defaultPrevented) return;
            const items = Array.from(event.currentTarget.querySelectorAll('[role="menuitem"]:not([disabled])'));
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                const current = items.indexOf(document.activeElement);
                const delta = event.key === 'ArrowDown' ? 1 : -1;
                items[(current + delta + items.length) % items.length]?.focus();
            } else if (event.key === 'Home') { event.preventDefault(); items[0]?.focus(); }
            else if (event.key === 'End') { event.preventDefault(); items.at(-1)?.focus(); }
        }}
        className={cn('fixed z-50 max-h-[var(--rd-menu-content-available-height)] min-w-44 overflow-y-auto border border-border bg-paper p-1.5 text-ink shadow-raised outline-none', className)}
        style={{
            top: position?.top ?? 0,
            left: position?.left ?? 0,
            visibility: position ? 'visible' : 'hidden',
            '--rd-menu-content-available-height': 'calc(100dvh - ' + (Number(collisionPadding) * 2) + 'px)',
        }}
        {...props}>{children}</div>;
}

export function DropdownMenuItem({ asChild = false, className = '', children, onClick, onSelect, disabled = false, ...props }) {
    const context = useContext(DropdownMenuContext);
    const itemProps = {
        role: 'menuitem',
        tabIndex: disabled ? -1 : 0,
        'aria-disabled': disabled || undefined,
        className: cn('flex min-h-10 w-full cursor-pointer items-center px-3 py-2 text-start text-sm outline-none hover:bg-surface-muted focus:bg-surface-muted aria-disabled:pointer-events-none aria-disabled:opacity-40', className),
        ...props,
        onClick: (event) => {
            if (disabled) { event.preventDefault(); return; }
            onClick?.(event);
            onSelect?.(event);
            if (!event.defaultPrevented) context?.close('select');
        },
    };
    if (asChild && isValidElement(children)) return cloneElement(children, {
        ...itemProps, ...children.props,
        onClick: (event) => { children.props.onClick?.(event); itemProps.onClick(event); },
    });
    return <button type="button" disabled={disabled} {...itemProps}>{children}</button>;
}

export function DropdownMenuLabel({ className = '', ...props }) {
    return <div role="presentation" className={cn('px-3 py-2 text-xs font-bold text-muted', className)} {...props} />;
}
export function DropdownMenuSeparator({ className = '', ...props }) {
    return <div role="separator" className={cn('my-1 h-px bg-border', className)} {...props} />;
}
DropdownMenu.Root = DropdownMenu;
DropdownMenu.Trigger = DropdownMenuTrigger;
DropdownMenu.Portal = DropdownMenuPortal;
DropdownMenu.Content = DropdownMenuContent;
DropdownMenu.Item = DropdownMenuItem;
DropdownMenu.Label = DropdownMenuLabel;
DropdownMenu.Separator = DropdownMenuSeparator;

export function Breadcrumbs({ items = [], ariaLabel = 'Breadcrumb', className = '' }) {
    if (!items.length) return null;

    return (
        <nav aria-label={ariaLabel} className={cn('flex min-w-0 items-center', className)}>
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
