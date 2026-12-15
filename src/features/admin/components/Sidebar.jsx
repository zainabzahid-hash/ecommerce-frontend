import { ShoppingBag } from 'lucide-react'

export default function Sidebar({ screens, current, compact }) {
    return (
        <aside className={`fixed inset-x-0 bottom-0 z-20 bg-[#103e35] text-white md:sticky md:top-0 md:h-screen md:shrink-0 ${compact ? 'md:w-20' : 'md:w-60'}`}>
            <div className="mx-5 hidden h-20 items-center gap-3 border-b border-white/10 md:flex">
                <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#b8edd4] text-[#103e35]">
                    <ShoppingBag size={23} />
                </div>
                {!compact && <>
                    <span className="font-serif text-[27px] font-bold tracking-tight">Shop</span>
                    <span className="mt-1 rounded-md border border-white/15 px-2 py-0.5 text-xs text-[#cfede1]">Admin</span>
                </>}
            </div>
            {!compact && <p className="mt-9 mb-3 hidden px-7 text-[11px] font-bold tracking-[0.15em] text-[#91b6aa] uppercase md:block">Catalogue</p>}
            <nav aria-label="Admin" className={`grid grid-cols-4 gap-1 p-2 pb-[max(8px,env(safe-area-inset-bottom))] md:grid-cols-1 md:gap-1.5 md:px-4 md:py-0 ${compact ? 'md:mt-8' : ''}`}>
                {screens.map(({ href, label, icon: Icon }) => (
                    <a key={href} href={href} title={label} aria-label={label} aria-current={current.href === href ? 'page' : undefined}
                        className={`flex flex-col items-center gap-1.5 rounded-xl py-2 text-[11px] font-medium text-[#d3e6e0] transition hover:bg-white/10 aria-[current=page]:bg-[#c6f2dc] aria-[current=page]:font-semibold aria-[current=page]:text-[#103e35] md:flex-row md:gap-3 md:py-3 md:text-sm ${compact ? 'md:justify-center' : 'md:px-4'}`}>
                        <Icon size={19} />
                        <span className={compact ? 'md:hidden' : ''}>{label}</span>
                    </a>
                ))}
            </nav>
        </aside>
    )
}
