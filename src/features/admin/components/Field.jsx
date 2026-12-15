import { useId } from 'react'

function Field({ label, filled, helper, disabled, children }) {
    const id = useId()
    const color = disabled ? 'text-black/38' : 'text-muted'

    return (
        <div className="min-w-0 flex-1">
            <div className="field group">
                {children(id)}
                <label htmlFor={id} className={filled ? 'filled' : undefined}>
                    {label}
                </label>
            </div>
            {helper && <p id={id + '-help'} className={`mx-3.5 mt-1 text-xs leading-[1.66] ${color}`}>{helper}</p>}
        </div>
    )
}

export function TextInput({ label, value, onChange, multiline = false, autoFocus = false }) {
    const Control = multiline ? 'textarea' : 'input'
    return (
        <Field label={label} filled={value !== ''}>
            {(id) => (
                <Control
                    id={id}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    data-autofocus={autoFocus || undefined}
                    rows={multiline ? 3 : undefined}
                    className={`block w-full px-3.5 py-[8.5px] outline-none ${multiline ? 'min-h-[86px] resize-none field-sizing-content' : ''}`}
                />
            )}
        </Field>
    )
}

export function SelectField({ label, value, onChange, options, disabled, helper, emptyLabel }) {
    return (
        <Field label={label} filled={value !== ''} disabled={disabled} helper={helper}>
            {(id) => (
                <>
                    <select
                        id={id}
                        aria-describedby={helper ? id + '-help' : undefined}
                        value={value}
                        disabled={disabled}
                        onChange={(e) => {
                            const selected = options.find((o) => String(o.id) === e.target.value)
                            onChange(selected?.id ?? '')
                        }}
                        className={`admin-select h-10 w-full cursor-pointer truncate pr-8 pl-3.5 outline-none disabled:cursor-default ${value === '' ? 'text-transparent' : 'disabled:text-black/38'}`}
                    >
                        <option className="text-ink" value="" hidden={!emptyLabel}>{emptyLabel}</option>
                        {options.map((o) => <option className="text-ink" key={o.id} value={o.id}>{o.name}</option>)}
                    </select>
                    <svg className="pointer-events-none absolute top-2 right-[7px] size-6 fill-black/54 group-has-disabled:fill-black/26" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M7 10h10l-5 5z" />
                    </svg>
                </>
            )}
        </Field>
    )
}
