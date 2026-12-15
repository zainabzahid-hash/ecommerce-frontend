import { useState } from 'react'
import { ImageOff, Search, X } from 'lucide-react'

export function Field({ label, hint, children }) {
    return <label className="field">{label}{children}{hint && <span className="hint">{hint}</span>}</label>
}

export function TextInput({ label, hint, value, onChange, ...props }) {
    return (
        <Field label={label} hint={hint}>
            <input className="control" value={value} onChange={(e) => onChange(e.target.value)} {...props} />
        </Field>
    )
}

export function SearchField({ placeholder, value, onChange }) {
    return (
        <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute top-3 left-3.5 text-muted" size={17} />
            <input aria-label={placeholder} className="control px-10" placeholder={placeholder} maxLength={100}
                value={value} onChange={(e) => onChange(e.target.value)} />
            {value && <button className="icon-btn absolute top-0.5 right-1" aria-label="Clear search" onClick={() => onChange('')}><X /></button>}
        </div>
    )
}

export function ProductImage({ url, large = false }) {
    const [failed, setFailed] = useState('')
    const valid = /^https?:\/\//i.test(url) && failed !== url
    return (
        <span className={`grid shrink-0 place-items-center overflow-hidden rounded-xl border border-divider bg-[#f5f7f6] text-[#84978e] ${large ? 'size-24' : 'size-11'}`}>
            {valid
                ? <img src={url} referrerPolicy="no-referrer" alt="" className="size-full object-cover" onError={() => setFailed(url)} />
                : <ImageOff size={18} aria-label="No image available" />}
        </span>
    )
}

export function PriceField({ value, onChange, variant = false }) {
    return <TextInput label={variant ? 'Variant price' : 'Base price'} type="number" inputMode="decimal"
        min={variant ? '0' : '0.01'} max={variant ? '99999999.99' : undefined} step="0.01" required
        placeholder="0.00" value={value} onChange={onChange} />
}
