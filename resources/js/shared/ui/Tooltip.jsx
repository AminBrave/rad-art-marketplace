import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip';
import { cn } from '../../lib/utils';

export function Tooltip({
    children,
    content,
    side = 'top',
    sideOffset = 6,
    delayDuration = 500,
    className = '',
}) {
    if (content == null || content === '') return children;

    return (
        <TooltipPrimitive.Provider delay={delayDuration}>
            <TooltipPrimitive.Root>
                <TooltipPrimitive.Trigger render={children} />
                <TooltipPrimitive.Portal>
                    <TooltipPrimitive.Positioner side={side} sideOffset={sideOffset}>
                        <TooltipPrimitive.Popup className={cn('z-[100] max-w-64 bg-ink px-3 py-2 text-xs font-medium leading-6 text-inverse shadow-raised', className)}>
                            {content}
                            <TooltipPrimitive.Arrow className="fill-ink" />
                        </TooltipPrimitive.Popup>
                    </TooltipPrimitive.Positioner>
                </TooltipPrimitive.Portal>
            </TooltipPrimitive.Root>
        </TooltipPrimitive.Provider>
    );
}
