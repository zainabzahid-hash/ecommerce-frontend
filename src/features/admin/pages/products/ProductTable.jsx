import { Boxes, Pencil, Trash2 } from 'lucide-react'
import AdminTable from '../../components/AdminTable.jsx'
import { ProductImage } from '../../components/Field.jsx'
import { priceText } from '../../api/catalogue.js'

export default function ProductTable({ rows, resource, open, pagination }) {
    return (
        <AdminTable headings={['Product', 'Base price', 'Variants', 'Actions']} resource={resource}
            pagination={pagination} emptyText="No products found. Try another name or create a product.">
            {rows.map((p) => (
                <tr key={p.id}>
                    <td>
                        <button className="flex min-w-52 items-center gap-3 text-left" onClick={() => open('details', p)}>
                            <ProductImage url={p.image_url} />
                            <span className="min-w-0">
                                <span className="block font-semibold wrap-anywhere hover:text-primary">{p.name}</span>
                                <span className="mt-0.5 block max-w-[clamp(12rem,28vw,28rem)] truncate text-xs text-muted">{p.description || 'No description'}</span>
                            </span>
                        </button>
                    </td>
                    <td className="font-semibold tabular-nums">{priceText(p.price)}</td>
                    <td><a className="btn min-h-9 px-2 text-primary" href={`/admin/variants?product_id=${p.id}`}><Boxes />View variants</a></td>
                    <td>
                        <div className="actions">
                            <button title="Edit product" className="icon-btn" onClick={() => open('form', p)}><Pencil /></button>
                            <button title="Delete product" className="icon-btn icon-danger" onClick={() => open('delete', p)}><Trash2 /></button>
                        </div>
                    </td>
                </tr>
            ))}
        </AdminTable>
    )
}
