/**
 * A deliberately native backdrop element for Base UI dialog portals.
 *
 * Keeping the scrim as a plain DOM node avoids depending on the primitive's
 * backdrop lifecycle styles while retaining Base UI's portal, focus management,
 * dismissal behavior and modal semantics.
 */
export function ModalBackdrop({ className = '', style, ...props }) {
    return (
        <div
            aria-hidden="true"
            className={className}
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 1000,
                backgroundColor: 'var(--rd-overlay)',
                WebkitBackdropFilter: 'blur(var(--rd-overlay-backdrop-blur))',
                backdropFilter: 'blur(var(--rd-overlay-backdrop-blur))',
                pointerEvents: 'auto',
                ...style,
            }}
            {...props}
        />
    );
}
