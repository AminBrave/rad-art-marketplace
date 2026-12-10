import { cloneElement, isValidElement, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../lib/utils';

export function Tooltip({ children, content, side = 'top', sideOffset = 6, delayDuration = 500, className = '' }) {
    const id = useId().replace(/:/g, '');
    const [visible, setVisible] = useState(false);
    const [position, setPosition] = useState(null);
    const timer = useRef(null);
    const triggerRef = useRef(null);
    const tooltipRef = useRef(null);

    const show = () => {
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setVisible(true), delayDuration);
    };
    const hide = () => {
        window.clearTimeout(timer.current);
        setVisible(false);
        setPosition(null);
    };

    useEffect(() => () => window.clearTimeout(timer.current), []);

    useLayoutEffect(() => {
        if (!visible) return undefined;
        const updatePosition = () => {
            const trigger = triggerRef.current;
            const tooltip = tooltipRef.current;
            if (!trigger || !tooltip) return;
            const anchor = trigger.getBoundingClientRect();
            const bounds = tooltip.getBoundingClientRect();
            const gap = Number(sideOffset) || 0;
            const padding = 8;
            let top = side === 'top'
                ? anchor.top - bounds.height - gap
                : side === 'bottom'
                    ? anchor.bottom + gap
                    : anchor.top + (anchor.height - bounds.height) / 2;
            let left = side === 'left'
                ? anchor.left - bounds.width - gap
                : side === 'right'
                    ? anchor.right + gap
                    : anchor.left + (anchor.width - bounds.width) / 2;
            if (side === 'top' && top < padding) top = anchor.bottom + gap;
            if (side === 'bottom' && top + bounds.height > window.innerHeight - padding) {
                top = anchor.top - bounds.height - gap;
            }
            top = Math.max(padding, Math.min(top, window.innerHeight - bounds.height - padding));
            left = Math.max(padding, Math.min(left, window.innerWidth - bounds.width - padding));
            setPosition({ top, left });
        };
        updatePosition();
        window.addEventListener('resize', updatePosition);
        window.addEventListener('scroll', updatePosition, true);
        return () => {
            window.removeEventListener('resize', updatePosition);
            window.removeEventListener('scroll', updatePosition, true);
        };
    }, [visible, side, sideOffset]);

    if (content == null || content === '') return children;
    const trigger = isValidElement(children)
        ? cloneElement(children, {
            'aria-describedby': [children.props['aria-describedby'], visible ? id : undefined].filter(Boolean).join(' ') || undefined,
        })
        : children;
    const tooltip = visible ? (
        <span
            ref={tooltipRef}
            id={id}
            role="tooltip"
            data-side={side}
            className={cn('pointer-events-none fixed z-[100] max-w-64 whitespace-normal bg-ink px-3 py-2 text-xs font-medium leading-6 text-inverse shadow-raised', className)}
            style={{
                top: position?.top ?? 0,
                left: position?.left ?? 0,
                visibility: position ? 'visible' : 'hidden',
            }}
        >
            {content}
        </span>
    ) : null;

    return (
        <>
            <span
                ref={triggerRef}
                className="inline-flex"
                onMouseEnter={show}
                onMouseLeave={hide}
                onFocusCapture={show}
                onBlurCapture={hide}
            >
                {trigger}
            </span>
            {tooltip && (typeof document === 'undefined' ? tooltip : createPortal(tooltip, document.body))}
        </>
    );
}
