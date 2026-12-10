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
                backgroundColor: 'rgb(0 0 0 / 40%)',
                WebkitBackdropFilter: 'blur(2px)',
                backdropFilter: 'blur(2px)',
                pointerEvents: 'auto',
                ...style,
            }}
            {...props}
        />
    );
}
