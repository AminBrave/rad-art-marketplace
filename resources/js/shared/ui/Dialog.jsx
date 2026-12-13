import { Children, createContext, useContext, useId, useLayoutEffect, useEffect, useState, useCallback, cloneElement, isValidElement } from 'react';
import {
    Dialog as AriaDialog,
    Heading as AriaHeading,
    Modal,
    Text as AriaText,
} from 'react-aria-components';
import { Button as AriaButton } from 'react-aria-components';
import { cn } from '../../lib/utils';

const DialogContext = createContext(null);
const cleanId = (id) => id.replace(/:/g, '');
const hasChildType = (children, type) => Children.toArray(children).some((child) =>
    isValidElement(child) && (child.type === type || hasChildType(child.props.children, type))
);

export function Dialog({ open, defaultOpen = false, onOpenChange, autoCloseAfter, children }) {
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const isOpen = open === undefined ? internalOpen : open;
    const id = cleanId(useId());
    const setOpen = useCallback((next) => {
        if (open === undefined) setInternalOpen(next);
        onOpenChange?.(next);
    }, [open, onOpenChange]);
    useEffect(() => {
        if (!isOpen || !Number.isFinite(autoCloseAfter) || autoCloseAfter <= 0) return undefined;
        const timeoutId = window.setTimeout(() => setOpen(false), autoCloseAfter);
        return () => window.clearTimeout(timeoutId);
    }, [autoCloseAfter, isOpen, setOpen]);
    return <DialogContext.Provider value={{ open: isOpen, setOpen, id }}>{children}</DialogContext.Provider>;
}

function DialogAction({ asChild = false, render, children, onClick, ...props }) {
    const context = useContext(DialogContext);
    if (!context) throw new Error('Dialog actions must be used inside Dialog.');
    const actionProps = { type: 'button', ...props, onClick: (event) => {
        onClick?.(event);
        if (!event.defaultPrevented) context.setOpen(true);
    }};
    const target = render ?? (asChild ? children : null);
    if (isValidElement(target)) return cloneElement(target, {
        ...actionProps, ...target.props,
        onClick: (event) => { target.props.onClick?.(event); actionProps.onClick(event); },
    });
    return <AriaButton {...actionProps}>{children}</AriaButton>;
}
export const DialogTrigger = DialogAction;
export function DialogClose({ asChild = false, render, children, onClick, ...props }) {
    const context = useContext(DialogContext);
    if (!context) throw new Error('DialogClose must be used inside Dialog.');
    const handleClick = (event) => { onClick?.(event); if (!event.defaultPrevented) context.setOpen(false); };
    const target = render ?? (asChild ? children : null);
    if (isValidElement(target)) return cloneElement(target, {
        ...props, ...target.props,
        onClick: (event) => { target.props.onClick?.(event); handleClick(event); },
    });
    return <AriaButton type="button" onClick={handleClick} {...props}>{children}</AriaButton>;
}

