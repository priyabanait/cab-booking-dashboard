import api from './api';

export const deliveryOrderService = {
  // Create delivery order
  createOrder: async (data) => {
    return await api.post('/delivery-orders', data);
  },

  // Get my orders
  getMyOrders: async () => {
    return await api.get('/delivery-orders');
  },

  // Get all orders (Admin)
  getAllOrders: async () => {
    return await api.get('/delivery-orders/all');
  },

  // Get order by ID
  getOrder: async (id) => {
    return await api.get(`/delivery-orders/${id}`);
  },

  // Update order status
  updateOrderStatus: async (id, status) => {
    return await api.put(`/delivery-orders/${id}/status`, { status });
  },

  // Cancel order
  cancelOrder: async (id) => {
    return await api.put(`/delivery-orders/${id}/cancel`);
  },

  // Assign driver
  assignDriver: async (id, driverId) => {
    return await api.put(`/delivery-orders/${id}/assign-driver`, { driverId });
  }
};
