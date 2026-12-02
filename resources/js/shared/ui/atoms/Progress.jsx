import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "../../../lib/utils";

/** ATOM — Progress on Radix (role=progressbar + aria values handled by the primitive). */
export function Progress({ value = 0, max = 100, label, className, ...props }) {
    const safeMax = Number(max) > 0 ? Number(max) : 100;
    const safeValue = Math.min(safeMax, Math.max(0, Number(value) || 0));
    return (
        <ProgressPrimitive.Root value={safeValue} max={safeMax} aria-label={label} className={cn("relative block h-2 w-full overflow-hidden bg-surface-muted", className)} {...props}>
            <ProgressPrimitive.Indicator className="h-full bg-terracotta transition-[width] motion-reduce:transition-none" style={{ width: `${(safeValue / safeMax) * 100}%` }} />
        </ProgressPrimitive.Root>
    );
}
