import { Children, createContext, useContext, useId, useLayoutEffect, useRef, useState, useCallback, cloneElement, isValidElement } from 'react';
import { createPortal } from 'react-dom';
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
        return <button type="button" onClick={handleClick} {...props}>{children}</button>;
    };
}
export const AlertDialogTrigger = createAction(true);
export const AlertDialogCancel = createAction(false);
export const AlertDialogAction = createAction(false);

export function AlertDialogContent({ className = '', children, ...props }) {
    const context = useContext(AlertDialogContext);
    const dialogRef = useRef(null);
    const openRef = useRef(context?.open);
    openRef.current = context?.open;
    if (!context) throw new Error('AlertDialogContent must be used inside AlertDialog.');
    useLayoutEffect(() => {
        const element = dialogRef.current;
        if (!element || !context.open) return undefined;
        if (!element.open) element.showModal();
        return () => { if (element.open) element.close(); };
    }, [context.open]);
    if (!context.open) return null;
    const dialog = <dialog ref={dialogRef} role="alertdialog" data-testid="alert-dialog-backdrop"
            aria-labelledby={hasChildType(children, AlertDialogTitle) ? 'alert-dialog-' + context.id + '-title' : undefined}
            aria-describedby={hasChildType(children, AlertDialogDescription) ? 'alert-dialog-' + context.id + '-description' : undefined}
            className="fixed inset-0 m-auto flex h-full w-full max-h-none max-w-full items-center justify-center overflow-visible bg-transparent p-4 [&::backdrop]:bg-ink/50"
            onCancel={(event) => { event.preventDefault(); context.setOpen(false); }}
            onClose={() => { if (openRef.current) context.setOpen(false); }}
            onClick={(event) => { if (event.target === event.currentTarget) context.setOpen(false); }}
            {...props}>
            <div className={cn('max-h-[min(88dvh,48rem)] w-full max-w-lg overflow-y-auto border border-border bg-paper p-5 text-ink shadow-raised outline-none focus-visible:ring-2 focus-visible:ring-focus sm:p-7', className)}>
                {children}
            </div>
        </dialog>;
    return typeof document === 'undefined' ? dialog : createPortal(dialog, document.body);
}
export function AlertDialogTitle({ className = '', ...props }) {
    const context = useContext(AlertDialogContext);
    return <h2 id={context ? 'alert-dialog-' + context.id + '-title' : undefined}
        className={cn('text-base font-extrabold text-ink sm:text-lg', className)} {...props} />;
}
export function AlertDialogDescription({ className = '', ...props }) {
    const context = useContext(AlertDialogContext);
    return <p id={context ? 'alert-dialog-' + context.id + '-description' : undefined}
        className={cn('mt-2 text-sm leading-7 text-muted', className)} {...props} />;
}
