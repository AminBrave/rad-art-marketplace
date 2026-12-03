import { cva } from "class-variance-authority";
import { cn } from "../../../lib/utils";

/** ATOM — Badge/StatusBadge. Status is always text + tint, never colour alone. */
export const badgeVariants = cva("inline-flex items-center gap-1 px-3 py-1 text-xs font-bold leading-normal", {
    variants: {
        variant: {
            neutral: "bg-surface-muted text-muted",
            success: "bg-success-surface text-success",
            warning: "bg-warning-surface text-warning",
            danger: "bg-danger-surface text-danger",
            info: "bg-info-surface text-info",
            accent: "bg-accent-surface text-terracotta-strong",
        },
    },
    defaultVariants: { variant: "neutral" },
});

export function Badge({ children, variant, className, ...props }) {
    return <span className={cn(badgeVariants({ variant }), className)} {...props}>{children}</span>;
}

const statusVariants = {
    pending_review: "warning", changes_requested: "info", approved: "success", published: "success", available: "success",
    rejected: "danger", sold: "neutral", not_for_sale: "neutral", private: "neutral", public: "success",
};

export function StatusBadge({ status, label, className }) {
    return <Badge variant={statusVariants[status] ?? "neutral"} className={className}>{label ?? status ?? "نامشخص"}</Badge>;
}
