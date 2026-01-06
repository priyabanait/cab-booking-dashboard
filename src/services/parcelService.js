import api from './api';

export const parcelService = {
  // Get all parcel services
  getAllParcelServices: async () => {
    return await api.get('/parcel-services');
  },

  // Get parcel service by ID
  getParcelService: async (id) => {
    return await api.get(`/parcel-services/${id}`);
  },

  // Create parcel service
  createParcelService: async (data) => {
    return await api.post('/parcel-services', data);
  },

  // Update parcel service
  updateParcelService: async (id, data) => {
    return await api.put(`/parcel-services/${id}`, data);
  },

  // Delete parcel service
  deleteParcelService: async (id) => {
    return await api.delete(`/parcel-services/${id}`);
  }
};
