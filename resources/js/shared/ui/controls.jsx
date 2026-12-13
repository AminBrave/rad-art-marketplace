import { Children, cloneElement, forwardRef, isValidElement } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import {
    Button as AriaButton,
    Button as AriaSelectButton,
    ListBox as AriaListBox,
    ListBoxItem as AriaListBoxItem,
    Popover as AriaSelectPopover,
    Select as AriaSelect,
    SelectValue as AriaSelectValue,
} from 'react-aria-components';
import { Tooltip } from './Tooltip';
import { cn } from '../../lib/utils';
import { useLanguage } from '../i18n';

const buttonVariants = {
    primary: 'bg-terracotta text-inverse enabled:hover:bg-terracotta-strong',
    secondary: 'border-border bg-surface-muted text-ink enabled:hover:border-border-strong enabled:hover:bg-border',
    outline: 'border-border-strong bg-paper text-ink enabled:hover:border-terracotta enabled:hover:text-terracotta-strong',
    ghost: 'bg-transparent text-ink hover:bg-surface-muted',
    danger: 'bg-danger text-inverse enabled:hover:bg-danger',
};

const buttonSizes = {
    sm: 'min-h-9 px-3 py-1 text-xs',
    md: 'min-h-11 px-4 py-2 text-sm',
    lg: 'min-h-12 px-6 py-3 text-base',
};

export const Button = forwardRef(function Button({
    children,
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    type = 'button',
    className = '',
    ...props
}, ref) {
    return (
        <AriaButton
            ref={ref}
            type={type}
            isDisabled={disabled || loading}
            aria-busy={loading || undefined}
            className={cn('inline-flex min-h-11 items-center justify-center gap-2 border border-transparent px-4 py-2 text-sm font-bold leading-[1.4] tracking-[-.01em] text-ink no-underline transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus', buttonVariants[variant] ?? buttonVariants.primary, buttonSizes[size] ?? buttonSizes.md, className, 'rounded-none whitespace-nowrap')}
            {...props}
        >
            {loading && <span aria-hidden="true" className="h-4 w-4 animate-spin border-2 border-current border-e-transparent" />}
            {children}
        </AriaButton>
    );
});

export const IconButton = forwardRef(function IconButton({ children, label, title, size = 'md', className = '', disabled = false, ...props }, ref) {
    const tooltipLabel = label ?? title;
    const dimensions = { sm: 'h-9 w-9', md: 'h-11 w-11', lg: 'h-12 w-12' };
    return (
        <Tooltip content={tooltipLabel}>
            <AriaButton
                ref={ref}
                type="button"
                isDisabled={disabled}
                aria-label={tooltipLabel}
                className={cn('inline-flex items-center justify-center border border-border-strong bg-paper p-0 text-ink transition-colors enabled:hover:border-terracotta enabled:hover:text-terracotta-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus shrink-0', dimensions[size] ?? dimensions.md, className, 'rounded-none shrink-0')}
                {...props}
            >
                {children}
            </AriaButton>
        </Tooltip>
    );
});

const badgeVariants = {
    neutral: 'bg-surface-muted text-muted',
    success: 'bg-success-surface text-success',
    warning: 'bg-warning-surface text-warning',
    danger: 'bg-danger-surface text-danger',
    info: 'bg-info-surface text-info',
    accent: 'bg-accent-surface text-terracotta-strong',
};

export function Badge({ children, variant = 'neutral', className = '' }) {
    return (
        <span className={cn('inline-flex items-center gap-1 px-3 py-1 text-xs font-bold leading-[1.5]', badgeVariants[variant] ?? badgeVariants.neutral, className)}>
            {children}
        </span>
    );
}

const controlClass = 'w-full min-h-11 border border-border-strong bg-paper px-3.5 py-2 text-start font-sans text-sm text-ink transition-colors placeholder:text-start placeholder:text-subtle focus-visible:border-focus focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-65 aria-[invalid=true]:border-danger';

export const TextInput = forwardRef(function TextInput({ className = '', dir, type = 'text', ...props }, ref) {
    const { locale } = useLanguage();
    const isLtrValue = ['email', 'password', 'tel', 'url'].includes(type);
    return <input ref={ref} type={type} dir={dir ?? (isLtrValue || locale !== 'fa' ? 'ltr' : 'rtl')} className={cn(controlClass, className)} {...props} />;
});

