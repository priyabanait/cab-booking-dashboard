import { useState, useEffect } from 'react';
import { deliveryService } from '../../services/deliveryService';
import { deliveryOrderService } from '../../services/deliveryOrderService';
import { Package, MapPin, Truck } from 'lucide-react';

export default function DeliveryServices() {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [orderData, setOrderData] = useState({
    serviceType: '',
    pickup: {
      address: '',
      contactName: '',
      contactPhone: ''
    },
    delivery: {
      address: '',
      contactName: '',
      contactPhone: ''
    },
    packageDetails: {
      weight: '',
      dimensions: '',
      description: '',
      value: ''
    }
  });

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const response = await deliveryService.getAllServices();
      setServices(response.data || []);
    } catch (err) {
      console.error('Failed to load services:', err);
    }
  };

  const handleInputChange = (e, section, field) => {
    const { value } = e.target;
    
    if (section) {
      setOrderData(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value
        }
      }));
    } else {
      setOrderData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setOrderData(prev => ({
      ...prev,
      serviceType: service.name
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await deliveryOrderService.createOrder(orderData);
      setSuccess('Delivery order created successfully!');
      
      // Reset form
      setOrderData({
        serviceType: '',
        pickup: { address: '', contactName: '', contactPhone: '' },
        delivery: { address: '', contactName: '', contactPhone: '' },
        packageDetails: { weight: '', dimensions: '', description: '', value: '' }
      });
      setSelectedService(null);
    } catch (err) {
      setError(err.message || 'Failed to create delivery order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Delivery Services</h1>
        <p className="text-gray-600">Book package delivery and courier services</p>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg">
          {success}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Service Selection */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Service</h3>
            <div className="space-y-3">
              {services.map((service) => (
                <div
                  key={service._id}
                  onClick={() => handleServiceSelect(service)}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition ${
                    selectedService?._id === service._id
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Package className="w-6 h-6 text-blue-600 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900">{service.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{service.description}</p>
                      <div className="mt-3 space-y-1">
                        <p className="text-xs text-gray-500">
                          Base: <span className="font-medium text-gray-700">₹{service.basePrice}</span>
                        </p>
                        <p className="text-xs text-gray-500">
                          Per km: <span className="font-medium text-gray-700">₹{service.pricePerKm}</span>
                        </p>
                        {service.estimatedDelivery && (
                          <p className="text-xs text-blue-600 font-medium">
                            {service.estimatedDelivery}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 space-y-6">
            {/* Pickup Details */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-green-600" />
                Pickup Details
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pickup Address *
                  </label>
                  <input
                    type="text"
                    value={orderData.pickup.address}
                    onChange={(e) => handleInputChange(e, 'pickup', 'address')}
                    placeholder="Enter pickup address"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    value={orderData.pickup.contactName}
                    onChange={(e) => handleInputChange(e, 'pickup', 'contactName')}
                    placeholder="Contact person name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Phone *
                  </label>
                  <input
                    type="tel"
                    value={orderData.pickup.contactPhone}
                    onChange={(e) => handleInputChange(e, 'pickup', 'contactPhone')}
                    placeholder="9876543210"
                    required
                    maxLength="10"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Delivery Details */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-red-600" />
                Delivery Details
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Delivery Address *
                  </label>
                  <input
                    type="text"
                    value={orderData.delivery.address}
                    onChange={(e) => handleInputChange(e, 'delivery', 'address')}
                    placeholder="Enter delivery address"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    value={orderData.delivery.contactName}
                    onChange={(e) => handleInputChange(e, 'delivery', 'contactName')}
                    placeholder="Recipient name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Phone *
                  </label>
                  <input
                    type="tel"
                    value={orderData.delivery.contactPhone}
                    onChange={(e) => handleInputChange(e, 'delivery', 'contactPhone')}
                    placeholder="9876543210"
                    required
                    maxLength="10"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Package Details */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Package className="w-5 h-5 text-blue-600" />
                Package Details
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Weight (kg) *
                  </label>
                  <input
                    type="number"
                    value={orderData.packageDetails.weight}
                    onChange={(e) => handleInputChange(e, 'packageDetails', 'weight')}
                    placeholder="Package weight"
                    required
                    min="0"
                    step="0.1"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dimensions
                  </label>
                  <input
                    type="text"
                    value={orderData.packageDetails.dimensions}
                    onChange={(e) => handleInputChange(e, 'packageDetails', 'dimensions')}
                    placeholder="L x W x H (cm)"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={orderData.packageDetails.description}
                    onChange={(e) => handleInputChange(e, 'packageDetails', 'description')}
                    placeholder="Package description"
                    required
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Package Value (₹)
                  </label>
                  <input
                    type="number"
                    value={orderData.packageDetails.value}
                    onChange={(e) => handleInputChange(e, 'packageDetails', 'value')}
                    placeholder="Declared value"
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !selectedService}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating Order...' : 'Create Delivery Order'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
