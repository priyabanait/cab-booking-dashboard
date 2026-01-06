import { useState, useEffect } from 'react';
import { deliveryOrderService } from '../../services/deliveryOrderService';
import { Package, MapPin, Clock, Truck, X } from 'lucide-react';

export default function MyDeliveries() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const response = await deliveryOrderService.getMyOrders();
      setOrders(response.data || []);
    } catch (err) {
      setError('Failed to load orders');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async (orderId) => {
    if (!confirm('Are you sure you want to cancel this order?')) return;

    try {
      await deliveryOrderService.cancelOrder(orderId);
      loadOrders();
    } catch (err) {
      alert('Failed to cancel order');
      console.error(err);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      picked_up: 'bg-purple-100 text-purple-800',
      in_transit: 'bg-indigo-100 text-indigo-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Delivery Orders</h1>
        <p className="text-gray-600">Track and manage your delivery orders</p>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {orders.length === 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Delivery Orders</h3>
          <p className="text-gray-600 mb-6">You haven't created any delivery orders yet.</p>
          <a
            href="/delivery-services"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
          >
            Book Delivery
          </a>
        </div>
      ) : (
        <div className="grid gap-6">
          {orders.map((order) => (
            <div key={order._id} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                    {order.status.replace('_', ' ')}
                  </span>
                  <span className="ml-3 text-sm text-gray-500">
                    Service: <span className="font-medium text-gray-700">{order.serviceType}</span>
                  </span>
                </div>
                {(order.status === 'pending' || order.status === 'confirmed') && (
                  <button
                    onClick={() => handleCancelOrder(order._id)}
                    className="text-red-600 hover:text-red-700 flex items-center gap-1 text-sm font-medium"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                )}
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {/* Pickup */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-green-600" />
                    Pickup
                  </h4>
                  <div className="space-y-1 text-sm">
                    <p className="text-gray-700">{order.pickup?.address}</p>
                    <p className="text-gray-600">{order.pickup?.contactName}</p>
                    <p className="text-gray-600">{order.pickup?.contactPhone}</p>
                  </div>
                </div>

                {/* Delivery */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-red-600" />
                    Delivery
                  </h4>
                  <div className="space-y-1 text-sm">
                    <p className="text-gray-700">{order.delivery?.address}</p>
                    <p className="text-gray-600">{order.delivery?.contactName}</p>
                    <p className="text-gray-600">{order.delivery?.contactPhone}</p>
                  </div>
                </div>

                {/* Package Details */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Package className="w-4 h-4 text-blue-600" />
                    Package
                  </h4>
                  <div className="space-y-1 text-sm">
                    <p className="text-gray-700">{order.packageDetails?.description}</p>
                    <p className="text-gray-600">Weight: {order.packageDetails?.weight} kg</p>
                    {order.packageDetails?.dimensions && (
                      <p className="text-gray-600">Dimensions: {order.packageDetails.dimensions}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="mt-4 pt-4 border-t grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Order ID</p>
                  <p className="font-mono text-gray-900">{order._id}</p>
                </div>
                {order.estimatedPrice && (
                  <div>
                    <p className="text-gray-500">Estimated Price</p>
                    <p className="font-semibold text-gray-900">₹{order.estimatedPrice}</p>
                  </div>
                )}
                {order.createdAt && (
                  <div>
                    <p className="text-gray-500">Created</p>
                    <p className="text-gray-900">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                )}
              </div>

              {order.driver && (
                <div className="mt-4 pt-4 border-t flex items-center gap-2">
                  <Truck className="w-5 h-5 text-gray-400" />
                  <p className="text-sm text-gray-600">
                    Driver: <span className="font-medium text-gray-900">{order.driver.name}</span>
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
