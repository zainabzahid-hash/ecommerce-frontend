import AdminTable from '../../components/AdminTable.jsx'

export default function AttributeTable({ rows, onValues, onEdit, onDelete, ...pagination }) {
    return (
        <AdminTable
            {...pagination}
            headings={['Name', 'Values']}
            actionsWidth={240}
            emptyText="No attributes yet. Add one like Color or Size."
        >
            {rows.map((a) => (
                <tr key={a.id}>
                    <td className="font-semibold">{a.name}</td>
                    <td>
                        {a.options.length === 0
                            ? 'No values yet'
                            : a.options.map((o) => <span key={o.id} className="chip mr-1">{o.value}</span>)}
                    </td>
                    <td className="text-right">
                        <button className="btn" onClick={() => onValues(a)}>Values</button>
                        <button className="btn" onClick={() => onEdit(a)}>Edit</button>
                        <button className="btn text-danger hover:bg-danger/4" onClick={() => onDelete(a)}>Delete</button>
                    </td>
                </tr>
            ))}
        </AdminTable>
    )
}
