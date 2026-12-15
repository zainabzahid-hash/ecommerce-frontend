import AdminTable from '../../components/AdminTable.jsx'

// how deep a category sits, from its ltree path ("1.4.9" -> 2)
const depthOf = (c) => (c.path ? String(c.path).split('.').length - 1 : 0)

export default function CategoryTable({
    rows = [], parents = [], total, page, limit, loading,
    onPageChange, onLimitChange, onEdit, onDelete, onAttributes,
}) {
    const nameById = Object.fromEntries(parents.map((p) => [p.id, p.name]))

    return (
        <AdminTable
            {...pagination}
            headings={['Name', 'Parent']}
            actionsWidth={280}
            emptyText="No categories yet. Create the first one to start building the catalogue."
        >
            {rows.map((c) => (
                <tr key={c.id}>
                    <td className={depthOf(c) ? '' : 'font-semibold'} style={{ paddingLeft: 16 + depthOf(c) * 24 }}>
                        {c.name}
                    </td>
                    <td>
                        {c.parent_id
                            ? <span className="chip chip-primary">{nameById[c.parent_id] ?? `#${c.parent_id}`}</span>
                            : 'Top level'}
                    </td>
                    <td className="text-right">
                        <button className="btn" onClick={() => onAttributes(c)}>Attributes</button>
                        <button className="btn" onClick={() => onEdit(c)}>Rename</button>
                        <button className="btn text-danger hover:bg-danger/4" onClick={() => onDelete(c)}>Delete</button>
                    </td>
                </tr>
            ))}
        </AdminTable>
    )
}
