import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { cn } from "../../../lib/utils";

/** Mount once near the app root (app.jsx); every <Tooltip> below shares it instead of creating its own provider. */
export function TooltipProvider({ delayDuration = 500, children }) {
    return <TooltipPrimitive.Provider delayDuration={delayDuration}>{children}</TooltipPrimitive.Provider>;
}

/** ATOM — Tooltip on Radix. Renders the child untouched when there is no content. */
export function Tooltip({ children, content, side = "top", sideOffset = 6, className }) {
    if (content == null || content === "") return children;

    return (
        <TooltipPrimitive.Root>
            <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
            <TooltipPrimitive.Portal>
                <TooltipPrimitive.Content side={side} sideOffset={sideOffset} className={cn("z-100 max-w-64 bg-ink px-3 py-2 text-xs font-medium leading-6 text-inverse shadow-raised", className)}>
                    {content}
                    <TooltipPrimitive.Arrow className="fill-ink" />
                </TooltipPrimitive.Content>
            </TooltipPrimitive.Portal>
        </TooltipPrimitive.Root>
    );
}
