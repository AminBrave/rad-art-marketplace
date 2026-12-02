import { Toaster as Sonner } from 'sonner';

/** ORGANISM — the single toast outlet. Mount once, next to the router. Styled only with design tokens. */
export function Toaster() {
    return (
        <Sonner
            dir="auto"
            position="bottom-center"
            visibleToasts={3}
            toastOptions={{
                unstyled: true,
                classNames: {
                    toast: 'flex w-[min(24rem,calc(100vw-2rem))] items-start gap-3 border border-border border-s-4 border-s-terracotta bg-paper p-4 text-ink shadow-soft',
                    title: 'rd-type-label text-ink',
                    description: 'rd-type-small mt-1 text-muted',
                    success: 'border-s-success',
                    error: 'border-s-danger',
                    closeButton: 'text-muted hover:text-ink',
                },
            }}
        />
    );
}
