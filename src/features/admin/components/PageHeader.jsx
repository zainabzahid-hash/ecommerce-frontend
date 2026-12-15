import { Plus } from 'lucide-react'

export default function PageHeader({ title, description, action, onCreate, children }) {
    return (
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
                <h1 className="font-serif text-[32px] leading-tight font-bold tracking-tight sm:text-4xl">{title}</h1>
                <p className="mt-1.5 text-sm text-muted sm:text-[15px]">{description}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
                {children}
                {action && <button className="btn btn-primary" onClick={onCreate}><Plus />{action}</button>}
            </div>
        </div>
    )
}
