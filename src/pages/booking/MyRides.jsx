import { useState, useEffect } from 'react';
import { scheduledRideService } from '../../services/scheduledRideService';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/Table';
import { Calendar, MapPin, Clock, DollarSign, X, Trash2, Eye } from 'lucide-react';

export default function MyRides() {
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedRide, setSelectedRide] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    loadRides();
  }, []);

  const loadRides = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await scheduledRideService.getAllScheduledRides();
      setRides(response.data || []);
    } catch (err) {
      setError('Failed to load rides');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelRide = async (rideId) => {
    if (!confirm('Are you sure you want to cancel this ride?')) return;

    try {
      await scheduledRideService.cancelScheduledRide(rideId);
      loadRides(); // Reload rides
      alert('Ride cancelled successfully!');
    } catch (err) {
      alert('Failed to cancel ride');
      console.error(err);
    }
  };

  const handleViewDetails = (ride) => {
    setSelectedRide(ride);
    setShowDetailsModal(true);
  };

  const getStatusColor = (status) => {
    const colors = {
      scheduled: 'bg-blue-100 text-blue-800',
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      in_progress: 'bg-green-100 text-green-800',
      completed: 'bg-gray-100 text-gray-800',
      cancelled: 'bg-red-100 text-red-800',
      no_show: 'bg-orange-100 text-orange-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const formatDateTime = (date) => {
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className=" mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">All Scheduled Rides</h1>
        <p className="text-gray-600">View and manage all scheduled cab rides</p>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {rides.length === 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Rides Scheduled</h3>
          <p className="text-gray-600 mb-6">You haven't scheduled any rides yet.</p>
          <a
            href="/book-cab"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
          >
            Book a Ride
          </a>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">
              Total Rides: {rides.length}
            </h2>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pickup Location</TableHead>
                <TableHead>Dropoff Location</TableHead>
                <TableHead>Pickup Time</TableHead>
                <TableHead>Drop Time</TableHead>
                <TableHead>Vehicle Type</TableHead>
                <TableHead>Distance</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Fare</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rides.map((ride) => (
                <TableRow key={ride._id} className="hover:bg-gray-50">
                  <TableCell className="font-medium text-gray-900">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                      <span className="line-clamp-2">{ride.pickup?.address}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-700">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-red-600 mt-1 flex-shrink-0" />
                      <span className="line-clamp-2">{ride.dropoff?.address}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-700">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-green-600" />
                      {formatDateTime(ride.pickupTime || ride.scheduledTime)}
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-700">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-red-600" />
                      {ride.dropTime ? formatDateTime(ride.dropTime) : 'N/A'}
                    </div>
                  </TableCell>
                  <TableCell className="text-gray-700 capitalize">
                    {ride.vehicleType}
                  </TableCell>
                  <TableCell className="text-gray-700">
                    {ride.distance ? `${ride.distance} km` : 'N/A'}
                  </TableCell>
                  <TableCell className="text-gray-700">
                    {ride.estimatedDuration ? `${ride.estimatedDuration} mins` : 'N/A'}
                  </TableCell>
                  <TableCell className="text-gray-700 font-semibold">
                    ₹{ride.fareEstimate || ride.fare || 'N/A'}
                  </TableCell>
                  <TableCell>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(ride.status)}`}>
                      {ride.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleViewDetails(ride)}
                        className="px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors flex items-center gap-1"
                        title="View Details"
                      >
                        <Eye className="w-3 h-3" />
                        View
                      </button>
                      {ride.status === 'scheduled' && (
                        <button
                          onClick={() => handleCancelRide(ride._id)}
                          className="px-2 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700 transition-colors flex items-center gap-1"
                          title="Cancel Ride"
                        >
                          <X className="w-3 h-3" />
                          Cancel
                        </button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Details Modal */}
      {showDetailsModal && selectedRide && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Ride Details</h2>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Status Badge */}
                <div>
                  <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(selectedRide.status)}`}>
                    {selectedRide.status}
                  </span>
                </div>

                {/* Locations */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="border rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Pickup Location</p>
                        <p className="font-medium text-gray-900">{selectedRide.pickup?.address}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          Coordinates: {selectedRide.pickup?.coordinates?.[1]}, {selectedRide.pickup?.coordinates?.[0]}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-red-600 mt-1 flex-shrink-0" />
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Dropoff Location</p>
                        <p className="font-medium text-gray-900">{selectedRide.dropoff?.address}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          Coordinates: {selectedRide.dropoff?.coordinates?.[1]}, {selectedRide.dropoff?.coordinates?.[0]}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Ride Information */}
                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3">Ride Information</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500">Pickup Time</p>
                      <p className="font-medium text-gray-900">{formatDateTime(selectedRide.pickupTime || selectedRide.scheduledTime)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Estimated Drop Time</p>
                      <p className="font-medium text-gray-900">{selectedRide.dropTime ? formatDateTime(selectedRide.dropTime) : 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Vehicle Type</p>
                      <p className="font-medium text-gray-900 capitalize">{selectedRide.vehicleType}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Distance</p>
                      <p className="font-medium text-gray-900">{selectedRide.distance ? `${selectedRide.distance} km` : 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Estimated Duration</p>
                      <p className="font-medium text-gray-900">{selectedRide.estimatedDuration ? `${selectedRide.estimatedDuration} minutes` : 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Fare Estimate</p>
                      <p className="font-medium text-gray-900">₹{selectedRide.fareEstimate || selectedRide.fare || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Booking Date</p>
                      <p className="font-medium text-gray-900">{formatDateTime(selectedRide.createdAt)}</p>
                    </div>
                  </div>
                </div>

                {/* Driver Information */}
                {selectedRide.driver && (
                  <div className="border rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 mb-3">Driver Information</h3>
                    <p className="text-gray-700">
                      <span className="font-medium">Name:</span> {selectedRide.driver.name || 'Not assigned yet'}
                    </p>
                  </div>
                )}

                {/* Notes */}
                {selectedRide.notes && (
                  <div className="border rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">Notes</h3>
                    <p className="text-gray-700">{selectedRide.notes}</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3 pt-4 border-t">
                  <button
                    onClick={() => setShowDetailsModal(false)}
                    className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                  >
                    Close
                  </button>
                  {selectedRide.status === 'scheduled' && (
                    <button
                      onClick={() => {
                        handleCancelRide(selectedRide._id);
                        setShowDetailsModal(false);
                      }}
                      className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                    >
                      Cancel Ride
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
