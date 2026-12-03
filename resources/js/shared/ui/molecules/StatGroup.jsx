import { cn } from "../../../lib/utils";

/** One labelled fact: label above value (proximity), same recipe wherever facts are listed. */
export function Fact({ label, children, className }) {
    return (
        <div className={className}>
            <dt className="rd-type-caption text-muted">{label}</dt>
            <dd className="rd-type-small mt-1 font-semibold text-ink">{children}</dd>
        </div>
    );
}

/** MOLECULE — StatGroup: a row of headline numbers, e.g. "this page / total". */
export function StatGroup({ items, className }) {
    return (
        <dl className={cn("grid grid-cols-2 gap-4 border-y border-border py-4 sm:max-w-xl sm:gap-8", className)}>
            {items.map(({ label, value }) => (
                <div key={label}>
                    <dt className="rd-type-caption text-muted">{label}</dt>
                    <dd className="mt-1 text-2xl font-extrabold tabular-nums text-ink">{value ?? "—"}</dd>
                </div>
            ))}
        </dl>
    );
}
