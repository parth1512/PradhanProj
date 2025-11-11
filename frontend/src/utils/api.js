import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log API requests (especially for SOS)
    if (config.url.includes('/sos')) {
      console.log('🌐 [API] Making SOS request:', {
        method: config.method.toUpperCase(),
        url: config.url,
        baseURL: config.baseURL,
        hasToken: !!token
      });
    }
    
    return config;
  },
  (error) => {
    console.error('❌ [API] Request error:', error);
    return Promise.reject(error);
  }
);

// Log API responses
api.interceptors.response.use(
  (response) => {
    if (response.config.url.includes('/sos')) {
      console.log('🌐 [API] SOS response received:', {
        status: response.status,
        statusText: response.statusText,
        data: response.data
      });
    }
    return response;
  },
  (error) => {
    if (error.config?.url?.includes('/sos')) {
      console.error('❌ [API] SOS response error:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        message: error.message,
        data: error.response?.data
      });
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (userData) => api.post('/auth/login', userData),
  getMe: () => api.get('/auth/me')
};

// Contacts API
export const contactsAPI = {
  getAll: () => api.get('/contacts'),
  create: (contactData) => api.post('/contacts', contactData),
  update: (id, contactData) => api.put(`/contacts/${id}`, contactData),
  delete: (id) => api.delete(`/contacts/${id}`)
};

// SOS API
export const sosAPI = {
  sendSOS: (locationData) => api.post('/sos', locationData),
  testSOS: (locationData) => api.post('/sos/test', locationData)
};

export default api;

