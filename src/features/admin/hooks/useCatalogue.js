import { useEffect, useState } from 'react'
import { errorMessage } from '../api/catalogue.js'

export function useResource(load) {
    const [revision, setRevision] = useState(0)
    const [result, setResult] = useState(null)

    useEffect(() => {
        let current = true
        load().then(
            (data) => { if (current) setResult({ load, revision, data }) },
            (err) => { if (current) setResult({ load, revision, error: errorMessage(err) }) },
        )
        return () => { current = false }
    }, [load, revision])

    const loading = result?.load !== load || result.revision !== revision
    return {
        loading,
        data: result?.load === load ? result.data : undefined,
        error: loading ? null : result.error,
        reload: () => setRevision((n) => n + 1),
    }
}

export function useAction() {
    const [busy, setBusy] = useState(false)
    const [error, setError] = useState('')
    async function run(action) {
        if (busy) return
        setBusy(true)
        setError('')
        try {
            await action()
        } catch (err) {
            setError(errorMessage(err))
        } finally {
            setBusy(false)
        }
    }
    return { run, busy, error, setError }
}

export function useDebounced(value) {
    const [settled, setSettled] = useState(value)
    useEffect(() => {
        const id = setTimeout(() => setSettled(value), 300)
        return () => clearTimeout(id)
    }, [value])
    return settled
}
