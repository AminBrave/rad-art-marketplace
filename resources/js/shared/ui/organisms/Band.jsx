import { forwardRef } from 'react';
import { cn } from '../../../lib/utils';
import { Container } from './Container';

/**
 * ORGANISM — Band: one horizontal section of a page. It owns vertical rhythm,
 * content width and surface tone, so pages never hand-roll
 * `<section className="py-16 … border-y …"><Container>`.
 * tone: canvas | paper | muted | hero
 */
const tones = { canvas: '', paper: 'rd-tone-paper border-y border-border', muted: 'rd-tone-muted border-y border-border', hero: 'rd-tone-hero border-b border-border' };
const spacing = { sm: 'py-10 sm:py-14', md: 'py-14 sm:py-20', lg: 'py-16 sm:py-24' };

export const Band = forwardRef(function Band({ tone = 'canvas', space = 'md', width = 'wide', className, containerClassName, children, ...props }, ref) {
    const resolvedTone = Object.hasOwn(tones, tone) ? tone : 'canvas';

    return (
        <section ref={ref} className={cn('rd-band min-w-0', `rd-band--${resolvedTone}`, tones[resolvedTone], className)} {...props}>
            <Container width={width} className={cn(spacing[space] ?? spacing.md, containerClassName)}>{children}</Container>
        </section>
    );
});
