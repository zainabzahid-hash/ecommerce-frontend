import { useState } from 'react'
import { FolderTree, List, Plus } from 'lucide-react'
import { categoryApi } from '../../api/categoryApi.js'
import { collectPages } from '../../api/catalogue.js'
import { useResource } from '../../hooks/useCatalogue.js'
import PageHeader from '../../components/PageHeader.jsx'
import ConfirmDialog from '../../components/ConfirmDialog.jsx'
import Dialog from '../../components/Dialog.jsx'
import { Toast } from '../../components/Feedback.jsx'
import { SearchField } from '../../components/Field.jsx'
import CategoryTable from './CategoryTable.jsx'
import CategoryFormDialog from './CategoryFormDialog.jsx'
import CategoryAttributesDialog from './CategoryAttributesDialog.jsx'

// Build paths from parent IDs so the tree also works without the optional ltree column.
async function loadCategories() {
    const rows = await collectPages(categoryApi.getAll)
    const byId = new Map(rows.map((row) => [row.id, { ...row, children: [] }]))
    const roots = []
    for (const item of byId.values()) {
        const parent = byId.get(item.parent_id)
        if (parent) parent.children.push(item)
        else roots.push(item)
    }
    const ordered = []
    function visit(items, ancestors) {
        items.sort((a, b) => a.name.localeCompare(b.name))
        for (const item of items) {
            item.ancestors = ancestors
            ordered.push(item)
            visit(item.children, [...ancestors, item])
        }
    }
    visit(roots, [])
    return ordered
}

export default function CategoriesPage() {
    const resource = useResource(loadCategories)
    const rows = resource.data ?? []
    const [search, setSearch] = useState('')
    const [tree, setTree] = useState(true)
    const [scope, setScope] = useState('')
    const [collapsed, setCollapsed] = useState(new Set())
    const [modal, setModal] = useState(null)
    const [toast, setToast] = useState('')
    const { type, item } = modal ?? {}
    const close = () => setModal(null)
    const open = (type, item) => setModal({ type, item })
    function done(message) {
        close()
        setToast(message)
        resource.reload()
    }

    const query = search.trim().toLowerCase()
    const visible = rows.filter((row) => {
        if (scope === 'root' && row.parent_id) return false
        if (scope === 'children' && !row.parent_id) return false
        if (query && !row.name.toLowerCase().includes(query)) return false
        return !tree || query || scope || !row.ancestors.some((p) => collapsed.has(p.id))
    })

    function toggle(id) {
        const next = new Set(collapsed)
        if (next.has(id)) next.delete(id)
        else next.add(id)
        setCollapsed(next)
    }

    async function save(data) {
        if (type === 'rename') await categoryApi.update(item.id, { name: data.name })
        else await categoryApi.create(data)
        setCollapsed(new Set())
        setSearch('')
        setScope('')
        done(type === 'rename' ? 'Category renamed' : 'Category created')
    }

    return (
        <>
            <PageHeader title="Categories" description="Organise your catalogue into categories and subcategories."
                action="New category" onCreate={() => open('create')} />
            <section className="panel overflow-hidden">
                <div className="toolbar">
                    <SearchField placeholder="Search categories" value={search} onChange={setSearch} />
                    <select className="control w-auto" aria-label="Category level" value={scope} onChange={(e) => setScope(e.target.value)}>
                        <option value="">All levels</option><option value="root">Top level</option><option value="children">Subcategories</option>
                    </select>
                    <div className="ml-auto flex gap-1 rounded-lg bg-[#f0f3f1] p-1">
                        {[[true, FolderTree, 'Tree'], [false, List, 'List']].map(([value, Icon, label]) => (
                            <button key={label} aria-pressed={tree === value} onClick={() => setTree(value)}
                                className="btn min-h-8 gap-1.5 px-3 py-1 text-xs text-muted aria-pressed:bg-white aria-pressed:text-primary aria-pressed:shadow-sm">
                                <Icon />{label}
                            </button>
                        ))}
                    </div>
                </div>
                <CategoryTable key={search + scope + tree} tree={tree} rows={visible} resource={resource}
                    expandable={tree && !query && !scope} collapsed={collapsed} toggle={toggle} open={open} />
            </section>

            {(type === 'create' || type === 'rename') && <CategoryFormDialog
                category={type === 'rename' ? item : null} parent={type === 'create' ? item : null}
                parents={rows} onClose={close} onSave={save} />}
            {type === 'attributes' && <CategoryAttributesDialog category={item} onClose={close} />}
            {type === 'delete' && <ConfirmDialog title="Delete category?" onClose={close}
                message={`Remove “${item.name}” from the catalogue? This cannot be undone here.`}
                onConfirm={async () => { await categoryApi.remove(item.id); done('Category deleted') }} />}
            {type === 'details' && (
                <Dialog title={item.name} onClose={close} actions={<>
                    <button className="btn btn-outline" onClick={() => open('attributes', item)}>Attributes</button>
                    <button className="btn btn-primary" onClick={() => open('create', item)}><Plus />Add subcategory</button>
                </>}>
                    <div className="form-stack">
                        <p className="flex flex-wrap gap-2">
                            {item.ancestors.map((p) => <span key={p.id}><button className="link" onClick={() => open('details', p)}>{p.name}</button> /</span>)}
                            <strong>{item.name}</strong>
                        </p>
                        <p className="hint break-all">ID · {item.id}</p>
                        <div>
                            <h3 className="mb-2 font-semibold">Direct subcategories ({item.children.length})</h3>
                            <div className="flex flex-wrap gap-2">
                                {item.children.map((c) => <button className="chip chip-primary" key={c.id} onClick={() => open('details', c)}>{c.name}</button>)}
                            </div>
                        </div>
                        <p className="text-muted">Total descendants · {rows.filter((r) => r.ancestors.includes(item)).length}</p>
                    </div>
                </Dialog>
            )}
            <Toast toast={toast} setToast={setToast} />
        </>
    )
}
