import { cloneElement, isValidElement, useId } from 'react';
import { cn } from '../../../lib/utils';
import { Button } from '../atoms/Button';
import { TextInput } from '../atoms/Inputs';

/** MOLECULE — label + control + hint + error, wired for assistive tech. */
export function FormField({ id, label, hint, error, required = false, children, className }) {
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    const describedBy = [hint && `${fieldId}-hint`, error && `${fieldId}-error`].filter(Boolean).join(' ') || undefined;
    const control = isValidElement(children)
        ? cloneElement(children, {
            id: fieldId,
            'aria-invalid': error ? true : children.props['aria-invalid'],
            'aria-describedby': describedBy ?? children.props['aria-describedby'],
            'aria-labelledby': children.props['aria-labelledby'] ?? `${fieldId}-label`,
        })
        : children;

    return (
        <div className={cn('grid gap-2', className)}>
            <label id={`${fieldId}-label`} htmlFor={fieldId} className="rd-type-label text-ink">
                {label}
                {required && <span aria-hidden="true" className="ms-1 text-danger">*</span>}
            </label>
            {control}
            {hint && <p id={`${fieldId}-hint`} className="rd-type-caption text-muted">{hint}</p>}
            {error && <p id={`${fieldId}-error`} role="alert" className="rd-type-caption text-danger">{error}</p>}
        </div>
    );
}

export function SearchField({ value, onChange, onSearch, placeholder = 'جست‌وجو…', label = 'جست‌وجو', buttonLabel = 'جست‌وجو', disabled = false, className }) {
    const searchId = useId();
    return (
        <form onSubmit={(event) => { event.preventDefault(); onSearch?.(value); }} role="search" className={cn('flex min-w-0 flex-col gap-2 sm:flex-row', className)}>
            <label className="sr-only" htmlFor={searchId}>{label}</label>
            <TextInput id={searchId} type="search" value={value} onChange={onChange} placeholder={placeholder} disabled={disabled} className="min-w-0 flex-1" />
            <Button type="submit" disabled={disabled}>{buttonLabel}</Button>
        </form>
    );
}
