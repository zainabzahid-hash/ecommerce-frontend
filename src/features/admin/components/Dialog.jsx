import { useId, useLayoutEffect, useRef } from 'react'
import { LoaderCircle, X } from 'lucide-react'
import { FormError } from './Feedback.jsx'
import { useAction } from '../hooks/useCatalogue.js'

export default function Dialog({ title, onClose, actions, children, busy, wide }) {
    const ref = useRef(null)
    const titleId = useId()
    useLayoutEffect(() => {
        const dialog = ref.current
        dialog.showModal()
        dialog.querySelector('[data-autofocus]')?.focus()
        return () => dialog.close()
    }, [])

    return (
        <dialog ref={ref} aria-labelledby={titleId} className={wide ? 'max-w-2xl' : 'max-w-lg'}
            onCancel={(e) => { e.preventDefault(); if (!busy) onClose() }}
            onClick={(e) => { if (!busy && e.target === e.currentTarget) onClose() }}>
            <header className="flex items-center justify-between gap-3 border-b border-divider px-5 py-4">
                <h2 id={titleId} className="min-w-0 text-lg font-semibold wrap-anywhere">{title}</h2>
                <button className="icon-btn" disabled={busy} onClick={onClose} aria-label="Close dialog"><X /></button>
            </header>
            <div className="min-h-0 overflow-y-auto p-5">{children}</div>
            <footer className="flex flex-wrap items-center justify-end gap-2 border-t border-divider px-5 py-4">
                {actions ?? <button className="btn btn-primary" disabled={busy} onClick={onClose}>Done</button>}
            </footer>
        </dialog>
    )
}

export function FormDialog({ title, onClose, onSave, submitLabel, children, wide, danger, disabled }) {
    const id = useId()
    const { run, busy, error } = useAction()
    return (
        <Dialog title={title} onClose={onClose} busy={busy} wide={wide} actions={<>
            <button disabled={busy} className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button className={`btn ${danger ? 'btn-danger' : 'btn-primary'}`} type="submit" form={id} disabled={busy || disabled}>
                {busy && <LoaderCircle className="animate-spin" />}{submitLabel}
            </button>
        </>}>
            <form id={id} onSubmit={(e) => { e.preventDefault(); run(onSave) }}>
                <fieldset className="form-stack min-w-0" disabled={busy}>
                    {children}
                    <FormError message={error} />
                </fieldset>
            </form>
        </Dialog>
    )
}
