import { useCallback, useEffect, useState } from 'react'
import PageHeader from '../../components/PageHeader.jsx'
import { Toast } from '../../components/Feedback.jsx'
import { attributeApi } from '../../api/attributeApi.js'
import ConfirmDialog from '../../components/ConfirmDialog.jsx'
import AttributeTable from './AttributeTable.jsx'
import AttributeFormDialog from './AttributeFormDialog.jsx'
import AttributeValuesDialog from './AttributeValuesDialog.jsx'

export default function AttributesPage() {
    const [rows, setRows] = useState([])
    const [total, setTotal] = useState(0)
    const [page, setPage] = useState(0)
    const [limit, setLimit] = useState(10)
    const [loading, setLoading] = useState(true)

    const [formOpen, setFormOpen] = useState(false)
    const [editing, setEditing] = useState(null)
    const [deleting, setDeleting] = useState(null)
    const [toast, setToast] = useState(null)

    const [valuesId, setValuesId] = useState(null)
    const valuesAttribute = rows.find((r) => r.id === valuesId) ?? null

    const notify = (message, severity = 'success') => setToast({ message, severity })

    // ---------- load ----------
    const load = useCallback(() => {
        return attributeApi.getAll({ page: page + 1, limit }).then((list) => {
            setRows(list.data)
            setTotal(list.meta.total)
        }).catch((err) => notify(err.message, 'error'))
          .finally(() => setLoading(false))
    }, [page, limit])

    useEffect(() => { load() }, [load])

    function reload() {
        setLoading(true)
        return load()
    }

    // ---------- open dialogs ----------
    function openCreate() { setEditing(null); setFormOpen(true) }
    function openEdit(attribute) { setEditing(attribute); setFormOpen(true) }

    // ---------- save (create or update) ----------
    async function handleSave(values) {
        if (editing) {
            await attributeApi.update(editing.id, values)
            notify('Attribute updated')
        } else {
            await attributeApi.create(values)
            notify('Attribute created')
        }
        setFormOpen(false)
        reload()
    }

    // ---------- delete (soft delete) ----------
    async function handleDelete() {
        try {
            await attributeApi.remove(deleting.id)
            notify('Attribute deleted')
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
                title="Attributes"
                description="Things that make variants different, like Colour or Size."
                action="New attribute"
                onCreate={openCreate}
            />

            <AttributeTable
                rows={rows}
                total={total}
                page={page}
                limit={limit}
                loading={loading}
                onPageChange={(p) => { setLoading(true); setPage(p) }}
                onLimitChange={(n) => { setLoading(true); setLimit(n); setPage(0) }}
                onValues={(a) => setValuesId(a.id)}
                onEdit={openEdit}
                onDelete={setDeleting}
            />

            {formOpen && (
                <AttributeFormDialog
                    attribute={editing}
                    onClose={() => setFormOpen(false)}
                    onSave={handleSave}
                />
            )}
            {valuesAttribute && (
                <AttributeValuesDialog
                    attribute={valuesAttribute}
                    onClose={() => setValuesId(null)}
                    onChanged={reload}
                />
            )}

            <ConfirmDialog
                open={Boolean(deleting)}
                title="Delete attribute?"
                message={deleting ? `"${deleting.name}" will be hidden from the list.` : ''}
                onConfirm={handleDelete}
                onClose={() => setDeleting(null)}
            />

            <Toast toast={toast} setToast={setToast} />
        </>
    )
}
