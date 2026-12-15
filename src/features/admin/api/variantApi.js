import api from '../../../services/apiClient.js'

export const variantApi = {
    getAll: (productId) => api.get('/variants', { params: { product_id: productId || undefined } }),
    getById: (id) => api.get(`/variants/${id}`),
    create: (data) => api.post('/variants', data),
    update: (id, data) => api.patch(`/variants/${id}`, data),
    remove: (id) => api.delete(`/variants/${id}`),
}
