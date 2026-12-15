import { useCallback, useEffect, useState } from 'react'
import Dialog from '../../components/Dialog.jsx'
import { SelectField } from '../../components/Field.jsx'
import { FormError } from '../../components/Feedback.jsx'
import RemovableChip from '../../components/RemovableChip.jsx'
import { categoryApi } from '../../api/categoryApi.js'
import { attributeApi } from '../../api/attributeApi.js'

// links attributes to ONE category (variants of its products can only use these)
export default function CategoryAttributesDialog({ category, onClose }) {
    const [linked, setLinked] = useState([])   // attributes already on this category
    const [all, setAll] = useState([])         // every active attribute
    const [attributeId, setAttributeId] = useState('')
    const [required, setRequired] = useState(false)
    const [error, setError] = useState('')
    const [busy, setBusy] = useState(false)

    // ---------- load ----------
    const load = useCallback(() => {
        return Promise.all([
            categoryApi.getAttributes(category.id),
            attributeApi.getAll({ page: 1, limit: 100 }),
        ]).then(([l, a]) => {
            setLinked(l.data ?? l)
            setAll(a.data)
        }).catch((err) => setError(err.message))
    }, [category])

    useEffect(() => { load() }, [load])

    // only attributes not linked yet
    const available = all.filter((a) => !linked.some((l) => l.id === a.id))

    // ---------- link ----------
    async function handleLink() {
        if (attributeId === '') return setError('Choose an attribute.')
        setBusy(true)
        try {
            await categoryApi.linkAttribute(category.id, { attribute_id: attributeId, required })
            setAttributeId(''); setRequired(false); setError('')
            await load()
        } catch (err) {
            setError(err.message)
        } finally {
            setBusy(false)
        }
    }

    // ---------- unlink ----------
    async function handleUnlink(id) {
        setBusy(true)
        try {
            await categoryApi.unlinkAttribute(category.id, id)
            setError('')
            await load()
        } catch (err) {
            setError(err.message)
        } finally {
            setBusy(false)
        }
    }

    return (
        <Dialog title={`${category.name} attributes`} onClose={onClose}>
            <div className="flex flex-col gap-4 pt-2">
                <FormError message={error} />
                {linked.length === 0
                    ? <p>No attributes linked yet.</p>
                    : (
                        <div className="flex flex-wrap gap-2">
                            {linked.map((a) => (
                                <RemovableChip
                                    key={a.id}
                                    label={a.required ? `${a.name} (required)` : a.name}
                                    primary={a.required}
                                    onRemove={() => handleUnlink(a.id)}
                                    disabled={busy}
                                />
                            ))}
                        </div>
                    )}

                <SelectField label="Add attribute" value={attributeId} onChange={setAttributeId} options={available} />
                <label className="flex cursor-pointer items-center">
                    <input
                        className="m-3 size-[18px] cursor-pointer appearance-none rounded-xs border-2 border-muted checked:appearance-auto checked:accent-primary"
                        type="checkbox"
                        checked={required}
                        onChange={(e) => setRequired(e.target.checked)}
                    />
                    Required for every variant
                </label>
                <button className="btn btn-primary" onClick={handleLink} disabled={busy}>Link attribute</button>
            </div>
        </Dialog>
    )
}
