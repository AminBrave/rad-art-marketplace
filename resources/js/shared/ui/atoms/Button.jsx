import { forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { Link } from "react-router-dom";
import { Tooltip } from "../Tooltip";
import { cn } from "../../../lib/utils";

/**
 * ATOM — Button. One cva recipe drives <Button>, <ButtonLink> and any element
 * rendered through `asChild`, so link-styled buttons can never drift.
 */
export const buttonVariants = cva(
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap border border-transparent font-bold leading-[1.4] no-underline transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    {
        variants: {
            variant: {
                primary: "bg-terracotta text-inverse hover:bg-terracotta-strong",
                secondary: "border-border bg-surface-muted text-ink hover:border-border-strong",
                outline: "border-border-strong bg-transparent text-ink hover:border-terracotta hover:text-terracotta-strong",
                ghost: "bg-transparent text-ink hover:bg-surface-muted",
                danger: "bg-danger text-inverse hover:opacity-90",
                contrast: "bg-ink text-inverse hover:bg-terracotta-strong",
            },
            size: {
                sm: "min-h-9 px-3 text-xs",
                md: "min-h-11 px-4 text-sm",
                lg: "min-h-12 px-6 text-sm sm:text-base",
                icon: "size-11 p-0",
            },
        },
        defaultVariants: { variant: "primary", size: "md" },
    },
);

/** Back-compat helper for non-React-Router elements that must look like buttons. */
export const buttonStyles = ({ variant, size, className } = {}) => cn(buttonVariants({ variant, size }), className);

export const Button = forwardRef(function Button({ asChild = false, variant, size, loading = false, disabled = false, type = "button", className, children, ...props }, ref) {
    if (asChild) {
        return <Slot ref={ref} className={buttonStyles({ variant, size, className })} {...props}>{children}</Slot>;
    }
    return (
        <button ref={ref} type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={buttonStyles({ variant, size, className })} {...props}>
            {loading && <span aria-hidden="true" className="size-4 animate-spin border-2 border-current border-e-transparent motion-reduce:animate-none" />}
            {children}
        </button>
    );
});

/** Navigation that looks like a button: `to` → router link, `href` → anchor. */
export const ButtonLink = forwardRef(function ButtonLink({ to, href, variant, size, className, children, ...props }, ref) {
    return (
        <Button asChild variant={variant} size={size} className={className}>
            {to ? <Link ref={ref} to={to} {...props}>{children}</Link> : <a ref={ref} href={href} {...props}>{children}</a>}
        </Button>
    );
});

export const IconButton = forwardRef(function IconButton({ children, label, title, size = "icon", variant = "outline", className, ...props }, ref) {
    const accessibleLabel = label ?? title;
    return (
        <Tooltip content={accessibleLabel}>
            <Button ref={ref} variant={variant} size={size} aria-label={accessibleLabel} className={className} {...props}>{children}</Button>
        </Tooltip>
    );
});
