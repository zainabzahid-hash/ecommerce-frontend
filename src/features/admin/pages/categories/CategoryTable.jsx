import { useState } from 'react'
import { ChevronRight, Folder, FolderOpen, FolderPlus, Pencil, Tags, Trash2 } from 'lucide-react'
import AdminTable from '../../components/AdminTable.jsx'

export default function CategoryTable({ rows, resource, tree, expandable, collapsed, toggle, open }) {
    const [limit, setLimit] = useState(10)
    const [current, setCurrent] = useState(0)
    const page = Math.max(0, Math.min(current, Math.ceil(rows.length / limit) - 1))
    const displayed = tree ? rows : [...rows].sort((a, b) => a.name.localeCompare(b.name))

    return (
        <AdminTable resource={resource} headings={['Category', 'Parent', 'Subcategories', 'Actions']}
            emptyText="No categories found." pagination={{ page, limit, total: rows.length,
                onPageChange: setCurrent, onLimitChange: (n) => { setLimit(n); setCurrent(0) } }}>
            {displayed.slice(page * limit, (page + 1) * limit).map((c) => {
                const parent = c.ancestors.at(-1)
                const expanded = !collapsed.has(c.id)
                const Icon = c.children.length && expanded && expandable ? FolderOpen : Folder
                return (
                    <tr key={c.id}>
                        <td>
                            <div className="flex min-w-48 items-center gap-2" style={{ paddingLeft: tree ? Math.min(c.ancestors.length, 8) * 24 : 0 }}>
                                {expandable && (c.children.length
                                    ? <button className="icon-btn size-6" aria-label={`Toggle ${c.name}`} aria-expanded={expanded} onClick={() => toggle(c.id)}>
                                        <ChevronRight className={expanded ? 'rotate-90' : ''} /></button>
                                    : <span className="w-6 shrink-0" />)}
                                <span className={`tile size-9 ${parent ? 'bg-[#f1f3fa] text-[#6576a3]' : ''}`}><Icon size={18} /></span>
                                <button className="ml-1 text-left font-semibold wrap-anywhere hover:text-primary" onClick={() => open('details', c)}>{c.name}</button>
                            </div>
                        </td>
                        <td>{parent ? <button className="chip chip-primary" onClick={() => open('details', parent)}>{parent.name}</button>
                            : <span className="whitespace-nowrap text-muted">{c.parent_id ? 'Parent unavailable' : 'Top level'}</span>}</td>
                        <td><button className="chip min-w-7 justify-center tabular-nums" onClick={() => open('details', c)}>{c.children.length}</button></td>
                        <td>
                            <div className="actions">
                                <button className="btn mr-1 min-h-9 px-2 text-primary" onClick={() => open('attributes', c)}><Tags />Attributes</button>
                                <button className="icon-btn" title="Add subcategory" onClick={() => open('create', c)}><FolderPlus /></button>
                                <button className="icon-btn" title="Rename category" onClick={() => open('rename', c)}><Pencil /></button>
                                <button className="icon-btn icon-danger" title="Delete category" onClick={() => open('delete', c)}><Trash2 /></button>
                            </div>
                        </td>
                    </tr>
                )
            })}
        </AdminTable>
    )
}
