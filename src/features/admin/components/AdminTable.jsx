import { ChevronLeft, ChevronRight, LoaderCircle, SearchX } from 'lucide-react'
import { FormError } from './Feedback.jsx'

export function Pagination({ total, page, limit, onPageChange, onLimitChange }) {
    return (
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-divider px-5 py-3 text-xs text-muted">
            <label className="flex items-center gap-2">Rows per page
                <select className="rounded-md border border-divider bg-white px-2 py-1.5 font-semibold text-ink" value={limit}
                    onChange={(e) => onLimitChange(Number(e.target.value))}>
                    {[5, 10, 25, 50, 100].map((n) => <option key={n}>{n}</option>)}
                </select>
            </label>
            <div className="flex items-center gap-1.5">
                <span className="mr-2 tabular-nums">{total ? page * limit + 1 : 0}–{Math.min(total, (page + 1) * limit)} of {total}</span>
                <button className="icon-btn size-8 border border-divider" aria-label="Previous page" disabled={!page} onClick={() => onPageChange(page - 1)}><ChevronLeft /></button>
                <button className="icon-btn size-8 border border-divider" aria-label="Next page" disabled={(page + 1) * limit >= total} onClick={() => onPageChange(page + 1)}><ChevronRight /></button>
            </div>
        </footer>
    )
}

export default function AdminTable({ headings, resource, emptyText, children, pagination }) {
    const { loading, error, reload } = resource
    if (error) return <div className="p-5"><FormError message={error} retry={reload} /></div>
    if (loading) return <div role="status" className="flex justify-center gap-2 p-12 text-muted"><LoaderCircle className="animate-spin" size={18} />Loading…</div>
    return (
        <>
            <div className="overflow-x-auto">
                <table className="admin-table">
                    <thead><tr>{headings.map((name) => <th key={name} className={name === 'Actions' ? 'text-right' : ''}>{name}</th>)}</tr></thead>
                    <tbody>
                        {children.length ? children : (
                            <tr><td colSpan={headings.length}>
                                <div className="flex flex-col items-center gap-3 py-10 text-center text-muted">
                                    <SearchX size={29} strokeWidth={1.5} />{emptyText}
                                </div>
                            </td></tr>
                        )}
                    </tbody>
                </table>
            </div>
            {pagination && <Pagination {...pagination} />}
        </>
    )
}
