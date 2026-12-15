import { FormDialog } from './Dialog.jsx'

export default function ConfirmDialog({ title, message, onConfirm, onClose, confirmLabel = 'Delete' }) {
    return (
        <FormDialog title={title} submitLabel={confirmLabel} onClose={onClose} onSave={onConfirm} danger>
            <p className="leading-6 wrap-anywhere text-muted">{message}</p>
        </FormDialog>
    )
}
