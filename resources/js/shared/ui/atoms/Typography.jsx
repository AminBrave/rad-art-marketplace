import { forwardRef } from "react";
import { cva } from "class-variance-authority";
import { Link } from "react-router-dom";
import { cn } from "../../../lib/utils";

/**
 * ATOM — Typography. Size roles are Tailwind utilities (`rd-type-*`, defined
 * once in resources/css/app.css); colour comes from semantic tokens so the same
 * atom is correct on any tone region.
 */
const headingVariants = cva("min-w-0 break-words text-ink", {
    variants: {
        size: {
            display: "rd-type-display", xl: "rd-type-headline", lg: "rd-type-title",
            md: "rd-type-subtitle", sm: "rd-type-label", xs: "rd-type-caption",
        },
    },
    defaultVariants: { size: "md" },
});

export const Heading = forwardRef(function Heading({ as: Element = "h2", size, className, ...props }, ref) {
    return <Element ref={ref} className={cn(headingVariants({ size }), className)} {...props} />;
});

const textVariants = cva("min-w-0", {
    variants: {
        size: { lg: "rd-type-lead", md: "rd-type-body", sm: "rd-type-small", xs: "rd-type-caption" },
        color: { ink: "text-ink", muted: "text-muted", subtle: "text-subtle", inverse: "text-inverse", accent: "text-terracotta-strong", danger: "text-danger", success: "text-success" },
    },
    defaultVariants: { size: "md", color: "ink" },
});

export const Text = forwardRef(function Text({ as: Element = "p", size, color, className, ...props }, ref) {
    return <Element ref={ref} className={cn(textVariants({ size, color }), className)} {...props} />;
});

/** Eyebrow — short category label above a heading. Sentence case; only when it carries information. */
export function Eyebrow({ children, className }) {
    return <p className={cn("rd-type-caption font-bold text-terracotta-strong", className)}>{children}</p>;
}

export const TextLink = forwardRef(function TextLink({ to, href, className, children, ...props }, ref) {
    const classes = cn("inline-flex min-h-11 items-center gap-2 text-sm font-bold text-terracotta-strong underline-offset-4 transition-colors hover:text-ink hover:underline", className);
    return to ? <Link ref={ref} to={to} className={classes} {...props}>{children}</Link> : <a ref={ref} href={href} className={classes} {...props}>{children}</a>;
});
