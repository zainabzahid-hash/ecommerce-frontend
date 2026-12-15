import Sidebar from './Sidebar.jsx'

export default function AdminLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-10 flex min-h-14 items-center gap-3 border-b border-divider bg-white px-4 box-content landscape:min-h-12 sm:min-h-16 sm:px-6 sm:landscape:min-h-16">
                <p className="font-serif text-xl leading-[normal] font-bold text-primary">Shop</p>
                <span className="chip text-ink">Admin</span>
            </header>

            <div className="flex flex-1">
                <Sidebar />
                <main className="min-w-0 flex-1 p-4 md:p-8">
                    <div className="mx-auto max-w-[1100px]">{children}</div>
                </main>
            </div>
        </div>
    )
}
