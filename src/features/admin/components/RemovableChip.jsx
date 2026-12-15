export default function RemovableChip({ label, primary, disabled, onRemove }) {
    return (
        <span
            className={`chip h-8 pr-[5px] pl-3 has-disabled:opacity-38 ${primary ? 'bg-primary text-white' : ''}`}
        >
            <span className="truncate">{label}</span>
            <button
                type="button"
                className="ml-1.5 shrink-0 cursor-pointer rounded-full disabled:pointer-events-none"
                onClick={onRemove}
                onKeyDown={(e) => { if (e.key === 'Delete' || e.key === 'Backspace') onRemove() }}
                aria-label={`Remove ${label}`}
                disabled={disabled}
            >
                <svg className={`size-[22px] ${primary ? 'fill-white/70 hover:fill-white' : 'fill-black/26 hover:fill-black/40'}`} viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20ZM7 8.4 8.4 7l3.6 3.6L15.6 7 17 8.4 13.4 12l3.6 3.6-1.4 1.4-3.6-3.6L8.4 17 7 15.6l3.6-3.6Z" />
                </svg>
            </button>
        </span>
    )
}
