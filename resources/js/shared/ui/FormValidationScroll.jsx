import { useEffect } from 'react';

const INVALID_FIELD_SELECTOR = [
    '[data-field-invalid="true"]',
    '[data-field-required="true"]',
    'input:invalid',
    'select:invalid',
    'textarea:invalid',
    '[aria-invalid="true"]',
].join(', ');

const FOCUSABLE_FIELD_SELECTOR = [
    'input:not([type="hidden"])',
    'select',
    'textarea',
    'button',
    '[role="combobox"]',
    '[tabindex]:not([tabindex="-1"])',
].join(', ');

function isVisible(element) {
    return Boolean(element?.getClientRects().length) && !element.closest('[hidden], [aria-hidden="true"]');
}

function findFirstInvalidField(form) {
    const candidates = form.querySelectorAll(INVALID_FIELD_SELECTOR);

    for (const candidate of candidates) {
        const isRequiredWrapper = candidate.hasAttribute('data-field-required');
        const isErrorWrapper = candidate.getAttribute('data-field-invalid') === 'true';
        const invalidDescendant = isRequiredWrapper
            ? candidate.querySelector(':invalid, [aria-invalid="true"]')
            : null;

        if (isRequiredWrapper && !isErrorWrapper && !invalidDescendant) continue;
        if (!isVisible(candidate)) continue;

        const focusTarget = candidate.matches(FOCUSABLE_FIELD_SELECTOR)
            ? candidate
            : candidate.querySelector(FOCUSABLE_FIELD_SELECTOR)
                ?? candidate.querySelector('input, select, textarea');

        return { scrollTarget: candidate, focusTarget };
    }

    return null;
}

export default function FormValidationScroll() {
    useEffect(() => {
        const pendingForms = new Set();
        let frameId = null;

        const scheduleScroll = (form) => {
            if (!(form instanceof HTMLFormElement) || !form.isConnected) return;
            pendingForms.add(form);
            if (frameId !== null) return;

            frameId = window.requestAnimationFrame(() => {
                frameId = null;
                for (const pendingForm of pendingForms) {
                    const invalidField = findFirstInvalidField(pendingForm);
                    if (!invalidField) continue;

                    invalidField.scrollTarget.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                        inline: 'nearest',
                    });
                    invalidField.focusTarget?.focus({ preventScroll: true });
                }
                pendingForms.clear();
            });
        };

        const onSubmit = (event) => {
            if (!(event.target instanceof HTMLFormElement)) return;
            event.target.dataset.validationSubmitted = 'true';
            scheduleScroll(event.target);
        };

        const onInvalid = (event) => {
            scheduleScroll(event.target.form ?? event.target.closest?.('form'));
        };

        const clearSubmittedState = (event) => {
            const form = event.target.form ?? event.target.closest?.('form');
            if (form) delete form.dataset.validationSubmitted;
        };

        const observer = new MutationObserver((mutations) => {
            for (const mutation of mutations) {
                if (mutation.target.getAttribute(mutation.attributeName) !== 'true') continue;
                if (mutation.oldValue === 'true') continue;

                const form = mutation.target.closest('form');
                if (form?.dataset.validationSubmitted === 'true') scheduleScroll(form);
            }
        });

        document.addEventListener('submit', onSubmit, true);
        document.addEventListener('invalid', onInvalid, true);
        document.addEventListener('input', clearSubmittedState, true);
        document.addEventListener('change', clearSubmittedState, true);
        observer.observe(document.body, {
            subtree: true,
            attributes: true,
            attributeOldValue: true,
            attributeFilter: ['aria-invalid', 'data-field-invalid'],
        });

        return () => {
            document.removeEventListener('submit', onSubmit, true);
            document.removeEventListener('invalid', onInvalid, true);
            document.removeEventListener('input', clearSubmittedState, true);
            document.removeEventListener('change', clearSubmittedState, true);
            observer.disconnect();
            if (frameId !== null) window.cancelAnimationFrame(frameId);
        };
    }, []);

    return null;
}
