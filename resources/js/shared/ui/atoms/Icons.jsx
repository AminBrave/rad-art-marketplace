import { ArrowLeft } from 'lucide-react';
import { cn } from '../../../lib/utils';

/**
 * ATOM — ForwardIcon: an arrow that points in the reading direction.
 * Persian (RTL) points left; English (LTR) is flipped by the `ltr:` variant, and
 * the hover nudge follows the same direction. Place inside a `group` parent.
 */
export function ForwardIcon({ size = 16, className, ...props }) {
    return <ArrowLeft size={size} aria-hidden="true" className={cn('shrink-0 transition-transform motion-reduce:transition-none ltr:rotate-180 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1', className)} {...props} />;
}
