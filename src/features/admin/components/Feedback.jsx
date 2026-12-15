import { useEffect } from 'react'
import { AlertCircle, CheckCircle2, X } from 'lucide-react'

export function FormError({ message, retry }) {
    if (!message) return null
    return (
        <div role="alert" className="flex items-start gap-2.5 rounded-xl bg-red-50 p-3.5 text-sm wrap-anywhere text-danger">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <div>{message}{retry && <button className="ml-2 font-semibold underline" onClick={retry}>Try again</button>}</div>
        </div>
    )
}

export function Toast({ toast, setToast }) {
    useEffect(() => {
        if (!toast) return
        const timer = setTimeout(() => setToast(''), 3500)
        return () => clearTimeout(timer)
    }, [toast, setToast])
    if (!toast) return null
    return (
        <div role="status" className="fixed right-4 bottom-24 z-30 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-xl bg-[#103e35] px-4 py-3 text-sm font-medium text-white shadow-lg md:right-8 md:bottom-8">
            <CheckCircle2 size={18} className="shrink-0 text-[#b8edd4]" />{toast}
            <button aria-label="Dismiss" className="p-1" onClick={() => setToast('')}><X size={16} /></button>
        </div>
    )
}
