import { useEffect, useRef } from 'react';
import { toast } from 'sonner';
import { useLanguage } from '../../i18n';

export { toast };

/**
 * Toast on sonner (was a hand-rolled Radix Provider per toast).
 * New code should call `toast.success(...)` / `toast.error(...)` directly.
 * This declarative wrapper keeps the old `<Toast open title … />` API working.
 * @deprecated
 */
export function Toast({ open = true, title, description, variant = 'info', onDismiss, duration = Infinity }) {
    const { t } = useLanguage();
    const dismissRef = useRef(onDismiss);
    useEffect(() => { dismissRef.current = onDismiss; });

    useEffect(() => {
        if (!open || !title) return undefined;
        let cleaningUp = false;
        const show = variant === 'error' ? toast.error : variant === 'success' ? toast.success : toast.info;
        const id = show(t(title), {
            description: description ? t(description) : undefined,
            duration,
            onDismiss: () => { if (!cleaningUp) dismissRef.current?.(); },
            onAutoClose: () => dismissRef.current?.(),
        });
        return () => { cleaningUp = true; toast.dismiss(id); };
    }, [open, title, description, variant, duration, t]);

    return null;
}
