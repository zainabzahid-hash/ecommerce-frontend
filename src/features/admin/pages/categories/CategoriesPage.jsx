import { useCallback, useEffect, useState } from 'react'
import PageHeader from '../../components/PageHeader.jsx'
import { Toast } from '../../components/Feedback.jsx'
import { categoryApi } from '../../api/categoryApi.js'
import ConfirmDialog from '../../components/ConfirmDialog.jsx'
import CategoryTable from './CategoryTable.jsx'
import CategoryFormDialog from './CategoryFormDialog.jsx'
import CategoryAttributesDialog from './CategoryAttributesDialog.jsx'

export default function CategoriesPage() {
    const [rows, setRows] = useState([])
    const [parents, setParents] = useState([]) // up to 100 categories for the dropdown + parent names
    const [total, setTotal] = useState(0)
    const [page, setPage] = useState(0) // Table pages start at 0, the API starts at 1
    const [limit, setLimit] = useState(10)
    const [loading, setLoading] = useState(true)

    const [formOpen, setFormOpen] = useState(false)
    const [editing, setEditing] = useState(null)
    const [deleting, setDeleting] = useState(null)
    const [toast, setToast] = useState(null)
    const [attrsFor, setAttrsFor] = useState(null)

    const notify = (message, severity = 'success') => setToast({ message, severity })

    const load = useCallback(() => {
        return Promise.all([
            categoryApi.getAll({ page: page + 1, limit }),
            categoryApi.getAll({ page: 1, limit: 100 }),
        ]).then(([list, all]) => {
            setRows(list.data)
            setTotal(list.meta.total)
            setParents(all.data)
        }).catch((err) => notify(err.message, 'error'))
          .finally(() => setLoading(false))
    }, [page, limit])

    useEffect(() => { load() }, [load])

    function reload() {
        setLoading(true)
        return load()
    }

    function openCreate() { setEditing(null); setFormOpen(true) }
    function openEdit(category) { setEditing(category); setFormOpen(true) }

    // throws on failure so the dialog can show the error
    async function handleSave(values) {
        if (editing) {
            await categoryApi.update(editing.id, { name: values.name })
            notify('Category renamed')
        } else {
            await categoryApi.create(values)
            notify('Category created')
        }
        setFormOpen(false)
        reload()
    }

    async function handleDelete() {
        try {
            await categoryApi.remove(deleting.id)
            notify('Category deleted')
            // deleted the last row of a page -> go back one page (this reloads by itself)
            setLoading(true)
            if (rows.length === 1 && page > 0) setPage(page - 1)
            else load()
        } catch (err) {
            notify(err.message, 'error')
        } finally {
            setDeleting(null)
        }
    }

    return (
        <>
            <PageHeader
                title="Categories"
                description="Organise the catalogue into a tree of categories."
                action="New category"
                onCreate={openCreate}
            />

            <CategoryTable
                rows={rows}
                parents={parents}
                total={total}
                page={page}
                limit={limit}
                loading={loading}
                onPageChange={(p) => { setLoading(true); setPage(p) }}
                onLimitChange={(n) => { setLoading(true); setLimit(n); setPage(0) }}
                onEdit={openEdit}
                onDelete={setDeleting}
                onAttributes={setAttrsFor}
            />

            {formOpen && (
                <CategoryFormDialog
                    category={editing}
                    parents={parents}
                    onClose={() => setFormOpen(false)}
                    onSave={handleSave}
                />
            )}

            {attrsFor && (
                <CategoryAttributesDialog
                    category={attrsFor}
                    onClose={() => setAttrsFor(null)}
                />
            )}

            <CategoryAttributesDialog
                open={Boolean(attrsFor)}
                category={attrsFor}
                onClose={() => setAttrsFor(null)}
            />

            <ConfirmDialog
                open={Boolean(deleting)}
                title="Delete category?"
                message={deleting ? `"${deleting.name}" will be removed. This cannot be undone.` : ''}
                onConfirm={handleDelete}
                onClose={() => setDeleting(null)}
            />

            <Toast toast={toast} setToast={setToast} />
        </>
    )
}
