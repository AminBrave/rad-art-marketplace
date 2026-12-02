import * as SeparatorPrimitive from "@radix-ui/react-separator";
import { cva } from "class-variance-authority";
import { cn } from "../../../lib/utils";

const separatorVariants = cva("shrink-0", {
    variants: { tone: { section: "bg-divider-section", group: "bg-divider-group", nested: "bg-divider-nested" } },
    defaultVariants: { tone: "group" },
});

/** ATOM — Separator on Radix (semantics + orientation for free). */
export function Separator({ orientation = "horizontal", decorative = true, tone, className, ...props }) {
    return <SeparatorPrimitive.Root orientation={orientation} decorative={decorative} className={cn(separatorVariants({ tone }), orientation === "vertical" ? "h-full w-px" : "h-px w-full", className)} {...props} />;
}
