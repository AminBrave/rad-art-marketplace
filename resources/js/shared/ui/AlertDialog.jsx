import { Children, createContext, useContext, useId, useState, useCallback, cloneElement, isValidElement } from 'react';
import {
    Dialog as AriaDialog,
    Heading as AriaHeading,
    Modal,
    ModalOverlay,
    Text as AriaText,
} from 'react-aria-components';
import { Button as AriaButton } from 'react-aria-components';
import { cn } from '../../lib/utils';

const AlertDialogContext = createContext(null);
const cleanId = (id) => id.replace(/:/g, '');
const hasChildType = (children, type) => Children.toArray(children).some((child) =>
    isValidElement(child) && (child.type === type || hasChildType(child.props.children, type))
);

export function AlertDialog({ open, defaultOpen = false, onOpenChange, children }) {
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const isOpen = open === undefined ? internalOpen : open;
    const id = cleanId(useId());
    const setOpen = useCallback((next) => {
        if (open === undefined) setInternalOpen(next);
        onOpenChange?.(next);
    }, [open, onOpenChange]);
    return <AlertDialogContext.Provider value={{ open: isOpen, setOpen, id }}>{children}</AlertDialogContext.Provider>;
}

function createAction(nextOpen) {
    return function AlertDialogActionComponent({ asChild = false, render, children, onClick, ...props }) {
        const context = useContext(AlertDialogContext);
        if (!context) throw new Error('Alert dialog actions must be used inside AlertDialog.');
        const handleClick = (event) => { onClick?.(event); if (!event.defaultPrevented) context.setOpen(nextOpen); };
        const target = render ?? (asChild ? children : null);
        if (isValidElement(target)) return cloneElement(target, {
            ...props, ...target.props,
            onClick: (event) => { target.props.onClick?.(event); handleClick(event); },
        });
        return <AriaButton type="button" onClick={handleClick} {...props}>{children}</AriaButton>;
    };
}
export const AlertDialogTrigger = createAction(true);
export const AlertDialogCancel = createAction(false);
export const AlertDialogAction = createAction(false);

export function AlertDialogContent({ className = '', children, ...props }) {
    const context = useContext(AlertDialogContext);
    if (!context) throw new Error('AlertDialogContent must be used inside AlertDialog.');
    if (!context.open) return null;

    return (
        <ModalOverlay
            isOpen={context.open}
            onOpenChange={context.setOpen}
            data-testid="alert-dialog-backdrop"
            isDismissable={false}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4"
        >
            <Modal isOpen={context.open} onOpenChange={context.setOpen} isDismissable={false} className="m-auto flex max-h-full w-full max-w-full items-center justify-center overflow-visible bg-transparent">
                <AriaDialog
                    role="alertdialog"
                    aria-labelledby={hasChildType(children, AlertDialogTitle) ? 'alert-dialog-' + context.id + '-title' : undefined}
                    aria-describedby={hasChildType(children, AlertDialogDescription) ? 'alert-dialog-' + context.id + '-description' : undefined}
                    className={cn('max-h-[min(88dvh,48rem)] w-full max-w-lg overflow-y-auto border border-border bg-paper p-5 text-ink shadow-raised outline-none focus-visible:ring-2 focus-visible:ring-focus sm:p-7', className)}
                    {...props}
                >
                    {children}
                </AriaDialog>
            </Modal>
        </ModalOverlay>
    );
}
export function AlertDialogTitle({ className = '', ...props }) {
    const context = useContext(AlertDialogContext);
    return <AriaHeading slot="title" id={context ? 'alert-dialog-' + context.id + '-title' : undefined}
        className={cn('text-base font-extrabold text-ink sm:text-lg', className)} {...props} />;
}
export function AlertDialogDescription({ className = '', ...props }) {
    const context = useContext(AlertDialogContext);
    return <AriaText slot="description" id={context ? 'alert-dialog-' + context.id + '-description' : undefined}
        className={cn('mt-2 text-sm leading-7 text-muted', className)} {...props} />;
}
