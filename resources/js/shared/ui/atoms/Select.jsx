import { Children, isValidElement } from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "../../../lib/utils";
import { controlStyles } from "./Inputs";

const emptySelectValue = "__radix_empty_option__";
const itemClass = "relative flex min-h-10 cursor-pointer select-none items-center py-2 ps-3 pe-9 text-sm outline-hidden data-highlighted:bg-surface-muted data-highlighted:text-ink data-disabled:pointer-events-none data-disabled:opacity-40";

/**
 * ATOM — SelectField on Radix Select with a native-<select>-style API:
 * pass <option> children and an `onChange` that receives { target: { name, value } }.
 */
export function SelectField({ className, children, value, defaultValue, onChange, name, required = false, disabled = false, placeholder, ...triggerProps }) {
    const options = Children.toArray(children).filter((child) => isValidElement(child) && child.type === "option");
    const emptyOption = options.find((option) => String(option.props.value ?? "") === "");
    const selectableOptions = options.filter((option) => String(option.props.value ?? "") !== "");

    return (
        <SelectPrimitive.Root
            value={value === "" ? "" : value}
            defaultValue={defaultValue === "" ? "" : defaultValue}
            onValueChange={(next) => onChange?.({ target: { name, value: next === emptySelectValue ? "" : next } })}
            name={name}
            required={required}
            disabled={disabled}
        >
            <SelectPrimitive.Trigger className={cn(controlStyles, "flex items-center justify-between gap-3 text-start", className)} {...triggerProps}>
                <SelectPrimitive.Value placeholder={placeholder ?? emptyOption?.props.children} />
                <SelectPrimitive.Icon asChild><ChevronDown size={16} aria-hidden="true" className="shrink-0 text-muted" /></SelectPrimitive.Icon>
            </SelectPrimitive.Trigger>
            <SelectPrimitive.Portal>
                <SelectPrimitive.Content position="popper" sideOffset={4} className="z-90 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) overflow-hidden border border-border bg-paper text-ink shadow-raised">
                    <SelectPrimitive.Viewport className="p-1.5">
                        {selectableOptions.map((option) => (
                            <SelectPrimitive.Item
                                key={option.key ?? String(option.props.value)}
                                value={String(option.props.value)}
                                disabled={option.props.disabled}
                                textValue={typeof option.props.children === "string" ? option.props.children : undefined}
                                className={itemClass}
                            >
                                <SelectPrimitive.ItemText>{option.props.children}</SelectPrimitive.ItemText>
                                <SelectPrimitive.ItemIndicator className="absolute end-2 inline-flex items-center text-terracotta-strong"><Check size={15} aria-hidden="true" /></SelectPrimitive.ItemIndicator>
                            </SelectPrimitive.Item>
                        ))}
                        {emptyOption && (
                            <SelectPrimitive.Item value={emptySelectValue} className={itemClass}>
                                <SelectPrimitive.ItemText>{emptyOption.props.children}</SelectPrimitive.ItemText>
                            </SelectPrimitive.Item>
                        )}
                    </SelectPrimitive.Viewport>
                </SelectPrimitive.Content>
            </SelectPrimitive.Portal>
        </SelectPrimitive.Root>
    );
}
