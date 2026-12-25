import { cloneElement, isValidElement, useId } from 'react';
import { cn } from '../../lib/utils';
import { Button, TextInput } from './controls';
import { useLanguage } from '../i18n';

export function FormField({ id, label, hint, error, required = false, children, className = '' }) {
    const { t } = useLanguage();
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    const hasError = Boolean(error);
    const isRequired = required || (isValidElement(children) && Boolean(children.props.required));
    const describedBy = [
        hint ? `${fieldId}-hint` : null,
        hasError ? `${fieldId}-error` : null,
    ].filter(Boolean).join(' ') || undefined;
    const control = isValidElement(children)
        ? cloneElement(children, {
            id: fieldId,
            required: isRequired ? true : children.props.required,
            'aria-invalid': hasError ? true : children.props['aria-invalid'],
            'aria-describedby': describedBy ?? children.props['aria-describedby'],
            'aria-labelledby': children.props['aria-labelledby'] ?? `${fieldId}-label`,
        })
        : children;

    return (
        <div
            className={cn('grid gap-2', className)}
            data-field-required={isRequired ? 'true' : undefined}
            data-field-invalid={hasError ? 'true' : undefined}
        >
            <label id={`${fieldId}-label`} htmlFor={fieldId} className="text-sm font-semibold text-ink">
                {t(label)}
                {isRequired && <span aria-hidden="true" className="ms-1 text-danger">*</span>}
            </label>
            {control}
            {hint && <p id={`${fieldId}-hint`} className="text-xs leading-relaxed text-muted">{t(hint)}</p>}
            {error && <p id={`${fieldId}-error`} role="alert" className="text-xs leading-relaxed text-danger">{t(error)}</p>}
        </div>
    );
}

export function SearchField({
    value,
    onChange,
    onSearch,
    placeholder = 'common.searchPlaceholder',
    label = 'common.search',
    buttonLabel = 'common.search',
    disabled = false,
    className = '',
}) {
    const { t } = useLanguage();
    const searchId = useId();
    const submit = (event) => {
        event.preventDefault();
        onSearch?.(value);
    };

    return (
        <form onSubmit={submit} role="search" className={cn('flex min-w-0 flex-col gap-2 sm:flex-row [&>input]:min-w-0 [&>input]:flex-1', className)}>
            <label className="sr-only" htmlFor={searchId}>{t(label)}</label>
            <TextInput
                id={searchId}
                type="search"
                value={value}
                onChange={onChange}
                placeholder={t(placeholder)}
                disabled={disabled}
            />
            <Button type="submit" size="md" disabled={disabled} >{t(buttonLabel)}</Button>
        </form>
    );
}
