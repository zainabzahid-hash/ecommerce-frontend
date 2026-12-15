import { useId, useLayoutEffect, useRef } from 'react'

export default function Dialog({ title, onClose, actions, children }) {
    const ref = useRef(null)
    const titleId = useId()

    useLayoutEffect(() => {
        const dialog = ref.current
        dialog.showModal()
        const initialFocus = dialog.querySelector('[data-autofocus]') ?? dialog
        initialFocus.focus()
        return () => dialog.close()
    }, [])

    return (
        <dialog
            ref={ref}
            aria-labelledby={titleId}
            onCancel={onClose}
            onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
            className="m-auto w-[calc(100%-64px)] max-w-[444px] rounded-lg bg-white text-ink shadow-dialog outline-none backdrop:bg-[rgba(0,0,0,0.5)]"
        >
            <div className="flex max-h-[calc(100dvh-64px)] flex-col">
                <h2 id={titleId} className="px-6 py-4 text-xl leading-8 font-medium">{title}</h2>
                <div className="overflow-y-auto px-6 pb-5">{children}</div>
                <div className="flex justify-end gap-2 px-6 pt-2 pb-4">
                    {actions ?? <button className="btn" onClick={onClose}>Done</button>}
                </div>
            </div>
        </dialog>
    )
}

export function FormDialog({ title, onClose, onSubmit, saving, submitLabel, children }) {
    const formId = useId()
    return (
        <Dialog
            title={title}
            onClose={onClose}
            actions={<>
                <button className="btn" onClick={onClose}>Cancel</button>
                <button className="btn btn-primary" type="submit" form={formId} disabled={saving}>{submitLabel}</button>
            </>}
        >
            <form id={formId} className="flex flex-col gap-4 pt-2" onSubmit={onSubmit}>
                {children}
            </form>
        </Dialog>
    )
}
