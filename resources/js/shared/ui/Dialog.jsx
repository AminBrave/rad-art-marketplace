import { forwardRef, isValidElement } from 'react';
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { cn } from '../../lib/utils';

export const Dialog = DialogPrimitive.Root;
function createDialogAction(Primitive, displayName) {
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

export const DialogTrigger = createDialogAction(DialogPrimitive.Trigger, 'DialogTrigger');
export const DialogClose = createDialogAction(DialogPrimitive.Close, 'DialogClose');

export function DialogContent({ children, className = '', overlayClassName = '', placement = 'center', ...props }) {
    return (
        <DialogPrimitive.Portal>
            <DialogPrimitive.Backdrop className={cn('fixed inset-0 z-50 bg-[color:var(--color-overlay)] backdrop-blur-[var(--overlay-backdrop-blur)]', overlayClassName)} />
            <DialogPrimitive.Viewport className={placement === 'drawer' ? 'fixed inset-0 z-50 flex' : 'fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4'}>
                <DialogPrimitive.Popup
                    className={cn(placement === 'drawer' ? 'ms-auto h-dvh max-h-dvh min-h-0 w-[min(22rem,calc(100vw-2.75rem))] overflow-y-auto overscroll-y-contain border-y-0 border-e border-border bg-paper p-0 text-ink shadow-raised outline-none ring-0' : 'max-h-[min(88dvh,48rem)] w-full max-w-xl overflow-y-auto border border-border bg-paper p-5 text-ink shadow-raised outline-none ring-1 ring-[color:color-mix(in_srgb,var(--color-ink)_6%,transparent)] sm:p-7', 'focus-visible:ring-2 focus-visible:ring-focus', className)}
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
