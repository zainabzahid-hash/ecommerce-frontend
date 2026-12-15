export default function PageHeader({ title, description, action, onCreate }) {
    return (
        <div className="mb-6 flex flex-wrap items-center gap-4">
            <div className="flex-1">
                <h1 className="font-serif text-2xl leading-[1.334] font-bold">{title}</h1>
                <p>{description}</p>
            </div>
            <button className="btn btn-primary" onClick={onCreate}>{action}</button>
        </div>
    )
}
