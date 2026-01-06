import api from './api';

export const scheduledRideService = {
  // Create scheduled ride
  createScheduledRide: async (data) => {
    return await api.post('/scheduled-rides', data);
  },

  // Get my scheduled rides
  getMyScheduledRides: async () => {
    return await api.get('/scheduled-rides');
  },

  // Get all scheduled rides (Admin)
  getAllScheduledRides: async () => {
    return await api.get('/scheduled-rides/all');
  },

  // Get scheduled ride by ID
  getScheduledRide: async (id) => {
    return await api.get(`/scheduled-rides/${id}`);
  },

  // Update scheduled ride
  updateScheduledRide: async (id, data) => {
    return await api.put(`/scheduled-rides/${id}`, data);
  },

  // Cancel scheduled ride
  cancelScheduledRide: async (id) => {
    return await api.put(`/scheduled-rides/${id}/cancel`);
  }
};