export const TextareaField = forwardRef(function TextareaField({ className = '', rows = 4, dir, ...props }, ref) {
    const { locale } = useLanguage();
    return <textarea ref={ref} rows={rows} dir={dir ?? (locale === 'fa' ? 'rtl' : 'ltr')} className={cn(controlClass, 'min-h-28 resize-y leading-copy', className)} {...props} />;
});

export const FileInput = forwardRef(function FileInput({ className = '', ...props }, ref) {
    return <input ref={ref} type="file" className={cn(controlClass.replace(/^w-full\\s+/, ''), 'block min-w-0 max-w-full overflow-hidden text-ellipsis whitespace-nowrap cursor-pointer file:ms-3 file:max-w-[calc(100%-0.75rem)] file:border-0 file:bg-surface-muted file:px-3 file:py-2 file:font-semibold', className)} {...props} />;
});

function translateSelectLabel(content, translate) {
    return Children.map(content, (child) => {
        if (typeof child === 'string') return translate(child);
        if (typeof child === 'number') return String(child);
        if (isValidElement(child) && child.props.children !== undefined) {
            return cloneElement(child, undefined, translateSelectLabel(child.props.children, translate));
        }
        return child;
    });
}

function getOptionText(content) {
    return Children.toArray(content).map((child) => {
        if (typeof child === 'string' || typeof child === 'number') return String(child);
        if (isValidElement(child)) return getOptionText(child.props.children);
        return '';
    }).join(' ').replace(/\s+/g, ' ').trim();
}

function translateSelectChildren(children, translate) {
    return Children.map(children, (child) => {
        if (!isValidElement(child)) return child;
        if (child.type === 'option') {
            return cloneElement(child, undefined, translateSelectLabel(child.props.children, translate));
        }
        if (child.props.children !== undefined) {
            return cloneElement(child, undefined, translateSelectChildren(child.props.children, translate));
        }
        return child;
    });
}

function hasEmptySelectOption(children) {
    return Children.toArray(children).some((child) => {
        if (!isValidElement(child)) return false;
        if (child.type === 'option') {
            return String(child.props.value ?? getOptionText(child.props.children)) === '';
        }
        return child.props.children !== undefined ? hasEmptySelectOption(child.props.children) : false;
    });
}

