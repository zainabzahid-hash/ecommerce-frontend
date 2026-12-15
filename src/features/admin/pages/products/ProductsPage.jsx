import { useCallback, useEffect, useState } from 'react'
import PageHeader from '../../components/PageHeader.jsx'
import { Toast } from '../../components/Feedback.jsx'
import { SelectField } from '../../components/Field.jsx'
import { productApi } from '../../api/productApi.js'
import { categoryApi } from '../../api/categoryApi.js'
import ConfirmDialog from '../../components/ConfirmDialog.jsx'
import ProductTable from './ProductTable.jsx'
import ProductFormDialog from './ProductFormDialog.jsx'

export default function ProductsPage() {
    const [rows, setRows] = useState([])
    const [categories, setCategories] = useState([]) // for the dropdown + category names
    const [total, setTotal] = useState(0)
    const [page, setPage] = useState(0)
    const [limit, setLimit] = useState(10)
    const [categoryId, setCategoryId] = useState('') // '' = all categories
    const [loading, setLoading] = useState(true)

    const [formOpen, setFormOpen] = useState(false)
    const [editing, setEditing] = useState(null)
    const [deleting, setDeleting] = useState(null)
    const [toast, setToast] = useState(null)

    const notify = (message, severity = 'success') => setToast({ message, severity })

    const load = useCallback(() => {
        return Promise.all([
            productApi.getAll({ page: page + 1, limit, ...(categoryId && { category_id: categoryId }) }),
            categoryApi.getAll({ page: 1, limit: 100 }),
        ]).then(([list, cats]) => {
            setRows(list.data)
            setTotal(list.meta.total)
            setCategories(cats.data)
        }).catch((err) => notify(err.message, 'error'))
          .finally(() => setLoading(false))
    }, [page, limit, categoryId])

    useEffect(() => { load() }, [load])

    function reload() {
        setLoading(true)
        return load()
    }

    function openCreate() { setEditing(null); setFormOpen(true) }
    function openEdit(product) { setEditing(product); setFormOpen(true) }

    async function handleSave(values) {
        if (editing) {
            await productApi.update(editing.id, values)
            notify('Product updated')
        } else {
            await productApi.create(values)
            notify('Product created')
        }
        setFormOpen(false)
        reload()
    }

    async function handleDelete() {
        try {
            await productApi.remove(deleting.id)
            notify('Product deleted')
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
                title="Products"
                description="Add and manage what the shop sells."
                action="New product"
                onCreate={openCreate}
            />

            <div className="mb-4 max-w-80">
                <SelectField
                    label="Filter by category"
                    value={categoryId}
                    onChange={(id) => { setLoading(true); setCategoryId(id); setPage(0) }}
                    helper={categoryId ? 'Includes products of its sub-categories.' : undefined}
                    emptyLabel="All categories"
                    options={categories.map((c) => ({
                        id: c.id,
                        name: '\u00A0\u00A0'.repeat(c.path ? String(c.path).split('.').length - 1 : 0) + c.name,
                    }))}
                />
            </div>

            <ProductTable
                emptyText={categoryId ? 'No products in this category.' : undefined}
                rows={rows}
                categories={categories}
                total={total}
                page={page}
                limit={limit}
                loading={loading}
                onPageChange={(p) => { setLoading(true); setPage(p) }}
                onLimitChange={(n) => { setLoading(true); setLimit(n); setPage(0) }}
                onEdit={openEdit}
                onDelete={setDeleting}
            />

            {formOpen && (
                <ProductFormDialog
                    product={editing}
                    categories={categories}
                    onClose={() => setFormOpen(false)}
                    onSave={handleSave}
                />
            )}

            <ConfirmDialog
                open={Boolean(deleting)}
                title="Delete product?"
                message={deleting ? `"${deleting.name}" will be removed. This cannot be undone.` : ''}
                onConfirm={handleDelete}
                onClose={() => setDeleting(null)}
            />

            <Toast toast={toast} setToast={setToast} />
        </>
    )
}
