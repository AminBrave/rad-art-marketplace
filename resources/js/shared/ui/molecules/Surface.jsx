import { Link } from 'react-router-dom';
import { cn } from '../../../lib/utils';
import { Text } from '../atoms/Typography';

const variants = {
    default: 'border border-divider-group bg-surface',
    muted: 'border border-divider-group bg-surface-muted',
    raised: 'border border-divider-group bg-surface shadow-soft',
    interactive: 'border border-divider-group bg-surface transition-colors hover:border-terracotta focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus',
};

/** MOLECULE — Surface: the one "common region" container. */
export function Surface({ as: Element = 'section', variant = 'default', className, children, ...props }) {
    return <Element className={cn(variants[variant] ?? variants.default, className)} {...props}>{children}</Element>;
}

/** MOLECULE — DashboardMetricCard: label, value, detail as one figure. */
export function DashboardMetricCard({ as, label, value, detail, to, eyebrow, className }) {
    const Element = as ?? (to ? Link : 'article');
    const destination = to && Element !== 'article' ? (Element === 'a' ? { href: to } : { to }) : {};
    return (
        <Element {...destination} className={cn('flex min-h-36 min-w-0 flex-col justify-between border border-divider-group bg-paper p-5 text-ink no-underline', to && 'transition-colors hover:border-terracotta', className)}>
            <span className="flex items-center justify-between gap-3">
                <Text as="span" size="sm" color="muted" className="font-semibold">{label}</Text>
                {eyebrow && <Text as="span" size="xs" color="accent" className="font-bold">{eyebrow}</Text>}
            </span>
            <span className="mt-5 text-3xl font-extrabold tabular-nums text-ink">{value ?? '—'}</span>
            {detail && <Text as="span" size="xs" color="muted" className="mt-2">{detail}</Text>}
        </Element>
    );
}
