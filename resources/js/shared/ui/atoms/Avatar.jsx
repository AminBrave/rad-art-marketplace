import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cva } from "class-variance-authority";
import { cn } from "../../../lib/utils";

/** ATOM — Avatar on Radix (image-load fallback handled by the primitive; was hand-rolled). */
const avatarVariants = cva("inline-flex shrink-0 select-none items-center justify-center overflow-hidden border border-border bg-surface-muted font-bold text-muted", {
    variants: { size: { sm: "size-8 text-xs", md: "size-10 text-sm", lg: "size-14 text-base", xl: "size-20 text-xl" } },
    defaultVariants: { size: "md" },
});

export function Avatar({ src, alt = "", fallback, size, className, ...props }) {
    return (
        <AvatarPrimitive.Root role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} className={cn(avatarVariants({ size }), className)} {...props}>
            {src && <AvatarPrimitive.Image src={src} alt="" className="size-full object-cover" />}
            <AvatarPrimitive.Fallback aria-hidden="true">{fallback ?? (alt ? Array.from(alt.trim())[0] : "?")}</AvatarPrimitive.Fallback>
        </AvatarPrimitive.Root>
    );
}
