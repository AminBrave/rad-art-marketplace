import { cva } from "class-variance-authority";
import { cn } from "../../../lib/utils";

const noticeVariants = cva("flex flex-wrap items-center justify-between gap-3 border p-3 text-sm", {
    variants: {
        tone: {
            info: "border-border bg-surface-muted text-ink",
            muted: "border-border bg-surface-muted text-muted",
            danger: "border-danger/30 bg-danger-surface text-danger",
            success: "border-success/30 bg-success-surface text-success",
            warning: "border-warning/30 bg-warning-surface text-warning",
        },
    },
    defaultVariants: { tone: "info" },
});

/** MOLECULE — Notice: inline status message with an optional action (retry, undo…). Use role="alert" for errors, role="status" otherwise. */
export function Notice({ tone, role, action, className, children }) {
    return (
        <div role={role} className={cn(noticeVariants({ tone }), className)}>
            <div className="flex min-w-0 items-center gap-3">{children}</div>
            {action}
        </div>
    );
}
