import { forwardRef, isValidElement, useLayoutEffect } from 'react';
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { cn } from '../../lib/utils';

export const Dialog = DialogPrimitive.Root;
function createDialogAction(Primitive) {
    return forwardRef(function DialogAction({ asChild = false, children, render, ...props }, ref) {
        const child = asChild && isValidElement(children) ? children : null;
        return (
            <Primitive
                ref={ref}
                {...props}
                render={render ?? child ?? undefined}
            >
                {child ? undefined : children}
            </Primitive>
        );
    });
}

export const DialogTrigger = createDialogAction(DialogPrimitive.Trigger);
export const DialogClose = createDialogAction(DialogPrimitive.Close);

export function DialogContent({ children, className = '', overlayClassName = '', placement = 'center', ...props }) {
    const isMainContent = placement === 'main-content';

    useLayoutEffect(() => {
        if (!isMainContent) return undefined;
        const root = document.documentElement;
        let resizeObserver;
        let mutationObserver;
        let observedHeader = null;
        let observedNavigation = null;
        let frameId = null;

        const measure = () => {
            const header = document.querySelector('[data-site-header]');
            const navigation = document.querySelector('[data-testid="public-bottom-navigation"], [data-testid="authenticated-bottom-navigation"]');

            // Keep ResizeObserver subscriptions stable instead of disconnecting and
            // rebuilding them on every scroll/resize measurement.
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
            root.style.setProperty('--rd-main-dialog-top-inset', (headerBottom + 12) + 'px');
            root.style.setProperty('--rd-main-dialog-bottom-inset', (navInset + 12) + 'px');
        };

        const scheduleMeasure = () => {
            if (frameId !== null) cancelAnimationFrame(frameId);
            frameId = requestAnimationFrame(() => {
                frameId = null;
                measure();
            });
        };

        if (typeof ResizeObserver === 'function') resizeObserver = new ResizeObserver(scheduleMeasure);
        measure();
        mutationObserver = new MutationObserver(scheduleMeasure);
        mutationObserver.observe(document.body, { childList: true, subtree: true });
        window.addEventListener('resize', scheduleMeasure, { passive: true });
        window.addEventListener('scroll', scheduleMeasure, { passive: true });
        window.visualViewport?.addEventListener('resize', scheduleMeasure);

        return () => {
            if (frameId !== null) cancelAnimationFrame(frameId);
            resizeObserver?.disconnect();
            mutationObserver?.disconnect();
            window.removeEventListener('resize', scheduleMeasure);
            window.removeEventListener('scroll', scheduleMeasure);
            window.visualViewport?.removeEventListener('resize', scheduleMeasure);
            root.style.removeProperty('--rd-main-dialog-top-inset');
            root.style.removeProperty('--rd-main-dialog-bottom-inset');
        };
    }, [isMainContent]);
    return (
        <DialogPrimitive.Portal>
            <DialogPrimitive.Backdrop className={cn('fixed inset-0 z-50 bg-[color:var(--color-overlay)] backdrop-blur-[var(--overlay-backdrop-blur)]', overlayClassName)} />
            <DialogPrimitive.Viewport className={isMainContent ? 'fixed inset-0 z-50 flex items-center justify-center overflow-hidden px-3' : placement === 'drawer' ? 'fixed inset-0 z-50 flex' : 'fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4'}
                style={isMainContent ? { paddingTop: 'var(--rd-main-dialog-top-inset, 12px)', paddingBottom: 'var(--rd-main-dialog-bottom-inset, 12px)' } : undefined}>
                <DialogPrimitive.Popup
                    className={cn(isMainContent ? 'flex min-h-0 max-h-full w-full flex-col overflow-hidden overscroll-contain border border-border bg-paper p-0 text-ink shadow-raised outline-none ring-1 ring-[color:color-mix(in_srgb,var(--color-ink)_6%,transparent)]' : placement === 'drawer' ? 'ms-auto h-dvh max-h-dvh min-h-0 w-[min(22rem,calc(100vw-2.75rem))] overflow-y-auto overscroll-y-contain border-y-0 border-e border-border bg-paper p-0 text-ink shadow-raised outline-none ring-0' : 'max-h-[min(88dvh,48rem)] w-full max-w-xl overflow-y-auto border border-border bg-paper p-5 text-ink shadow-raised outline-none ring-1 ring-[color:color-mix(in_srgb,var(--color-ink)_6%,transparent)] sm:p-7', 'focus-visible:ring-2 focus-visible:ring-focus', className)}
                    style={isMainContent ? { height: 'min(calc(100dvh - var(--rd-main-dialog-top-inset, 12px) - var(--rd-main-dialog-bottom-inset, 12px)), 48rem)', maxHeight: 'calc(100dvh - var(--rd-main-dialog-top-inset, 12px) - var(--rd-main-dialog-bottom-inset, 12px))' } : undefined}
                    {...props}
                >
                    {children}
                </DialogPrimitive.Popup>
            </DialogPrimitive.Viewport>
        </DialogPrimitive.Portal>
    );
}

export function DialogTitle({ className = '', ...props }) {
    return <DialogPrimitive.Title className={cn('text-xl font-extrabold leading-heading tracking-[-.02em] text-ink', className)} {...props} />;
}

export function DialogDescription({ className = '', ...props }) {
    return <DialogPrimitive.Description className={cn('mt-2 text-sm leading-7 text-muted', className)} {...props} />;
}
