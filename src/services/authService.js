import api from './api';

export const authService = {
  // Signup
  signup: async (data) => {
    const response = await api.post('/auth/signup', data);
    if (response.data?.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response;
  },

  // Login
  login: async (data) => {
    const response = await api.post('/auth/login', data);
    if (response.data?.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response;
  },

  // Get current user
  getMe: async () => {
    return await api.get('/auth/me');
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Get stored user
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Check if authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  // Get all users (admin only)
  getAllUsers: async () => {
    return await api.get('/users');
  },

  // Update user
  updateUser: async (id, data) => {
    return await api.put(`/users/${id}`, data);
  },

  // Delete user
  deleteUser: async (id) => {
    return await api.delete(`/users/${id}`);
  },

  // Driver Signup Services
  getAllDrivers: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return await api.get(`/driver-signup/all${queryString ? `?${queryString}` : ''}`);
  },

  updateDriver: async (id, data) => {
    return await api.put(`/driver-signup/${id}`, data);
  },

  deleteDriver: async (id) => {
    return await api.delete(`/driver-signup/${id}`);
  }
};
