import { cn } from '../../../lib/utils';
import { Eyebrow, Heading, Text } from '../atoms/Typography';

/**
 * MOLECULE — SectionHeader. Proximity: eyebrow, title and description form one
 * group; actions sit apart on the opposite edge. Continuity: a single rule under
 * the group aligns every section on the page.
 */
export function SectionHeader({ id, eyebrow, title, description, actions, level = 2, className }) {
    return (
        <header className={cn('flex min-w-0 items-end justify-between gap-4 border-b border-divider-group pb-4 max-sm:flex-col max-sm:items-stretch', className)}>
            <div className="grid min-w-0 gap-1.5">
                {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
                <Heading as={level === 3 ? 'h3' : 'h2'} id={id} size="lg">{title}</Heading>
                {description && <Text size="sm" color="muted" className="max-w-2xl">{description}</Text>}
            </div>
            {actions && <div className="flex shrink-0 flex-wrap items-center gap-2 max-sm:w-full">{actions}</div>}
        </header>
    );
}
