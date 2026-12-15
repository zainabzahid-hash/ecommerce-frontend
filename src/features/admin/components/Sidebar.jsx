// add a line here for every new admin screen
const items = [
    { label: 'Categories', href: '/admin' },
    { label: 'Products', href: '/admin/products' },
    { label: 'Attributes', href: '/admin/attributes' },
]

export default function Sidebar() {
    const current = window.location.pathname.replace(/\/$/, '') || '/'

    return (
        <nav aria-label="Admin" className="hidden w-[220px] shrink-0 box-content border-r border-divider bg-white p-3 md:block">
            {items.map(({ label, href }) => (
                <a
                    key={href}
                    href={href}
                    aria-current={current === href ? 'page' : undefined}
                    className="block rounded-2xl px-4 py-3 transition-colors hover:bg-black/4 aria-[current=page]:bg-primary-light aria-[current=page]:text-primary"
                >
                    {label}
                </a>
            ))}
        </nav>
    )
}
