import Dialog from './Dialog.jsx'

export default function ConfirmDialog({ open, title, message, confirmLabel = 'Delete', onConfirm, onClose }) {
    if (!open) return null
    return (
        <Dialog
            title={title}
            onClose={onClose}
            actions={<>
                <button className="btn" onClick={onClose}>Cancel</button>
                <button className="btn btn-danger" onClick={onConfirm}>{confirmLabel}</button>
            </>}
        >
            <p className="text-muted">{message}</p>
        </Dialog>
    )
}
