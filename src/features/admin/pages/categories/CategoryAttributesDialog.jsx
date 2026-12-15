import { useCallback, useEffect, useState } from 'react'
import {
    Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, MenuItem,
    Alert, Stack, Chip, Typography, FormControlLabel, Checkbox,
} from '@mui/material'
import { categoryApi } from '../../api/categoryApi.js'
import { attributeApi } from '../../api/attributeApi.js'

// links attributes to ONE category (variants of its products can only use these)
export default function CategoryAttributesDialog({ open, category, onClose }) {
    const [linked, setLinked] = useState([])   // attributes already on this category
    const [all, setAll] = useState([])         // every active attribute
    const [attributeId, setAttributeId] = useState('')
    const [required, setRequired] = useState(false)
    const [error, setError] = useState('')
    const [busy, setBusy] = useState(false)

    // ---------- load ----------
    const load = useCallback(async () => {
        if (!category) return
        try {
            const [l, a] = await Promise.all([
                categoryApi.getAttributes(category.id),
                attributeApi.getAll({ page: 1, limit: 100 }),
            ])
            setLinked(l.data ?? l)
            setAll(a.data)
        } catch (err) {
            setError(err.message)
        }
    }, [category])

    useEffect(() => {
        if (open) { setAttributeId(''); setRequired(false); setError(''); load() }
    }, [open, load])

    if (!category) return null

    // only attributes not linked yet
    const available = all.filter((a) => !linked.some((l) => l.id === a.id))

    // ---------- link ----------
    async function handleLink() {
        if (attributeId === '') return setError('Choose an attribute.')
        setBusy(true)
        try {
            await categoryApi.linkAttribute(category.id, { attribute_id: attributeId, required })
            setAttributeId(''); setRequired(false); setError('')
            await load()
        } catch (err) {
            setError(err.message)
        } finally {
            setBusy(false)
        }
    }

    // ---------- unlink ----------
    async function handleUnlink(id) {
        setBusy(true)
        try {
            await categoryApi.unlinkAttribute(category.id, id)
            setError('')
            await load()
        } catch (err) {
            setError(err.message)
        } finally {
            setBusy(false)
        }
    }

    return (
        <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
            <DialogTitle>{category.name} attributes</DialogTitle>
            <DialogContent>
                <Stack spacing={2} sx={{ pt: 1 }}>
                    {error && <Alert severity="error">{error}</Alert>}

                    {/* ---------- linked ---------- */}
                    {linked.length === 0
                        ? <Typography color="text.secondary">No attributes linked yet.</Typography>
                        : (
                            <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                                {linked.map((a) => (
                                    <Chip
                                        key={a.id}
                                        label={a.required ? `${a.name} (required)` : a.name}
                                        color={a.required ? 'primary' : 'default'}
                                        onDelete={() => handleUnlink(a.id)}
                                        disabled={busy}
                                    />
                                ))}
                            </Stack>
                        )}

                    {/* ---------- link a new one ---------- */}
                    <TextField select size="small" label="Add attribute" value={attributeId} onChange={(e) => setAttributeId(e.target.value)}>
                        {available.map((a) => <MenuItem key={a.id} value={a.id}>{a.name}</MenuItem>)}
                    </TextField>
                    <FormControlLabel
                        control={<Checkbox checked={required} onChange={(e) => setRequired(e.target.checked)} />}
                        label="Required for every variant"
                    />
                    <Button variant="contained" onClick={handleLink} disabled={busy}>Link attribute</Button>
                </Stack>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2 }}>
                <Button onClick={onClose}>Done</Button>
            </DialogActions>
        </Dialog>
    )
}