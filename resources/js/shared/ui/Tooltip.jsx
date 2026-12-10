import {
    Tooltip as AriaTooltip,
    TooltipTrigger as AriaTooltipTrigger,
} from 'react-aria-components';
import { cn } from '../../lib/utils';

export function Tooltip({ children, content, side = 'top', sideOffset = 6, delayDuration = 500, className = '' }) {
    if (content == null || content === '') return children;

    return (
        <AriaTooltipTrigger delay={delayDuration}>
            {children}
            <AriaTooltip
                placement={side}
                offset={sideOffset}
                className={cn(
                    'pointer-events-none z-[100] max-w-64 whitespace-normal bg-ink px-3 py-2 text-xs font-medium leading-6 text-inverse shadow-raised outline-none',
                    className,
                )}
            >
                {content}
            </AriaTooltip>
        </AriaTooltipTrigger>
    );
}
