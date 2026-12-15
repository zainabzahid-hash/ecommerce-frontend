import api from '../../../services/apiClient.js'

export const productApi = {
    getAll: (params) => api.get('/products', { params }), // { page, limit }
    getById: (id) => api.get(`/products/${id}`),
    importCsv(file) {
        const form = new FormData()
        form.append('bulkProducts', file)
        return api.post('/products/bulk', form, { headers: { 'Content-Type': 'multipart/form-data' } })
    },
    create: (data) => api.post('/products', data),
    update: (id, data) => api.patch(`/products/${id}`, data),
    remove: (id) => api.delete(`/products/${id}`),
}
