import { useState } from 'react'
import { FormDialog } from '../../components/Dialog.jsx'
import { TextInput, SelectField } from '../../components/Field.jsx'
import { FormError } from '../../components/Feedback.jsx'

export default function CategoryFormDialog({ category, parents, onClose, onSave }) {
    const isEdit = Boolean(category)
    const [name, setName] = useState(category?.name ?? '')
    const [parentId, setParentId] = useState(category?.parent_id ?? '')
    const [error, setError] = useState('')
    const [saving, setSaving] = useState(false)

    async function handleSubmit(e) {
        e.preventDefault()
        if (!name.trim()) {
            setError('Enter a category name.')
            return
        }
        setSaving(true)
        try {
            await onSave({ name: name.trim(), parent_id: parentId === '' ? null : parentId })
        } catch (err) {
            setError(err.message)
        } finally {
            setSaving(false)
        }
    }

    return (
        <FormDialog
            title={isEdit ? 'Rename category' : 'New category'}
            onClose={onClose}
            onSubmit={handleSubmit}
            saving={saving}
            submitLabel={isEdit ? 'Save changes' : 'Create category'}
        >
            <FormError message={error} />
            <TextInput label="Name" value={name} onChange={setName} autoFocus />
            <SelectField
                label="Parent category"
                value={parentId}
                onChange={setParentId}
                options={parents}
                emptyLabel="None (top level)"
                disabled={isEdit}
                helper={isEdit ? 'The parent cannot be changed here.' : 'Leave empty to create a top-level category.'}
            />
        </FormDialog>
    )
}
