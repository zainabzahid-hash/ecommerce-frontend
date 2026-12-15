import { useState } from 'react'
import Dialog from '../../components/Dialog.jsx'
import { TextInput } from '../../components/Field.jsx'
import { FormError } from '../../components/Feedback.jsx'
import RemovableChip from '../../components/RemovableChip.jsx'
import { attributeValueApi } from '../../api/attributeApi.js'

// shows the values of ONE attribute, lets you add and remove them
export default function AttributeValuesDialog({ attribute, onClose, onChanged }) {
    const [value, setValue] = useState('')
    const [error, setError] = useState('')
    const [busy, setBusy] = useState(false)

    // ---------- add ----------
    async function handleAdd(e) {
        e.preventDefault()
        if (!value.trim()) return setError('Enter a value.')

        setBusy(true)
        try {
            await attributeValueApi.create({ attribute_id: attribute.id, value: value.trim() })
            setValue('')
            setError('')
            await onChanged() // reload the table
        } catch (err) {
            setError(err.message)
        } finally {
            setBusy(false)
        }
    }

    // ---------- remove ----------
    async function handleDelete(id) {
        setBusy(true)
        try {
            await attributeValueApi.remove(id)
            setError('')
            await onChanged()
        } catch (err) {
            setError(err.message)
        } finally {
            setBusy(false)
        }
    }

    return (
        <Dialog title={`${attribute.name} values`} onClose={onClose}>
            <div className="flex flex-col gap-4 pt-2">
                <FormError message={error} />
                {attribute.options.length === 0
                    ? <p>No values yet.</p>
                    : (
                        <div className="flex flex-wrap gap-2">
                            {attribute.options.map((o) => (
                                <RemovableChip key={o.id} label={o.value} onRemove={() => handleDelete(o.id)} disabled={busy} />
                            ))}
                        </div>
                    )}

                <form className="flex gap-2" onSubmit={handleAdd}>
                    <TextInput label="New value" value={value} onChange={setValue} />
                    <button type="submit" className="btn btn-primary" disabled={busy}>Add</button>
                </form>
            </div>
        </Dialog>
    )
}
