import { forwardRef } from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../../lib/utils";

/** MOLECULE — Card: a coherent information group. Prefer whitespace and alignment over wrapping every section. */
export const Card = forwardRef(function Card({ as: Element = "article", interactive = false, className, ...props }, ref) {
    return <Element ref={ref} className={cn("min-w-0 border border-divider-group bg-paper", interactive && "transition-colors hover:border-border-strong", className)} {...props} />;
});

const calloutVariants = cva("min-w-0 border border-divider-group border-s-4 p-4 text-ink", {
    variants: {
        variant: {
            info: "border-s-terracotta bg-accent-surface",
            success: "border-s-success bg-success-surface",
            warning: "border-s-warning bg-warning-surface",
            danger: "border-s-danger bg-danger-surface",
        },
    },
    defaultVariants: { variant: "info" },
});

/** MOLECULE — Callout: an aside with a title and body (for a one-line status message use Notice). */
export const Callout = forwardRef(function Callout({ as: Element = "aside", variant, title, children, className, ...props }, ref) {
    return (
        <Element ref={ref} role={props.role ?? "note"} className={cn(calloutVariants({ variant }), className)} {...props}>
            {title && <p className="font-bold">{title}</p>}
            {children && <div className={cn(title && "mt-1", "rd-type-small")}>{children}</div>}
        </Element>
    );
});
