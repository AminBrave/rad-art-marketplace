import { forwardRef } from "react";
import { cn } from "../../../lib/utils";

/**
 * ORGANISM — Container/Section. Each section owns its own content width and gutters ("full" is edge to edge
 * for viewport-wide backgrounds). Class names keep the `rd-container*` hooks used by app.css.
 */
const widths = {
    reading: "mx-auto w-full max-w-content-reading",
    wide: "mx-auto w-full max-w-content",
    full: "w-full max-w-none",
};

export const Container = forwardRef(function Container({ as: Element = "div", width = "wide", className, ...props }, ref) {
    const resolved = Object.hasOwn(widths, width) ? width : "wide";
    return <Element ref={ref} className={cn("rd-container min-w-0", resolved !== "wide" && `rd-container--${resolved}`, widths[resolved], className)} {...props} />;
});

export const Section = forwardRef(function Section({ as: Element = "section", bleed = false, className, ...props }, ref) {
    return <Element ref={ref} className={cn("min-w-0", Element === "section" && "py-16 sm:py-24", bleed && "rd-bleed", className)} {...props} />;
});
