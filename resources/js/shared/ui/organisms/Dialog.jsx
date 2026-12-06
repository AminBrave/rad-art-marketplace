import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cn } from "../../../lib/utils";

/** ORGANISMS — modal surfaces on Radix. `placement="drawer"` slides in from the inline-end edge. */
export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

const center = "fixed left-1/2 top-1/2 z-50 max-h-[min(88dvh,48rem)] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-border bg-paper p-5 text-ink shadow-raised outline-hidden ring-1 ring-ink/6 sm:p-7";
const drawer = "fixed inset-y-0 end-0 start-auto top-0 z-50 h-dvh max-h-dvh min-h-0 w-[min(22rem,calc(100vw-2.75rem))] max-w-none translate-x-0 translate-y-0 overflow-hidden overscroll-y-contain border-y-0 border-e border-border bg-paper p-0 text-ink shadow-raised outline-hidden ring-0";

export function DialogContent({ children, className, overlayClassName, placement = "center", ...props }) {
    return (
        <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className={cn("fixed inset-0 z-50 bg-(--color-overlay) backdrop-blur-(--overlay-backdrop-blur)", overlayClassName)} />
            <DialogPrimitive.Content className={cn(placement === "drawer" ? drawer : center, "focus-visible:ring-2 focus-visible:ring-focus", className)} {...props}>
                {children}
            </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
    );
}

export function DialogTitle({ className, ...props }) {
    return <DialogPrimitive.Title className={cn("text-xl font-extrabold leading-heading text-ink", className)} {...props} />;
}

export function DialogDescription({ className, ...props }) {
    return <DialogPrimitive.Description className={cn("rd-type-small mt-2 text-muted", className)} {...props} />;
}
