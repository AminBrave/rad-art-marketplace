import { cn } from '../../../lib/utils';
import { Eyebrow, Heading, Text } from '../atoms/Typography';
import { Band } from './Band';

/**
 * ORGANISM — PageHero. One header pattern for every page; `PageHeader` and
 * `WorkspaceHero` are kept as API-compatible aliases while callers migrate.
 */
export function PageHero({ eyebrow, title, description, actions, children, descriptionClassName, level = 1, titleSize = 'xl', size = 'page', bleed, className }) {
    return (
        <Band tone="hero" space={size === 'workspace' ? 'md' : 'sm'} className={cn(bleed === false ? '' : 'rd-bleed', className)}>
            <header className="flex min-w-0 items-end justify-between gap-6 max-md:flex-col max-md:items-stretch">
                <div className="grid min-w-0 max-w-3xl gap-2">
                    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
                    <Heading as={level === 2 ? 'h2' : 'h1'} size={titleSize}>{title}</Heading>
                    {description && <Text color="muted" size="sm" className={cn('max-w-2xl', descriptionClassName)}>{description}</Text>}
                </div>
                {actions && <div className="flex min-w-0 flex-wrap items-center gap-2 max-md:w-full">{actions}</div>}
            </header>
            {children && <div className="mt-8 max-w-2xl">{children}</div>}
        </Band>
    );
}

export const PageHeader = PageHero;
export function WorkspaceHero(props) {
    return <PageHero size="workspace" bleed={false} {...props} />;
}
