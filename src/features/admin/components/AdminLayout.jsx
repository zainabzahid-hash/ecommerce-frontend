import { useState } from 'react'
import { ChevronRight, PanelLeft, RefreshCw } from 'lucide-react'
import Sidebar from './Sidebar.jsx'

export default function AdminLayout({ screens, current, onRefresh, children }) {
    const [compact, setCompact] = useState(false)
    return (
        <div className="admin flex min-h-screen bg-[#f6f8f7] text-ink">
            <Sidebar screens={screens} current={current} compact={compact} />
            <div className="min-w-0 flex-1">
                <header className="flex h-16 items-center gap-3 border-b border-divider bg-white px-4 md:px-8">
                    <button className="icon-btn hidden md:flex" onClick={() => setCompact(!compact)} aria-label="Toggle sidebar" aria-expanded={!compact}>
                        <PanelLeft />
                    </button>
                    <div className="hidden h-5 border-l border-divider md:mr-2 md:block" />
                    <div className="flex items-center gap-2 text-sm">
                        <span className="text-muted">Catalogue</span>
                        <ChevronRight size={15} className="text-[#96a49d]" />
                        <span className="font-semibold">{current.label}</span>
                    </div>
                    <button className="btn ml-auto text-muted" onClick={onRefresh} aria-label="Refresh page">
                        <RefreshCw size={16} /><span className="hidden sm:block">Refresh</span>
                    </button>
                </header>
                <main className="mx-auto max-w-[1380px] px-4 pt-7 pb-28 sm:px-7 md:p-9 lg:p-11">{children}</main>
            </div>
        </div>
    )
}
