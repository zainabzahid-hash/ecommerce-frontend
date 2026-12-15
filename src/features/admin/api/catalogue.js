import { variantApi } from './variantApi.js'

export function pageInfo(response) {
    const page = response.pagination ?? response.meta ?? {}
    return {
        total: Number(page.totalRecords ?? page.total ?? response.data.length),
        pages: Number(page.totalPages ?? 1),
    }
}

// Parent selectors and product lookups need more than the first page.
export async function collectPages(getAll, params = {}) {
    const rows = []
    let page = 1
    while (true) {
        const response = await getAll({ ...params, page, limit: 100 })
        rows.push(...response.data)
        if (!response.data.length || page >= pageInfo(response).pages) return rows
        page++
    }
}

// The list joins products and attributes, then limits joined rows before grouping.
// Details supply the actual variant price and the complete set of attributes.
export async function loadVariants(productId) {
    const result = await variantApi.getAll(productId)
    const items = result.data.flatMap((group) =>
        group.variants.map((variant) => ({ id: variant.id, product_id: group.id })))
    const rows = await Promise.all(items.map(async (item) => {
        const { data } = await variantApi.getById(item.id)
        return { ...item, ...data }
    }))
    return { rows, truncated: pageInfo(result).pages > 1 }
}

export function errorMessage(error) {
    const details = error.data?.errors?.map((item) => item.detail).filter(Boolean)
    if (details?.length) return details.join(' ')
    if (!error.status && error.message === 'Network Error') return 'Cannot reach the catalogue server. Check the connection and try again.'
    if (/column .*path.*does not exist|type "ltree" does not exist/i.test(error.message)) {
        return 'The server needs category path support before it can create categories.'
    }
    if (/attribute_values|category_attributes|is_active|variant_id.*null|uuid.*integer/i.test(error.message)) {
        return 'The server does not support the attribute library for this catalogue. You can still add attributes when creating a variant.'
    }
    return error.message || 'Unable to complete this action. Please try again.'
}

export function priceText(value) {
    return Number(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
