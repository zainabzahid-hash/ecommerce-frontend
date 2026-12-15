import { useState } from 'react'
import { FormDialog } from '../../components/Dialog.jsx'
import { Field, TextInput } from '../../components/Field.jsx'

export default function CategoryFormDialog({ category, parent, parents, onClose, onSave }) {
    const [name, setName] = useState(category?.name ?? '')
    const [parentId, setParentId] = useState(parent?.id ?? category?.parent_id ?? '')

    return (
        <FormDialog title={category ? 'Rename category' : 'New category'} onClose={onClose}
            submitLabel={category ? 'Save changes' : 'Create category'}
            onSave={() => onSave({ name: name.trim(), parent_id: parentId || null })}>
            <TextInput label="Category name" value={name} onChange={setName} maxLength={255} required pattern=".*\S.*" data-autofocus />
            <Field label="Parent category" hint={category ? 'The parent cannot be changed.' : 'Choose top level to create a root category.'}>
                <select className="control" value={parentId} onChange={(e) => setParentId(e.target.value)} disabled={Boolean(category)}>
                    <option value="">Top level</option>
                    {parents.map((p) => <option key={p.id} value={p.id}>{[...p.ancestors, p].map((c) => c.name).join(' / ')}</option>)}
                </select>
            </Field>
        </FormDialog>
    )
}
