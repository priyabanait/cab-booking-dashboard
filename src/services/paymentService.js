import api from './api';

export const paymentService = {
  // Create payment
  createPayment: async (data) => {
    return await api.post('/payments', data);
  },

  // Verify payment
  verifyPayment: async (data) => {
    return await api.post('/payments/verify', data);
  },

  // Get user payments
  getUserPayments: async () => {
    return await api.get('/payments');
  },

  // Get payment by ID
  getPayment: async (id) => {
    return await api.get(`/payments/${id}`);
  },

  // Get payment stats
  getPaymentStats: async () => {
    return await api.get('/payments/stats');
  },

  // Update payment status
  updatePaymentStatus: async (id, status) => {
    return await api.put(`/payments/${id}`, { status });
  },

  // Initiate refund
  initiateRefund: async (id, data) => {
    return await api.post(`/payments/${id}/refund`, data);
  }
};
