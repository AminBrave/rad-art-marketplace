import { forwardRef, isValidElement } from 'react';
import { AlertDialog as AlertDialogPrimitive } from '@base-ui/react/alert-dialog';
import { cn } from '../../lib/utils';
import { ModalBackdrop } from './ModalBackdrop';

export const AlertDialog = AlertDialogPrimitive.Root;
function createAlertDialogAction(Primitive) {
    return forwardRef(function AlertDialogActionComponent({ asChild = false, children, render, ...props }, ref) {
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

export const AlertDialogTrigger = createAlertDialogAction(AlertDialogPrimitive.Trigger);
export const AlertDialogCancel = createAlertDialogAction(AlertDialogPrimitive.Close);
export const AlertDialogAction = createAlertDialogAction(AlertDialogPrimitive.Close);

export function AlertDialogContent({ className = '', overlayClassName = '', ...props }) {
    return (
        <AlertDialogPrimitive.Portal>
            <ModalBackdrop className={overlayClassName} data-testid="alert-dialog-backdrop" />
            <AlertDialogPrimitive.Popup
                className={cn('fixed start-1/2 top-1/2 z-[1001] max-h-[min(88dvh,48rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-border bg-paper p-5 text-ink shadow-raised outline-none focus-visible:ring-2 focus-visible:ring-focus sm:p-7', className)}
                {...props}
            />
        </AlertDialogPrimitive.Portal>
    );
}

export function AlertDialogTitle({ className = '', ...props }) {
    return <AlertDialogPrimitive.Title className={cn('text-base font-extrabold text-ink sm:text-lg', className)} {...props} />;
}

export function AlertDialogDescription({ className = '', ...props }) {
    return <AlertDialogPrimitive.Description className={cn('mt-2 text-sm leading-7 text-muted', className)} {...props} />;
}
