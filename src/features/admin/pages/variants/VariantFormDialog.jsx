import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { FormDialog } from '../../components/Dialog.jsx'
import { Field, PriceField, TextInput } from '../../components/Field.jsx'

const combination = (pairs) => JSON.stringify(pairs.map((a) => [a.name.toLowerCase(), a.value.toLowerCase()]).sort())

export default function VariantFormDialog({ products, productId, variant, variants, onClose, onSave }) {
    const [selected, setSelected] = useState(variant?.product_id ?? productId)
    const product = products.find((p) => p.id === selected)
    const [price, setPrice] = useState(variant?.price ?? product?.price ?? '')
    const [quantity, setQuantity] = useState(variant?.quantity ?? '0')
    const [pairs, setPairs] = useState([{ name: '', value: '' }])
    const examples = variants.flatMap((v) => v.attributes)
    const names = [...new Set(examples.map((a) => a.name))]

    function changePair(index, field, value) {
        setPairs(pairs.map((pair, i) => i === index ? { ...pair, [field]: value } : pair))
    }

    async function save() {
        const values = { price: Number(price), quantity: Number(quantity) }
        if (variant) return onSave(values)
        const attributes = pairs.map((a) => ({ name: a.name.trim(), value: a.value.trim() }))
        if (attributes.some((a) => a.name.length < 3 || !a.value)) throw new Error('Enter a name of at least three characters and a value for every attribute.')
        if (new Set(attributes.map((a) => a.name.toLowerCase())).size !== attributes.length) throw new Error('Use each attribute name only once.')
        if (variants.some((v) => v.product_id === selected && combination(v.attributes) === combination(attributes))) {
            throw new Error('This product already has a variant with these attributes.')
        }
        await onSave({ ...values, product_id: selected, attributes })
    }

    return (
        <FormDialog title={variant ? 'Edit variant' : 'New variant'} onClose={onClose} onSave={save}
            submitLabel={variant ? 'Save changes' : 'Create variant'} disabled={!variant && !products.length}>
            {variant ? (
                <div className="space-y-2">
                    <p className="font-semibold">{product?.name ?? selected}</p>
                    <div className="flex flex-wrap gap-2">{variant.attributes.map((a) => <span key={a.name} className="chip">{a.name} · {a.value}</span>)}</div>
                    <p className="hint">Create a new variant to change the attribute combination.</p>
                </div>
            ) : (
                <Field label="Product">
                    <select className="control" value={selected} required data-autofocus
                        onChange={(e) => {
                            setSelected(e.target.value)
                            setPrice(products.find((p) => p.id === e.target.value)?.price ?? '')
                        }}>
                        <option value="">Choose a product</option>
                        {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                    {!products.length && <a className="link" href="/admin/products">Add a product first</a>}
                </Field>
            )}
            <div className="grid grid-cols-2 gap-3">
                <PriceField variant value={price} onChange={setPrice} />
                <TextInput label="Quantity" type="number" min="0" max="2147483647" step="1" required value={quantity} onChange={setQuantity} />
            </div>
            {!variant && <div className="space-y-3 border-t border-divider pt-4">
                <h3 className="font-semibold">Attributes</h3>
                <datalist id="attribute-names">{names.map((name) => <option key={name} value={name} />)}</datalist>
                {pairs.map((a, i) => (
                    <div key={i} className="flex items-end gap-2">
                        <TextInput label="Name" value={a.name} onChange={(v) => changePair(i, 'name', v)}
                            list="attribute-names" placeholder="Colour" required minLength={3} maxLength={255} />
                        <TextInput label="Value" value={a.value} onChange={(v) => changePair(i, 'value', v)}
                            list={`values-${i}`} placeholder="Blue" required maxLength={300} />
                        <datalist id={`values-${i}`}>
                            {[...new Set(examples.filter((x) => x.name === a.name).map((x) => x.value))].map((v) => <option key={v} value={v} />)}
                        </datalist>
                        {pairs.length > 1 && <button type="button" className="icon-btn icon-danger" aria-label={`Remove attribute ${i + 1}`}
                            onClick={() => setPairs(pairs.filter((_, index) => i !== index))}><X /></button>}
                    </div>
                ))}
                <button type="button" className="btn px-1 text-primary" onClick={() => setPairs([...pairs, { name: '', value: '' }])}>
                    <Plus />Add attribute
                </button>
            </div>}
        </FormDialog>
    )
}
