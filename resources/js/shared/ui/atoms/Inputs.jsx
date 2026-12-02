import { forwardRef } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../../lib/utils";

/** ATOM — text-entry controls share one recipe. */
export const controlStyles = "w-full min-h-11 border border-border-strong bg-paper px-3.5 py-2 font-sans text-sm text-ink transition-colors placeholder:text-subtle focus-visible:border-focus disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-65 aria-invalid:border-danger";

export const TextInput = forwardRef(function TextInput({ className, ...props }, ref) {
    return <input ref={ref} className={cn(controlStyles, className)} {...props} />;
});

export const TextareaField = forwardRef(function TextareaField({ className, rows = 4, ...props }, ref) {
    return <textarea ref={ref} rows={rows} className={cn(controlStyles, "min-h-28 resize-y leading-copy", className)} {...props} />;
});

export const FileInput = forwardRef(function FileInput({ className, ...props }, ref) {
    return <input ref={ref} type="file" className={cn(controlStyles, "cursor-pointer file:me-3 file:border-0 file:bg-surface-muted file:px-3 file:py-2 file:font-semibold", className)} {...props} />;
});

/** Native <select> with a direction-aware chevron. Prefer it over a custom listbox for simple filters. */
export const NativeSelect = forwardRef(function NativeSelect({ className, children, ...props }, ref) {
    return (
        <div className="relative">
            <select ref={ref} className={cn(controlStyles, "appearance-none pe-10", className)} {...props}>{children}</select>
            <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-muted" />
        </div>
    );
});
