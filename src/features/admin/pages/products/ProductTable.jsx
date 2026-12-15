import AdminTable from '../../components/AdminTable.jsx'

export default function ProductTable({ rows, categories, emptyText, onEdit, onDelete, ...pagination }) {
    const nameById = Object.fromEntries(categories.map((c) => [c.id, c.name]))

    return (
        <AdminTable
            {...pagination}
            headings={['ID', 'Name', 'Category', 'Description']}
            actionsWidth={160}
            emptyText={emptyText ?? 'No products yet. Add the first one to fill the shop.'}
        >
            {rows.map((p) => (
                <tr key={p.id}>
                    <td className="text-muted">{p.id}</td>
                    <td className="font-semibold">{p.name}</td>
                    <td>
                        {p.category_id
                            ? <span className="chip chip-primary">{nameById[p.category_id] ?? `#${p.category_id}`}</span>
                            : 'None'}
                    </td>
                    <td className="max-w-80 truncate text-muted">{p.description || '-'}</td>
                    <td className="text-right">
                        <button className="btn" onClick={() => onEdit(p)}>Edit</button>
                        <button className="btn text-danger hover:bg-danger/4" onClick={() => onDelete(p)}>Delete</button>
                    </td>
                </tr>
            ))}
        </AdminTable>
    )
}
