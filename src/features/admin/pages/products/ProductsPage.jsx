import { useCallback, useState } from 'react'
import { Boxes, Upload } from 'lucide-react'
import { productApi } from '../../api/productApi.js'
import { pageInfo, priceText } from '../../api/catalogue.js'
import { useDebounced, useResource } from '../../hooks/useCatalogue.js'
import PageHeader from '../../components/PageHeader.jsx'
import ConfirmDialog from '../../components/ConfirmDialog.jsx'
import Dialog from '../../components/Dialog.jsx'
import { Toast } from '../../components/Feedback.jsx'
import { ProductImage, SearchField } from '../../components/Field.jsx'
import ProductTable from './ProductTable.jsx'
import ProductFormDialog from './ProductFormDialog.jsx'
import ImportDialog from './ImportDialog.jsx'

export default function ProductsPage() {
    const [page, setPage] = useState(0)
    const [limit, setLimit] = useState(10)
    const [search, setSearch] = useState('')
    const query = useDebounced(search.trim())
    const [modal, setModal] = useState(null)
    const [toast, setToast] = useState('')
    const { type, item } = modal ?? {}
    const close = () => setModal(null)
    const open = (type, item) => setModal({ type, item })

    const resource = useResource(useCallback(() =>
        productApi.getAll({ page: page + 1, limit, search: query || undefined }), [page, limit, query]))
    const rows = resource.data?.data ?? []
    const total = resource.data ? pageInfo(resource.data).total : 0

    function refresh() {
        setSearch('')
        setPage(0)
        resource.reload()
    }

    async function save(values) {
        if (item) await productApi.update(item.id, values)
        else await productApi.create(values)
        close()
        setToast(item ? 'Product updated' : 'Product created')
        if (item) resource.reload()
        else refresh()
    }

    async function remove() {
        await productApi.remove(item.id)
        close()
        setToast('Product deleted')
        if (rows.length === 1 && page) setPage(page - 1)
        else resource.reload()
    }

    return (
        <>
            <PageHeader title="Products" description="Manage product details, images and base prices."
                action="New product" onCreate={() => open('form')}>
                <button className="btn btn-outline" onClick={() => open('import')}><Upload />Import CSV</button>
            </PageHeader>
            <section className="panel overflow-hidden">
                <div className="toolbar">
                    <SearchField placeholder="Search products by name" value={search} onChange={(value) => { setSearch(value); setPage(0) }} />
                    {resource.data && <span className="ml-auto text-muted">{total} {total === 1 ? 'product' : 'products'}</span>}
                </div>
                <ProductTable rows={rows} resource={resource} open={open}
                    pagination={{ page, limit, total, onPageChange: setPage, onLimitChange: (n) => { setPage(0); setLimit(n) } }} />
            </section>
            {type === 'form' && <ProductFormDialog product={item} onClose={close} onSave={save} />}
            {type === 'import' && <ImportDialog onClose={close} onImported={refresh} />}
            {type === 'delete' && <ConfirmDialog title="Delete product?" message={`“${item.name}” and its variants will no longer appear in the catalogue.`}
                onConfirm={remove} onClose={close} />}
            {type === 'details' && (
                <Dialog title={item.name} onClose={close} actions={<>
                    <button className="btn btn-outline" onClick={() => open('form', item)}>Edit product</button>
                    <a className="btn btn-primary" href={`/admin/variants?product_id=${item.id}`}><Boxes />View variants</a>
                </>}>
                    <div className="flex items-start gap-4">
                        <ProductImage url={item.image_url} large />
                        <div className="min-w-0 space-y-2 wrap-anywhere">
                            <p className="hint">ID · {item.id}</p>
                            <strong className="block text-lg">{priceText(item.price)}</strong>
                            <p className="whitespace-pre-line text-muted">{item.description || 'No description'}</p>
                        </div>
                    </div>
                </Dialog>
            )}
            <Toast toast={toast} setToast={setToast} />
        </>
    )
}
