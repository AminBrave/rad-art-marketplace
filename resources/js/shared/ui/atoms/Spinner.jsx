import { useLanguage } from "../../i18n";
import { cn } from "../../../lib/utils";

/** ATOM — Spinner: an indeterminate loading indicator with an accessible label. */
export function Spinner({ label = "در حال بارگذاری", className }) {
    const { t } = useLanguage();
    return <span role="status" aria-label={t(label)} className={cn("inline-block size-5 animate-spin border-2 border-current border-e-transparent text-terracotta motion-reduce:animate-none", className)} />;
}
