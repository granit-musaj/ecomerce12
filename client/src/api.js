import axios from 'axios';

// Prefer relative API so it works with CRA proxy, tunnels, and Vercel rewrites.
const API_BASE = process.env.REACT_APP_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (name, email, password, confirmPassword) =>
    api.post('/auth/register', { name, email, password, confirmPassword }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  getMe: () => api.get('/auth/me'),
};

export const productsAPI = {
  getAll: (params = {}) =>
    api.get('/products', { params }),
  getById: (id) =>
    api.get(`/products/${id}`),
  getByCategory: (category) =>
    api.get(`/products/category/${category}`),
};

export const cartAPI = {
  getCart: () =>
    api.get('/cart'),
  addItem: (productId, quantity) =>
    api.post('/cart', { productId, quantity }),
  updateItem: (productId, quantity) =>
    api.put(`/cart/${productId}`, { quantity }),
  removeItem: (productId) =>
    api.delete(`/cart/${productId}`),
  clearCart: () =>
    api.delete('/cart'),
};

export const ordersAPI = {
  create: (orderData) =>
    api.post('/orders', orderData),
  getMyOrders: () =>
    api.get('/orders'),
  getById: (orderId) =>
    api.get(`/orders/${orderId}`),
  updateStatus: (orderId, status) =>
    api.put(`/orders/${orderId}/status`, { status }),
};

export default api;
