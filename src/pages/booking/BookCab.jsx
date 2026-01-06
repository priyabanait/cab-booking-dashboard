import { useState, useEffect } from 'react';
import { vehicleService } from '../../services/vehicleService';
import { fareService } from '../../services/fareService';
import { scheduledRideService } from '../../services/scheduledRideService';

export default function BookCab() {
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [fareEstimate, setFareEstimate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [bookingData, setBookingData] = useState({
    pickup: {
      address: '',
      coordinates: []
    },
    dropoff: {
      address: '',
      coordinates: []
    },
    distance: 0,
    scheduledTime: ''
  });

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    try {
      const response = await vehicleService.getAllVehicleTypes();
      setVehicles(response.data || []);
    } catch (err) {
      console.error('Failed to load vehicles:', err);
    }
  };

  const handleInputChange = (e, location) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [location]: {
        ...prev[location],
        [name]: value
      }
    }));
  };

  const handleDistanceChange = (e) => {
    const distance = parseFloat(e.target.value) || 0;
    setBookingData(prev => ({ ...prev, distance }));
    
    if (selectedVehicle && distance > 0) {
      calculateFare(selectedVehicle._id, distance);
    }
  };

  const calculateFare = async (vehicleTypeId, distance) => {
    try {
      const vehicle = vehicles.find(v => v._id === vehicleTypeId);
      const response = await fareService.calculateFare({
        vehicleType: vehicle.name.toLowerCase(),
        distance
      });
      setFareEstimate(response.data);
    } catch (err) {
      console.error('Failed to calculate fare:', err);
    }
  };

  const handleVehicleSelect = (vehicle) => {
    setSelectedVehicle(vehicle);
    if (bookingData.distance > 0) {
      calculateFare(vehicle._id, bookingData.distance);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const rideData = {
        pickup: bookingData.pickup,
        dropoff: bookingData.dropoff,
        vehicleType: selectedVehicle.name.toLowerCase(),
        fare: fareEstimate?.totalFare || 0,
        distance: bookingData.distance,
        scheduledTime: bookingData.scheduledTime || new Date().toISOString()
      };

      await scheduledRideService.createScheduledRide(rideData);
      setSuccess('Ride booked successfully!');
      
      // Reset form
      setBookingData({
        pickup: { address: '', coordinates: [] },
        dropoff: { address: '', coordinates: [] },
        distance: 0,
        scheduledTime: ''
      });
      setSelectedVehicle(null);
      setFareEstimate(null);
    } catch (err) {
      setError(err.message || 'Failed to book ride');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Book a Cab</h1>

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
        {/* Booking Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Pickup Location</h3>
                <input
                  type="text"
                  name="address"
                  value={bookingData.pickup.address}
                  onChange={(e) => handleInputChange(e, 'pickup')}
                  placeholder="Enter pickup address"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Drop-off Location</h3>
                <input
                  type="text"
                  name="address"
                  value={bookingData.dropoff.address}
                  onChange={(e) => handleInputChange(e, 'dropoff')}
                  placeholder="Enter drop-off address"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Distance (km)
                </label>
                <input
                  type="number"
                  value={bookingData.distance}
                  onChange={handleDistanceChange}
                  placeholder="Enter distance"
                  required
                  min="0"
                  step="0.1"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Schedule Time (Optional)
                </label>
                <input
                  type="datetime-local"
                  value={bookingData.scheduledTime}
                  onChange={(e) => setBookingData(prev => ({ ...prev, scheduledTime: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Vehicle Type</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {vehicles.map((vehicle) => (
                  <div
                    key={vehicle._id}
                    onClick={() => handleVehicleSelect(vehicle)}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition ${
                      selectedVehicle?._id === vehicle._id
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {vehicle.image && (
                      <img
                        src={vehicle.image}
                        alt={vehicle.name}
                        className="w-full h-32 object-cover rounded-lg mb-3"
                      />
                    )}
                    <h4 className="font-semibold text-gray-900">{vehicle.name}</h4>
                    <p className="text-sm text-gray-600">{vehicle.description}</p>
                    <p className="text-sm font-medium text-blue-600 mt-2">
                      ₹{vehicle.ratePerKm}/km
                    </p>
                    <p className="text-xs text-gray-500">Capacity: {vehicle.capacity} persons</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !selectedVehicle}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Booking...' : 'Book Now'}
            </button>
          </form>
        </div>

        {/* Fare Estimate */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Fare Estimate</h3>
            
            {fareEstimate ? (
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Base Fare</span>
                  <span className="font-medium">₹{fareEstimate.baseFare}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Distance ({bookingData.distance} km)</span>
                  <span className="font-medium">₹{fareEstimate.distanceFare}</span>
                </div>
                {fareEstimate.extraCharges > 0 && (
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">Extra Charges</span>
                    <span className="font-medium">₹{fareEstimate.extraCharges}</span>
                  </div>
                )}
                <div className="flex justify-between py-3 border-t-2 border-gray-300">
                  <span className="text-lg font-semibold text-gray-900">Total Fare</span>
                  <span className="text-lg font-bold text-blue-600">₹{fareEstimate.totalFare}</span>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">
                Select a vehicle and enter distance to see fare estimate
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
