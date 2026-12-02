import { Link } from 'react-router-dom';
import { cn } from '../../../lib/utils';
import { Heading, Text, Eyebrow } from '../atoms/Typography';

/**
 * Gallery vocabulary — the creative language of the product.
 * Everything that shows art is a Frame (the mat) plus a CaptionPlate (the wall
 * label). Figure-ground: the work is the figure, the mat is the ground.
 */

const ratios = { artwork: 'aspect-artwork', portrait: 'aspect-portrait', square: 'aspect-square' };

/** MOLECULE — Frame: a mat that holds media at a fixed, layout-stable ratio. */
export function Frame({ ratio = 'artwork', className, children }) {
    return (
        <div className={cn('flex items-center justify-center border border-divider-group bg-paper p-3 sm:p-4', ratios[ratio] ?? ratios.artwork, className)}>
            {children}
        </div>
    );
}

/** MOLECULE — CaptionPlate: the museum wall label under a work. */
export function CaptionPlate({ eyebrow, title, subtitle, meta, trailing, className }) {
    return (
        <div className={cn('flex min-w-0 items-end justify-between gap-3', className)}>
            <div className="grid min-w-0 gap-1">
                {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
                <Heading as="p" size="md" className="line-clamp-2">{title}</Heading>
                {subtitle && <Text size="sm" color="muted" className="truncate">{subtitle}</Text>}
                {meta && <Text size="sm" className="font-semibold">{meta}</Text>}
            </div>
            {trailing}
        </div>
    );
}

/** MOLECULE — LinkTile: a whole-surface navigation target (category, collection, voice). */
export function LinkTile({ to, title, eyebrow, description, footer, className }) {
    return (
        <Link to={to} className={cn('group flex min-h-32 min-w-0 flex-col justify-between gap-6 border border-border bg-paper p-5 text-start no-underline transition-colors hover:border-terracotta', className)}>
            <div className="grid gap-1.5">
                {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
                <Heading as="h3" size="md" className="transition-colors group-hover:text-terracotta-strong">{title}</Heading>
                {description && <Text size="sm" color="muted" className="line-clamp-3">{description}</Text>}
            </div>
            {footer && <Text as="span" size="xs" color="accent" className="inline-flex items-center gap-2 font-bold">{footer}</Text>}
        </Link>
    );
}
