import { cn } from "../../../lib/utils";
import { Button } from "../atoms/Button";

/** MOLECULE — FilterTabs: mutually exclusive filter buttons (aria-pressed) for URL-driven lists. */
export function FilterTabs({ items, value, onChange, label, className }) {
    return (
        <nav aria-label={label} className={cn("flex flex-wrap gap-x-5 gap-y-2 border-b border-border", className)}>
            {items.map((item) => (
                <Button
                    key={item.value}
                    variant="ghost"
                    aria-pressed={value === item.value}
                    onClick={() => onChange(item.value)}
                    className={cn("min-h-11 border-0 border-b-2 px-1 hover:bg-transparent", value === item.value ? "border-terracotta text-terracotta-strong" : "border-transparent text-muted hover:border-border-strong hover:text-ink")}
                >
                    {item.label}
                </Button>
            ))}
        </nav>
    );
}
