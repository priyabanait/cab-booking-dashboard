import { useState, useEffect } from 'react';
import { parcelService } from '../../services/parcelService';
import { Package, Truck, Clock, DollarSign } from 'lucide-react';

export default function ParcelServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      setLoading(true);
      const response = await parcelService.getAllParcelServices();
      setServices(response.data || []);
    } catch (err) {
      setError('Failed to load parcel services');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Parcel Services</h1>
        <p className="text-gray-600">Browse our parcel delivery options</p>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {services.length === 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Parcel Services Available</h3>
          <p className="text-gray-600">Check back later for available services.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service._id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Package className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
                    <p className="text-sm text-gray-500">{service.type}</p>
                  </div>
                </div>
                {service.isActive && (
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded">
                    Active
                  </span>
                )}
              </div>

              <p className="text-gray-600 text-sm mb-4">{service.description}</p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between py-2 border-b">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">Base Price</span>
                  </div>
                  <span className="font-semibold text-gray-900">₹{service.basePrice}</span>
                </div>

                <div className="flex items-center justify-between py-2 border-b">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-600">Per KM</span>
                  </div>
                  <span className="font-semibold text-gray-900">₹{service.pricePerKm}</span>
                </div>

                {service.pricePerKg && (
                  <div className="flex items-center justify-between py-2 border-b">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">Per KG</span>
                    </div>
                    <span className="font-semibold text-gray-900">₹{service.pricePerKg}</span>
                  </div>
                )}

                {service.deliveryTime && (
                  <div className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">Delivery Time</span>
                    </div>
                    <span className="font-semibold text-blue-600">{service.deliveryTime}</span>
                  </div>
                )}
              </div>

              {service.features && service.features.length > 0 && (
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">Features</h4>
                  <ul className="space-y-1">
                    {service.features.map((feature, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="text-green-600 mt-1">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {service.maxWeight && (
                <div className="text-sm text-gray-600 mb-4">
                  <span className="font-medium">Max Weight:</span> {service.maxWeight} kg
                </div>
              )}

              {service.maxDistance && (
                <div className="text-sm text-gray-600 mb-4">
                  <span className="font-medium">Max Distance:</span> {service.maxDistance} km
                </div>
              )}

              <a
                href="/delivery-services"
                className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center font-semibold py-3 px-4 rounded-lg transition"
              >
                Book Now
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
