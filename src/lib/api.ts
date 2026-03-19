import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        window.location.href = '/auth/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  login: (email: string, password: string, role: 'farmer' | 'buyer') =>
    api.post('/auth/login', { email, password, role }),
  register: (data: { email: string; password: string; name: string; role: 'farmer' | 'buyer'; location?: string; phone?: string }) =>
    api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data: any) => api.put('/auth/profile', data),
};

// Products API
export const productsApi = {
  getAll: (params?: any) => api.get('/products', { params }),
  getById: (id: string) => api.get(`/products/${id}`),
  create: (data: any) => api.post('/products', data),
  update: (id: string, data: any) => api.put(`/products/${id}`, data),
  delete: (id: string) => api.delete(`/products/${id}`),
  search: (query: string) => api.get('/products/search', { params: { q: query } }),
  getFeatured: () => api.get('/products/featured'),
  getCategories: () => api.get('/products/categories'),
};

// Orders API
export const ordersApi = {
  getAll: () => api.get('/orders'),
  getById: (id: string) => api.get(`/orders/${id}`),
  create: (data: any) => api.post('/orders', data),
  updateStatus: (id: string, status: string) => api.put(`/orders/${id}/status`, { status }),
  cancel: (id: string) => api.post(`/orders/${id}/cancel`),
};

// RFQ API
export const rfqApi = {
  create: (data: any) => api.post('/rfqs', data),
  getAll: () => api.get('/rfqs'),
  getById: (id: string) => api.get(`/rfqs/${id}`),
  respond: (id: string, data: any) => api.post(`/rfqs/${id}/respond`, data),
};

// Messages API
export const messagesApi = {
  getConversations: () => api.get('/messages/conversations'),
  getMessages: (conversationId: string) => api.get(`/messages/${conversationId}`),
  sendMessage: (conversationId: string, content: string) =>
    api.post(`/messages/${conversationId}`, { content }),
  startConversation: (userId: string, initialMessage: string) =>
    api.post('/messages/start', { userId, initialMessage }),
};

// AI API
export const aiApi = {
  getPriceSuggestion: (productData: any) => api.post('/ai/price-suggestion', productData),
  getSupplierRecommendation: (buyerId: string, requirements: any) =>
    api.post('/ai/supplier-recommendation', { buyerId, requirements }),
  getQualityGrade: (productId: string) => api.get(`/ai/quality-grade/${productId}`),
  getDemandForecast: (productCategory: string) => api.get(`/ai/demand-forecast/${productCategory}`),
};

// Blockchain API
export const blockchainApi = {
  verifyProduct: (productId: string) => api.get(`/blockchain/verify/${productId}`),
  getProductHistory: (productId: string) => api.get(`/blockchain/history/${productId}`),
  generateQRCode: (productId: string) => api.get(`/blockchain/qr/${productId}`),
};

export default api;