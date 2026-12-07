import { forwardRef } from "react";
import { cn } from "../../lib/utils";

/**
 * @deprecated Thin wrappers kept only so existing callers keep working. Use plain Tailwind and HTML in new
 * code (`flex`, `grid`, `p-4`, `<strong>`, `<em>`, `<code>`, `<blockquote>`, `<kbd>`, `aspect-*`, `sr-only`).
 * Run `node scripts/find-deprecated-ui.mjs` to see what still uses them; delete each once it reports none.
 */
export const Box = forwardRef(function Box({ as: Element = "div", className, ...props }, ref) {
    return <Element ref={ref} className={cn("min-w-0", className)} {...props} />;
});

const directions = { row: "flex-row", column: "flex-col", "row-reverse": "flex-row-reverse", "column-reverse": "flex-col-reverse" };
const alignments = { start: "items-start", center: "items-center", end: "items-end", stretch: "items-stretch", baseline: "items-baseline" };
const justifications = { start: "justify-start", center: "justify-center", end: "justify-end", between: "justify-between", around: "justify-around", evenly: "justify-evenly" };
const gapStyle = (gap) => (gap !== undefined ? { gap: typeof gap === "number" ? `${gap * 0.25}rem` : gap } : {});

export const Flex = forwardRef(function Flex({ as: Element = "div", direction = "row", align, justify, wrap = false, gap, className, style, ...props }, ref) {
    return <Element ref={ref} className={cn("flex min-w-0", directions[direction] ?? directions.row, alignments[align], justifications[justify], wrap && "flex-wrap", className)} style={{ ...gapStyle(gap), ...style }} {...props} />;
});

const columnClasses = { 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-4", 5: "grid-cols-5", 6: "grid-cols-6", 12: "grid-cols-12" };

export const Grid = forwardRef(function Grid({ as: Element = "div", columns, gap, className, style, ...props }, ref) {
    return <Element ref={ref} className={cn("grid min-w-0", columnClasses[columns], className)} style={{ ...gapStyle(gap), ...style }} {...props} />;
});

const insets = { all: "p-4", inline: "px-4", block: "py-4", start: "ps-4", end: "pe-4", top: "pt-4", bottom: "pb-4" };

export const Inset = forwardRef(function Inset({ as: Element = "div", side = "all", className, ...props }, ref) {
    return <Element ref={ref} className={cn(insets[side] ?? insets.all, className)} {...props} />;
});

export const Strong = forwardRef(function Strong({ className, ...props }, ref) {
    return <strong ref={ref} className={cn("font-bold text-ink", className)} {...props} />;
});

export const Em = forwardRef(function Em({ className, ...props }, ref) {
    return <em ref={ref} className={cn("italic", className)} {...props} />;
});

export const Code = forwardRef(function Code({ className, ...props }, ref) {
    return <code ref={ref} dir="ltr" className={cn("bg-surface-muted px-1.5 py-0.5 font-mono text-[.9em] text-ink", className)} {...props} />;
});

export const Quote = forwardRef(function Quote({ className, ...props }, ref) {
    return <q ref={ref} className={cn("text-ink", className)} {...props} />;
});

export const Blockquote = forwardRef(function Blockquote({ className, ...props }, ref) {
    return <blockquote ref={ref} className={cn("border-s-2 border-divider-group ps-4 text-muted", className)} {...props} />;
});

export const AspectRatio = forwardRef(function AspectRatio({ ratio = 1, className, style, ...props }, ref) {
    return <div ref={ref} className={cn("relative w-full overflow-hidden", className)} style={{ aspectRatio: ratio, ...style }} {...props} />;
});

export const Kbd = forwardRef(function Kbd({ className, ...props }, ref) {
    return <kbd ref={ref} dir="ltr" className={cn("inline-flex min-h-6 items-center border border-border bg-surface-muted px-1.5 font-mono text-[.7rem] text-muted", className)} {...props} />;
});

export function AccessibleIcon({ label, children }) {
    return <span role="img" aria-label={label}>{children}</span>;
}

export function VisuallyHidden({ as: Element = "span", className, ...props }) {
    return <Element className={cn("sr-only", className)} {...props} />;
}
