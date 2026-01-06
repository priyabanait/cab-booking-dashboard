import api from './api';

export const registrationService = {
  // Register user
  register: async (data) => {
    return await api.post('/registration', data);
  },

  // Get all registrations
  getAllRegistrations: async () => {
    return await api.get('/registration');
  },

  // Get my registration status
  getMyStatus: async () => {
    return await api.get('/registration/status/me');
  },

  // Get my registration details
  getMyRegistration: async () => {
    return await api.get('/registration/me');
  },

  // Get registration by ID
  getRegistration: async (id) => {
    return await api.get(`/registration/${id}`);
  },

  // Update registration
  updateRegistration: async (id, data) => {
    return await api.put(`/registration/${id}`, data);
  },

  // Delete registration
  deleteRegistration: async (id) => {
    return await api.delete(`/registration/${id}`);
  }
};
