import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const productAPI = {
  getAll: (category, search) => {
    let url = '/products';
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (search) params.append('search', search);
    if (params.toString()) url += '?' + params.toString();
    return api.get(url);
  },
  getById: (id) => api.get(`/products/${id}`),
  add: (productData) => api.post('/products/add', productData),
  update: (id, productData) => api.put(`/products/${id}`, productData),
  delete: (id) => api.delete(`/products/${id}`),
  getLowStock: () => api.get('/products/low-stock'),
  getCategories: () => api.get('/products/categories'),
  sell: (id, quantity) => api.post(`/products/${id}/sell`, { quantity })
};

export const saleAPI = {
  getAll: () => api.get('/sales'),
  getReport: () => api.get('/sales/report'),
  getStats: () => api.get('/sales/stats'),
  getByDateRange: (startDate, endDate) =>
    api.post('/sales/date-range', { startDate, endDate })
};

export default api;
