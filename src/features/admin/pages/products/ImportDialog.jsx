import { useState } from 'react'
import { CheckCircle2, Download, FileUp } from 'lucide-react'
import { productApi } from '../../api/productApi.js'
import Dialog, { FormDialog } from '../../components/Dialog.jsx'

const template = [
    'product_name,description,image_url,base_price,variant_price,quantity,attributes',
    'Cotton T-shirt,Soft cotton crew neck,,1500,1500,10,Size:Small|Colour:Black',
    'Cotton T-shirt,Soft cotton crew neck,,1500,1600,5,Size:Large|Colour:Black',
].join('\n')

export default function ImportDialog({ onClose, onImported }) {
    const [file, setFile] = useState(null)
    const [result, setResult] = useState(null)

    async function upload() {
        if (!file?.name.toLowerCase().endsWith('.csv')) throw new Error('Choose a CSV file.')
        if (file.name.length > 255 || file.size > 20 * 1024 * 1024) throw new Error('Use a file up to 20 MB with a name of 255 characters or fewer.')
        const lines = (await file.text()).split(/\r?\n/).filter((line) => line.trim())
        if (lines.length < 2) throw new Error('Include a header and at least one variant row.')
        if (lines.some((line) => line.split(',').length !== 7)) throw new Error('Each row needs seven columns. Remove any commas inside fields.')
        const csv = new File([file], file.name, { type: 'text/csv' })
        const response = await productApi.importCsv(csv)
        setResult(response.data)
        onImported()
    }

    if (result) return (
        <Dialog title="Import results" onClose={onClose}>
            <div className="form-stack">
                <div className="flex items-center gap-2 font-semibold text-primary"><CheckCircle2 size={19} />File processed</div>
                <p>Created {result.summary.productsCreated} products, {result.summary.variantsCreated} variants and {result.summary.attributesCreated} attributes.</p>
                {result.skipped.length > 0 && <div><strong>Existing products skipped ({result.skipped.length})</strong>
                    <p className="mt-1 text-muted">{result.skipped.join(', ')}</p></div>}
            </div>
        </Dialog>
    )

    return (
        <FormDialog title="Import products and variants" submitLabel="Import CSV" onSave={upload} onClose={onClose} disabled={!file}>
            <p className="leading-6 text-muted">Use one row per variant. Repeat the same product details for each combination. Existing products will be skipped.</p>
            <a className="link flex items-center gap-2" href={`data:text/csv;charset=utf-8,${encodeURIComponent(template)}`} download="product-template.csv">
                <Download size={17} />Download CSV template
            </a>
            <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed border-primary/45 bg-primary/5 p-7 text-primary focus-within:ring-2">
                <FileUp size={26} />
                <span className="font-semibold wrap-anywhere">{file ? file.name : 'Choose a CSV file'}</span>
                <span className="hint">CSV up to 20 MB</span>
                <input type="file" accept=".csv,text/csv" className="sr-only" onChange={(e) => setFile(e.target.files[0])} />
            </label>
            <p className="hint">Separate attributes with a vertical bar, for example Size:Large|Colour:Black. Leave commas and line breaks out of field values.</p>
        </FormDialog>
    )
}
