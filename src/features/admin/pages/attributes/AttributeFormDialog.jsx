import { useState } from 'react'
import { FormDialog } from '../../components/Dialog.jsx'
import { TextInput } from '../../components/Field.jsx'
import { FormError } from '../../components/Feedback.jsx'

export default function AttributeFormDialog({ attribute, onClose, onSave }) {
    const isEdit = Boolean(attribute)
    const [name, setName] = useState(attribute?.name ?? '')
    const [error, setError] = useState('')
    const [saving, setSaving] = useState(false)

    async function handleSubmit(e) {
        e.preventDefault()
        if (!name.trim()) return setError('Enter an attribute name.')

        setSaving(true)
        try {
            await onSave({ name: name.trim() })
        } catch (err) {
            setError(err.message)
        } finally {
            setSaving(false)
        }
    }

    return (
        <FormDialog
            title={isEdit ? 'Edit attribute' : 'New attribute'}
            onClose={onClose}
            onSubmit={handleSubmit}
            saving={saving}
            submitLabel={isEdit ? 'Save changes' : 'Create attribute'}
        >
            <FormError message={error} />
            <TextInput label="Name" value={name} onChange={setName} autoFocus />
        </FormDialog>
    )
}
