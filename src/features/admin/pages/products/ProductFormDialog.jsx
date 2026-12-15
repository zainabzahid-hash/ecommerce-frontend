import { useState } from 'react'
import { FormDialog } from '../../components/Dialog.jsx'
import { TextInput, SelectField } from '../../components/Field.jsx'
import { FormError } from '../../components/Feedback.jsx'

export default function ProductFormDialog({ product, categories, onClose, onSave }) {
    const isEdit = Boolean(product)
    const [name, setName] = useState(product?.name ?? '')
    const [description, setDescription] = useState(product?.description ?? '')
    const [categoryId, setCategoryId] = useState(product?.category_id ?? '')
    const [error, setError] = useState('')
    const [saving, setSaving] = useState(false)

    async function handleSubmit(e) {
        e.preventDefault()
        if (!name.trim()) return setError('Enter a product name.')
        if (categoryId === '') return setError('Choose a category.')

        setSaving(true)
        try {
            await onSave({ name: name.trim(), description: description.trim(), category_id: categoryId })
        } catch (err) {
            setError(err.message)
        } finally {
            setSaving(false)
        }
    }

    return (
        <FormDialog
            title={isEdit ? 'Edit product' : 'New product'}
            onClose={onClose}
            onSubmit={handleSubmit}
            saving={saving}
            submitLabel={isEdit ? 'Save changes' : 'Create product'}
        >
            <FormError message={error} />
            <TextInput label="Name" value={name} onChange={setName} autoFocus />
            <TextInput label="Description" value={description} onChange={setDescription} multiline />
            <SelectField label="Category" value={categoryId} onChange={setCategoryId} options={categories} />
        </FormDialog>
    )
}
