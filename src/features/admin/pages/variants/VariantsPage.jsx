import { useCallback, useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { productApi } from '../../api/productApi.js'
import { variantApi } from '../../api/variantApi.js'
import { collectPages, loadVariants, priceText } from '../../api/catalogue.js'
import { useResource } from '../../hooks/useCatalogue.js'
import { FormError, Toast } from '../../components/Feedback.jsx'
import { ProductImage, SearchField } from '../../components/Field.jsx'
import AdminTable from '../../components/AdminTable.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import ConfirmDialog from '../../components/ConfirmDialog.jsx'
import Dialog from '../../components/Dialog.jsx'
import VariantFormDialog from './VariantFormDialog.jsx'

const loadProducts = () => collectPages(productApi.getAll)

export default function VariantsPage() {
    const [productId, setProductId] = useState(() => new URLSearchParams(location.search).get('product_id') ?? '')
    const [search, setSearch] = useState('')
    const [stock, setStock] = useState('')
    const [modal, setModal] = useState(null)
    const [toast, setToast] = useState('')
    const products = useResource(loadProducts)
    const resource = useResource(useCallback(() => loadVariants(productId), [productId]))
    const byId = new Map(products.data?.map((p) => [p.id, p]))
    const query = search.trim().toLowerCase()
    const rows = (resource.data?.rows ?? []).filter((v) => {
        if (stock === 'in' && !v.quantity) return false
        if (stock === 'out' && v.quantity) return false
        return [byId.get(v.product_id)?.name, v.id, ...v.attributes.flatMap((a) => [a.name, a.value])]
            .some((s) => s?.toLowerCase().includes(query))
    })
    const { type, item } = modal ?? {}
    const close = () => setModal(null)
    function chooseProduct(id) {
        setProductId(id)
        const url = new URL(location.href)
        if (id) url.searchParams.set('product_id', id)
        else url.searchParams.delete('product_id')
        history.replaceState(null, '', url)
    }

    async function save(data) {
        if (item) await variantApi.update(item.id, data)
        else {
            await variantApi.create(data)
            chooseProduct(data.product_id)
            setSearch('')
            setStock('')
        }
        close()
        setToast(item ? 'Variant updated' : 'Variant created')
        resource.reload()
    }

    async function remove() {
        await variantApi.remove(item.id)
        close()
        setToast('Variant deleted')
        resource.reload()
    }

    return (
        <>
            <PageHeader title="Variants" description="Manage attribute combinations, prices and stock."
                action="New variant" onCreate={() => setModal({ type: 'form' })} />
            {products.error && <div className="mb-4"><FormError message={products.error} retry={products.reload} /></div>}
            <section className="panel overflow-hidden">
                <div className="toolbar">
                    <SearchField placeholder="Search variants" value={search} onChange={setSearch} />
                    <select aria-label="Filter by product" className="control w-auto max-w-60" value={productId} onChange={(e) => chooseProduct(e.target.value)}>
                        <option value="">All products</option>
                        {productId && !byId.has(productId) && <option value={productId}>Selected product</option>}
                        {products.data?.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                    <select aria-label="Stock status" className="control w-auto" value={stock} onChange={(e) => setStock(e.target.value)}>
                        <option value="">All stock</option><option value="in">In stock</option><option value="out">Out of stock</option>
                    </select>
                </div>
                {resource.data?.truncated && <p className="bg-amber-50 px-5 py-3 text-amber-900">The server returned a partial list. {productId ? 'Some combinations may be missing.' : 'Choose a product to narrow the results.'}</p>}
                <AdminTable resource={resource} headings={['Product', 'Attributes', 'Price', 'Stock', 'Actions']} emptyText="No matching variants.">
                    {rows.map((v) => {
                        const product = byId.get(v.product_id)
                        return (
                            <tr key={v.id}>
                                <td>
                                    <button className="flex min-w-44 items-center gap-3 text-left font-semibold wrap-anywhere hover:text-primary"
                                        onClick={() => setModal({ type: 'details', item: v })}>
                                        <ProductImage url={product?.image_url} />{product?.name ?? v.product_id}
                                    </button>
                                </td>
                                <td><div className="flex min-w-36 flex-wrap gap-1.5">
                                    {v.attributes.map((a) => <span key={a.id ?? a.name} className="chip wrap-anywhere">{a.name} · {a.value}</span>)}
                                </div></td>
                                <td className="font-semibold tabular-nums">{priceText(v.price)}</td>
                                <td><span className={`chip whitespace-nowrap ${v.quantity ? 'chip-primary' : 'bg-red-50 text-danger'}`}>
                                    {v.quantity ? `${v.quantity} in stock` : 'Out of stock'}
                                </span></td>
                                <td>
                                    <div className="actions">
                                        <button title="Edit variant" className="icon-btn" onClick={() => setModal({ type: 'form', item: v })}><Pencil /></button>
                                        <button title="Delete variant" className="icon-btn icon-danger" onClick={() => setModal({ type: 'delete', item: v })}><Trash2 /></button>
                                    </div>
                                </td>
                            </tr>
                        )
                    })}
                </AdminTable>
            </section>
            {type === 'form' && <VariantFormDialog products={products.data ?? []} productId={productId}
                variant={item} variants={resource.data?.rows ?? []} onClose={close} onSave={save} />}
            {type === 'details' && <Dialog title={byId.get(item.product_id)?.name ?? 'Variant details'} onClose={close}
                actions={<button className="btn btn-primary" onClick={() => setModal({ type: 'form', item })}>Edit variant</button>}>
                <div className="form-stack">
                    <p className="hint break-all">Variant ID · {item.id}</p>
                    <p className="font-semibold">{priceText(item.price)} · {item.quantity} in stock</p>
                    {item.attributes.map((a) => <div key={a.name} className="flex justify-between gap-3 border-t border-divider pt-3 wrap-anywhere">
                        <span className="text-muted">{a.name}</span><strong>{a.value}</strong>
                    </div>)}
                </div>
            </Dialog>}
            {type === 'delete' && <ConfirmDialog title="Delete variant?" onClose={close} onConfirm={remove}
                message={`Remove this combination from ${byId.get(item.product_id)?.name ?? 'the product'}? ${item.attributes.map((a) => a.value).join(' / ')}`} />}
            <Toast toast={toast} setToast={setToast} />
        </>
    )
}