export function DialogContent({ children, className = '', placement = 'center', ...props }) {
    const context = useContext(DialogContext);
    if (!context) throw new Error('DialogContent must be used inside Dialog.');
    const isMainContent = placement === 'main-content';
    const isDrawer = placement === 'drawer';

    useLayoutEffect(() => {
        if (!isMainContent || !context.open) return undefined;
        const root = document.documentElement;
        let resizeObserver;
        let mutationObserver;
        let observedHeader = null;
        let observedNavigation = null;
        let frameId = null;
        const measure = () => {
            const header = document.querySelector('[data-site-header]');
            const navigation = document.querySelector('[data-testid="public-bottom-navigation"], [data-testid="authenticated-bottom-navigation"]');
            if (header !== observedHeader || navigation !== observedNavigation) {
                if (observedHeader) resizeObserver?.unobserve(observedHeader);
                if (observedNavigation) resizeObserver?.unobserve(observedNavigation);
                observedHeader = header;
                observedNavigation = navigation;
                if (header) resizeObserver?.observe(header);
                if (navigation) resizeObserver?.observe(navigation);
            }
            const viewportHeight = window.visualViewport?.height || window.innerHeight;
            const headerRect = header?.getBoundingClientRect();
            const navRect = navigation?.getBoundingClientRect();
            const headerBottom = headerRect && headerRect.bottom > 0 && headerRect.top < viewportHeight
                ? Math.min(viewportHeight, Math.max(0, headerRect.bottom)) : 0;
            const navInset = navRect && navRect.top < viewportHeight && navRect.bottom > 0
                ? Math.max(0, viewportHeight - Math.max(0, navRect.top)) : 0;
            root.style.setProperty('--rd-main-dialog-top-inset', String(headerBottom + 12) + 'px');
            root.style.setProperty('--rd-main-dialog-bottom-inset', String(navInset + 12) + 'px');
        };
        const scheduleMeasure = () => {
            if (frameId !== null) window.cancelAnimationFrame(frameId);
            frameId = window.requestAnimationFrame(() => { frameId = null; measure(); });
        };
        if (typeof window.ResizeObserver === 'function') resizeObserver = new window.ResizeObserver(scheduleMeasure);
        measure();
        if (typeof window.MutationObserver === 'function') {
            mutationObserver = new window.MutationObserver(scheduleMeasure);
            mutationObserver.observe(document.body, { childList: true, subtree: true });
        }
        window.addEventListener('resize', scheduleMeasure, { passive: true });
        window.addEventListener('scroll', scheduleMeasure, { passive: true });
        window.visualViewport?.addEventListener('resize', scheduleMeasure);
        return () => {
            if (frameId !== null) window.cancelAnimationFrame(frameId);
            resizeObserver?.disconnect();
            mutationObserver?.disconnect();
            window.removeEventListener('resize', scheduleMeasure);
            window.removeEventListener('scroll', scheduleMeasure);
            window.visualViewport?.removeEventListener('resize', scheduleMeasure);
            root.style.removeProperty('--rd-main-dialog-top-inset');
            root.style.removeProperty('--rd-main-dialog-bottom-inset');
        };
    }, [isMainContent, context.open]);

    if (!context.open) return null;
    const panelClass = isMainContent
        ? 'flex min-h-0 max-h-full w-full flex-col overflow-hidden overscroll-contain border border-border bg-paper p-0 text-ink shadow-raised outline-none'
        : isDrawer
            ? 'ms-auto h-dvh max-h-dvh min-h-0 w-[min(22rem,calc(100vw-2.75rem))] overflow-y-auto overscroll-y-contain border-y-0 border-e border-border bg-paper p-0 text-ink shadow-raised outline-none'
            : 'max-h-[min(88dvh,48rem)] w-full max-w-xl overflow-y-auto border border-border bg-paper p-5 text-ink shadow-raised outline-none sm:p-7';
    const layoutClass = isMainContent
        ? 'm-0 flex h-full w-full max-w-none items-center justify-center overflow-visible p-3'
        : isDrawer
            ? 'm-0 flex h-dvh w-full max-w-none items-stretch justify-end overflow-visible p-0'
            : 'm-auto flex h-full w-full max-h-none max-w-full items-center justify-center overflow-visible p-4';
    const overlayClass = 'fixed inset-0 z-50 flex items-center justify-center bg-[var(--rd-overlay)] backdrop-blur-[var(--rd-overlay-backdrop-blur)]';

    return (
        <Modal
            isOpen={context.open}
            onOpenChange={context.setOpen}
            isDismissable
            onPointerDown={(event) => {
                if (event.target === event.currentTarget) context.setOpen(false);
            }}
            data-testid="dialog-backdrop"
            className={cn(overlayClass, layoutClass, isMainContent && 'fixed inset-0')}
            style={isMainContent ? {
                paddingTop: 'var(--rd-main-dialog-top-inset, 12px)',
                paddingBottom: 'var(--rd-main-dialog-bottom-inset, 12px)',
            } : undefined}
        >
                <AriaDialog
                    aria-labelledby={hasChildType(children, DialogTitle) ? 'dialog-' + context.id + '-title' : undefined}
                    aria-describedby={hasChildType(children, DialogDescription) ? 'dialog-' + context.id + '-description' : undefined}
                    className={cn(panelClass, 'focus-visible:ring-2 focus-visible:ring-focus', className)}
                    style={isMainContent ? {
                        height: 'min(calc(100dvh - var(--rd-main-dialog-top-inset, 12px) - var(--rd-main-dialog-bottom-inset, 12px)), 48rem)',
                        maxHeight: 'calc(100dvh - var(--rd-main-dialog-top-inset, 12px) - var(--rd-main-dialog-bottom-inset, 12px))',
                    } : undefined}
                    {...props}
                >
                    {children}
                </AriaDialog>
        </Modal>
    );
}

export function DialogTitle({ className = '', ...props }) {
    const context = useContext(DialogContext);
    return <AriaHeading slot="title" id={context ? 'dialog-' + context.id + '-title' : undefined}
        className={cn('text-xl font-extrabold leading-heading tracking-[-.02em] text-ink', className)} {...props} />;
}
export function DialogDescription({ className = '', ...props }) {
    const context = useContext(DialogContext);
    return <AriaText slot="description" id={context ? 'dialog-' + context.id + '-description' : undefined}
        className={cn('mt-2 text-sm leading-7 text-muted', className)} {...props} />;
}
