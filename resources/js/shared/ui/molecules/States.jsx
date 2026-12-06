import { useLanguage } from "../../i18n";
import { cn } from "../../../lib/utils";
import { Button } from "../atoms/Button";
import { Heading, Text } from "../atoms/Typography";

/** MOLECULES — the four standard page states. Titles and descriptions are translated here, so pass Persian keys. */

export function EmptyState({ title, description, action, className }) {
    const { t } = useLanguage();
    return (
        <section className={cn("grid justify-items-center gap-3 border border-dashed border-border bg-surface px-5 py-10 text-center", className)}>
            <span aria-hidden="true" className="h-2 w-10 bg-sand" />
            <Heading as="h2" size="sm" className="rd-type-body font-bold">{t(title)}</Heading>
            {description && <Text size="sm" color="muted" className="max-w-lg">{t(description)}</Text>}
            {action}
        </section>
    );
}

export function ErrorState({ title = "مشکلی پیش آمد", description, onRetry, retryLabel = "تلاش دوباره", className }) {
    const { t } = useLanguage();
    return (
        <section role="alert" className={cn("grid justify-items-start gap-3 border border-danger/30 bg-surface p-5", className)}>
            <Heading as="h2" size="sm" className="rd-type-body font-bold text-danger">{t(title)}</Heading>
            {description && <Text size="sm" color="muted">{t(description)}</Text>}
            {onRetry && <Button variant="outline" size="sm" onClick={onRetry}>{t(retryLabel)}</Button>}
        </section>
    );
}

export function SuccessState({ title, description, className }) {
    const { t } = useLanguage();
    return (
        <div role="status" className={cn("border border-border border-s-2 border-s-success bg-surface px-4 py-3", className)}>
            <Text className="font-semibold text-olive">{t(title)}</Text>
            {description && <Text size="sm" color="muted" className="mt-1">{t(description)}</Text>}
        </div>
    );
}

export function PermissionState({ title = "دسترسی مجاز نیست", description, className }) {
    const { t } = useLanguage();
    return (
        <section role="status" className={cn("border border-border bg-surface-muted p-5", className)}>
            <Heading as="h2" size="sm" className="rd-type-body font-bold">{t(title)}</Heading>
            {description && <Text size="sm" color="muted" className="mt-2">{t(description)}</Text>}
        </section>
    );
}
