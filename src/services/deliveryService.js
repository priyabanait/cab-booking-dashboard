import api from './api';

export const deliveryService = {
  // Get all delivery services
  getAllServices: async () => {
    return await api.get('/delivery-services');
  },

  // Get service by ID
  getService: async (id) => {
    return await api.get(`/delivery-services/${id}`);
  },

  // Create service
  createService: async (data) => {
    return await api.post('/delivery-services', data);
  },

  // Update service
  updateService: async (id, data) => {
    return await api.put(`/delivery-services/${id}`, data);
  },

  // Delete service
  deleteService: async (id) => {
    return await api.delete(`/delivery-services/${id}`);
  },

  // Seed services
  seedServices: async () => {
    return await api.post('/delivery-services/seed');
  }
};