export const SelectField = forwardRef(function SelectField({
    className = '', children, value, defaultValue, onChange, name,
    required = false, disabled = false, placeholder, id, translateOptions = true,
    'aria-labelledby': ariaLabelledBy, 'aria-describedby': ariaDescribedBy,
    'aria-invalid': ariaInvalid, ...props
}, ref) {
    const { t, locale } = useLanguage();
    const options = Children.toArray(children).filter((child) => isValidElement(child) && child.type === 'option');
    const hasUnsupportedOptionGroups = Children.toArray(children).some((child) => isValidElement(child) && child.type !== 'option');
    const selectedKey = value === undefined ? undefined : value === null ? '' : String(value);
    const initialSelectedKey = defaultValue === undefined ? undefined : defaultValue === null ? '' : String(defaultValue);
    const translatedOptions = options.map((option) => {
        const optionValue = String(option.props.value ?? getOptionText(option.props.children));
        const label = translateOptions ? translateSelectLabel(option.props.children, t) : option.props.children;
        return {
            key: optionValue,
            label,
            textValue: getOptionText(label) || optionValue,
            disabled: Boolean(option.props.disabled),
        };
    });

    // Preserve native select behavior for optgroups or custom option structures.
    if (hasUnsupportedOptionGroups) {
        const translatedChildren = translateOptions ? translateSelectChildren(children, t) : children;
        const hasEmptyOption = hasEmptySelectOption(children);
        return (
            <div className="relative w-full">
                <select ref={ref} id={id} dir={locale === 'fa' ? 'rtl' : 'ltr'} value={value === null ? '' : value} defaultValue={defaultValue === null ? '' : defaultValue}
                    onChange={onChange} name={name} required={required} disabled={disabled}
                    aria-labelledby={ariaLabelledBy} aria-describedby={ariaDescribedBy} aria-invalid={ariaInvalid}
                    className={cn(controlClass, 'appearance-none pe-10 text-start', className)} {...props}>
                    {placeholder && !hasEmptyOption && <option value="" disabled hidden>{typeof placeholder === 'string' ? t(placeholder) : placeholder}</option>}
                    {translatedChildren}
                </select>
                <ChevronDown aria-hidden="true" size={16} className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-muted" />
            </div>
        );
    }

    return (
        <AriaSelect
            selectedKey={selectedKey}
            defaultSelectedKey={initialSelectedKey}
            onSelectionChange={(key) => onChange?.({ target: { name, value: key == null ? '' : String(key) } })}
            name={name}
            isRequired={required}
            isDisabled={disabled}
            aria-labelledby={ariaLabelledBy}
            aria-describedby={ariaDescribedBy}
            aria-invalid={ariaInvalid}
            {...props}
            className="w-full"
        >
            <AriaSelectButton
                ref={ref}
                id={id}
                dir={locale === 'fa' ? 'rtl' : 'ltr'}
                aria-invalid={ariaInvalid}
                className={cn(controlClass, 'inline-flex appearance-none items-center justify-between gap-3 text-start', className)}
            >
                <AriaSelectValue placeholder={typeof placeholder === 'string' ? t(placeholder) : placeholder} className="min-w-0 flex-1 truncate" />
                <ChevronDown aria-hidden="true" size={16} className="shrink-0 text-muted" />
            </AriaSelectButton>
            <AriaSelectPopover dir={locale === "fa" ? "rtl" : "ltr"} className="z-[70] w-[--trigger-width] min-w-[--trigger-width] overflow-hidden border border-border bg-paper font-[inherit] text-ink shadow-raised">
                <AriaListBox dir={locale === "fa" ? "rtl" : "ltr"} className="max-h-64 overflow-y-auto p-1 font-[inherit] outline-none">
                    {placeholder && !translatedOptions.some((option) => option.key === '') && (
                        <AriaListBoxItem id="" textValue={typeof placeholder === 'string' ? t(placeholder) : getOptionText(placeholder)} isDisabled
                            className="flex min-h-10 items-center px-3 py-2 text-sm text-muted">
                            {typeof placeholder === 'string' ? t(placeholder) : placeholder}
                        </AriaListBoxItem>
                    )}
                    {translatedOptions.map((option) => (
                        <AriaListBoxItem
                            key={option.key}
                            id={option.key}
                            textValue={option.textValue}
                            isDisabled={option.disabled}
                            className="flex min-h-10 cursor-pointer items-center px-3 py-2 text-start text-sm outline-none transition-colors hover:bg-surface-muted data-[hovered]:bg-surface-muted data-[focused]:bg-surface-muted data-[focus-visible]:bg-surface-muted data-[selected]:bg-accent-surface data-[selected]:font-semibold data-[disabled]:pointer-events-none data-[disabled]:opacity-40"
                        >
                            {option.label}
                        </AriaListBoxItem>
                    ))}
                </AriaListBox>
            </AriaSelectPopover>
        </AriaSelect>
    );
});

export const Checkbox = forwardRef(function Checkbox({ children, className = '', onChange, ...props }, ref) {
    const hasLabel = children !== undefined && children !== null;
    return (
        <label className={cn(
            hasLabel ? 'inline-flex min-h-11 w-fit min-w-0 max-w-full items-center gap-3 text-start' : 'inline-flex min-h-5 w-5 shrink-0 items-center justify-center',
            'group cursor-pointer has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus',
            className,
        )}>
            <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center">
                <input ref={ref} type="checkbox" onChange={onChange}
                    className="peer absolute inset-0 z-10 m-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed" {...props} />
                <span aria-hidden="true"
                    className="inline-flex h-5 w-5 items-center justify-center border border-border-strong bg-paper text-inverse transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus peer-checked:border-terracotta peer-checked:bg-terracotta peer-checked:[&>svg]:opacity-100">
                    <Check size={14} strokeWidth={3} className="opacity-0" />
                </span>
            </span>
            {children}
        </label>
    );
});
