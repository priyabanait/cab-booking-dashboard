import api from './api';

export const vehicleService = {
  // Get all vehicle types
  getAllVehicleTypes: async () => {
    return await api.get('/vehicles');
  },

  // Get vehicle type by ID
  getVehicleType: async (id) => {
    return await api.get(`/vehicles/${id}`);
  },

  // Create vehicle type (with image)
  createVehicleType: async (formData) => {
    return await api.post('/vehicles', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  // Update vehicle type
  updateVehicleType: async (id, formData) => {
    return await api.put(`/vehicles/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  // Delete vehicle type
  deleteVehicleType: async (id) => {
    return await api.delete(`/vehicles/${id}`);
  }
};
