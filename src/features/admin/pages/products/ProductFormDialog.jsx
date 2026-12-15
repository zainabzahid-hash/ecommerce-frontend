import { useState } from 'react'
import { FormDialog } from '../../components/Dialog.jsx'
import { TextInput, PriceField, Field, ProductImage } from '../../components/Field.jsx'

export default function ProductFormDialog({ product, onClose, onSave }) {
    const [name, setName] = useState(product?.name ?? '')
    const [description, setDescription] = useState(product?.description ?? '')
    const [price, setPrice] = useState(product?.price ?? '')
    const [image, setImage] = useState(product?.image_url ?? '')

    async function save() {
        const text = description.trim()
        if (!name.trim()) throw new Error('Enter a product name.')
        if (!product && text && text.length < 3) throw new Error('Use at least three characters for the description.')
        await onSave({ name: name.trim(), price: Number(price), description: text || null, image_url: image.trim() || null })
    }

    return (
        <FormDialog title={product ? 'Edit product' : 'New product'} onClose={onClose}
            onSave={save} submitLabel={product ? 'Save changes' : 'Create product'}>
            <TextInput label="Product name" value={name} onChange={setName} maxLength={255} required data-autofocus />
            <PriceField value={price} onChange={setPrice} />
            <Field label="Description" hint={product ? undefined : `${description.length} / 500`}>
                <textarea className="control min-h-24" placeholder="Optional" value={description} maxLength={product ? undefined : 500}
                    onChange={(e) => setDescription(e.target.value)} />
            </Field>
            <div className="flex items-end gap-3">
                <div className="min-w-0 flex-1">
                    <TextInput label="Image URL" type="url" pattern="https?://.+" placeholder="https://…" value={image} onChange={setImage} maxLength={2048} />
                </div>
                {image && <ProductImage url={image} />}
            </div>
        </FormDialog>
    )
}
