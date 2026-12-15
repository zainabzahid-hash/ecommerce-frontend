import { useEffect } from 'react'

function StatusIcon({ success }) {
    return (
        <svg className="mt-[7px] mr-3 size-[22px] shrink-0 fill-current opacity-90" viewBox="0 0 24 24" aria-hidden="true">
            {success
                ? <path d="M12 2a10 10 0 1 0 10 10h-2a8 8 0 1 1-4.5-7.2L17 3.3A10 10 0 0 0 12 2Zm9 2-10 10-4-4-1.4 1.4 5.4 5.4L22.4 5.4Z" />
                : <path fillRule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20Zm0 2a8 8 0 1 1 0 16 8 8 0 1 1 0-16Zm-1 3h2v6h-2zm0 8h2v2h-2z" />}
        </svg>
    )
}

export function FormError({ message }) {
    if (!message) return null
    return (
        <div role="alert" className="flex rounded-lg bg-[#fefcfb] px-4 py-1.5 text-sm leading-[1.43] text-danger">
            <StatusIcon />
            <span className="py-2 text-[#635a59]">{message}</span>
        </div>
    )
}

export function Toast({ toast, setToast }) {
    useEffect(() => {
        if (!toast) return
        const timer = setTimeout(() => setToast(null), 3500)
        function dismiss(event) {
            if (event.key === 'Escape') setToast(null)
        }
        document.addEventListener('keydown', dismiss)
        return () => {
            clearTimeout(timer)
            document.removeEventListener('keydown', dismiss)
        }
    }, [toast, setToast])

    if (!toast) return null
    const success = toast.severity === 'success'
    return (
        <div className="fixed right-2 bottom-2 left-2 z-20 flex justify-center sm:right-auto sm:bottom-6 sm:left-6">
            <div role="alert" className={`flex items-start rounded-lg px-4 py-1.5 text-sm leading-[1.43] font-medium text-white ${success ? 'bg-[#2e7d32]' : 'bg-danger'}`}>
                <StatusIcon success={success} />
                <span className="py-2">{toast.message}</span>
                <button aria-label="Close" className="mt-1 -mr-2 ml-4 cursor-pointer rounded-full p-[5px] hover:bg-black/4" onClick={() => setToast(null)}>
                    <svg className="size-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M19 6.4 17.6 5 12 10.6 6.4 5 5 6.4l5.6 5.6L5 17.6 6.4 19l5.6-5.6 5.6 5.6 1.4-1.4-5.6-5.6Z" />
                    </svg>
                </button>
            </div>
        </div>
    )
}
