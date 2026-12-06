import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";
import { cn } from "../../../lib/utils";

/**
 * ATOM — Checkbox on Radix with a native-input-style API: `onChange` receives
 * { target: { name, value, type: "checkbox", checked } }. With children it renders as a labelled row.
 */
export function Checkbox({ children, checked, defaultChecked, onChange, name, value = "on", required = false, disabled = false, className, ...props }) {
    const hasLabel = children !== undefined && children !== null;
    return (
        <CheckboxPrimitive.Root
            checked={checked}
            defaultChecked={defaultChecked}
            onCheckedChange={(nextChecked) => onChange?.({ target: { name, value, type: "checkbox", checked: nextChecked === true } })}
            name={name}
            value={value}
            required={required}
            disabled={disabled}
            className={cn(
                "group outline-hidden disabled:cursor-not-allowed disabled:opacity-50",
                hasLabel ? "inline-flex min-h-11 w-fit min-w-0 max-w-full items-center gap-3 text-start" : "inline-flex size-5 shrink-0 items-center justify-center",
                className,
            )}
            {...props}
        >
            <span aria-hidden="true" className="inline-flex size-5 shrink-0 items-center justify-center border border-border-strong bg-paper text-inverse transition-colors group-focus-visible:ring-2 group-focus-visible:ring-focus group-data-[state=checked]:border-terracotta group-data-[state=checked]:bg-terracotta group-data-[state=indeterminate]:border-terracotta group-data-[state=indeterminate]:bg-terracotta">
                <CheckboxPrimitive.Indicator className="flex items-center justify-center"><Check size={14} strokeWidth={3} aria-hidden="true" /></CheckboxPrimitive.Indicator>
            </span>
            {children}
        </CheckboxPrimitive.Root>
    );
}
