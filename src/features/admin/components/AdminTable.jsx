function Pagination({ total, page, limit, onPageChange, onLimitChange }) {
    const from = total === 0 ? 0 : page * limit + 1
    const to = Math.min(total, (page + 1) * limit)
    const format = (n) => n.toLocaleString('en-US')

    return (
        <div className="overflow-auto">
            <div className="flex min-h-[52px] min-w-max items-center justify-end pr-0.5 pl-4 text-sm leading-[1.43] sm:pl-6">
                <label className="flex items-center">
                    Rows per page:
                    <span className="relative mr-8 ml-2">
                        <select
                            className="admin-select w-12 cursor-pointer pt-1 pb-[5px] pr-6 pl-2 text-right leading-[1.4375] [text-align-last:right] focus:bg-black/12"
                            value={limit}
                            onChange={(e) => onLimitChange(Number(e.target.value))}
                        >
                            {[5, 10, 25].map((n) => <option key={n}>{n}</option>)}
                        </select>
                        <svg className="pointer-events-none absolute top-1/2 right-0 size-6 -translate-y-1/2 fill-black/54" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M7 10h10l-5 5z" />
                        </svg>
                    </span>
                </label>
                <span className="mr-5">{format(from)}–{format(to)} of {format(total)}</span>
                {[-1, 1].map((step) => (
                    <button
                        key={step}
                        aria-label={step < 0 ? 'Go to previous page' : 'Go to next page'}
                        disabled={step < 0 ? page === 0 : to >= total}
                        className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full hover:bg-black/4 disabled:pointer-events-none disabled:text-black/26"
                        onClick={() => onPageChange(page + step)}
                    >
                        <svg className="size-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                            <path d={step < 0 ? 'M14 5.5l-6 6 6 6 1.41-1.41-4.58-4.59 4.58-4.59Z' : 'M10 5.75l6 6-6 6-1.41-1.41 4.58-4.59-4.58-4.59Z'} />
                        </svg>
                    </button>
                ))}
            </div>
        </div>
    )
}

export default function AdminTable({ loading, headings, actionsWidth, emptyText, children, ...pagination }) {
    return (
        <div className="rounded-xl border border-divider bg-white text-ink">
            {loading && (
                <div role="progressbar" aria-label="Loading" className="h-1 overflow-hidden bg-primary/30">
                    <div className="h-full w-1/3 animate-[progress_1.5s_infinite] bg-primary" />
                </div>
            )}
            <div className="overflow-x-auto">
                <table className="admin-table" aria-busy={loading}>
                    <thead>
                        <tr>
                            {headings.map((name) => (
                                <th key={name} className={name === 'ID' ? 'w-20' : undefined}>{name}</th>
                            ))}
                            <th className="text-right" style={{ width: actionsWidth }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {children}
                        {!loading && children.length === 0 && (
                            <tr>
                                <td colSpan={headings.length + 1}>
                                    <p className="py-8 text-center text-base">{emptyText}</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            <Pagination {...pagination} />
        </div>
    )
}
