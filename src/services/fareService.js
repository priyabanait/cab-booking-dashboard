import api from './api';

export const fareService = {
  // Calculate fare
  calculateFare: async (data) => {
    return await api.post('/fare/calculate', data);
  },

  // Get all fares
  getAllFares: async () => {
    return await api.get('/fare');
  },

  // Get fare by vehicle type
  getFareByVehicleType: async (vehicleType) => {
    return await api.get(`/fare/${vehicleType}`);
  },

  // Create fare (Admin)
  createFare: async (data) => {
    return await api.post('/fare', data);
  }
};
