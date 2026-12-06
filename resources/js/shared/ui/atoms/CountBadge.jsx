import { useLanguage } from "../../i18n";
import { cn } from "../../../lib/utils";

/** ATOM — CountBadge: a capped numeric counter (unread messages, notifications). Renders nothing for 0. */
export function CountBadge({ count, max = 99, className, ...props }) {
    const { locale } = useLanguage();
    if (!count || count <= 0) return null;
    const numberLocale = locale === "fa" ? "fa-IR" : "en-US";
    const label = count > max ? max.toLocaleString(numberLocale) + "+" : Number(count).toLocaleString(numberLocale);
    return (
        <span className={cn("inline-flex h-5 min-w-5 items-center justify-center bg-terracotta px-1 text-xs font-extrabold leading-none tabular-nums text-inverse", className)} {...props}>
            {label}
        </span>
    );
}
