import React, { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/Table';
import { Edit, Trash2, X, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

const API_BASE = import.meta.env.VITE_API_BASE || 'https://cabbooking-backend.vercel.app';

export default function FaresbyAdmin() {
  const [fares, setFares] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingFare, setEditingFare] = useState(null);
  const [vehicleTypes, setVehicleTypes] = useState([]);
  const [formData, setFormData] = useState({
    vehicleType: '',
    baseFare: '',
    perKmRate: '',
    perMinuteRate: '',
    minimumFare: '',
    surgeMultiplier: '',
    isActive: true
  });

  useEffect(() => {
    fetchFares();
    fetchVehicleTypes();
  }, []);

  const fetchFares = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE}/api/fare`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch fares');
      }

      const data = await response.json();
      setFares(data.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load fares');
      console.error('Error fetching fares:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchVehicleTypes = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/vehicle-types`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch vehicle types');
      }

      const data = await response.json();
      setVehicleTypes(data.data || []);
    } catch (err) {
      console.error('Error fetching vehicle types:', err);
      // Keep empty array if API fails
      setVehicleTypes([]);
    }
  };

  const handleEdit = (fare) => {
    setEditingFare(fare);
    setFormData({
      vehicleType: fare.vehicleType || '',
      baseFare: fare.baseFare || '',
      perKmRate: fare.perKmRate || '',
      perMinuteRate: fare.perMinuteRate || '',
      minimumFare: fare.minimumFare || '',
      surgeMultiplier: fare.surgeMultiplier || '',
      isActive: fare.isActive !== undefined ? fare.isActive : true
    });
    setShowEditModal(true);
  };

  const handleCreate = () => {
    setFormData({
      vehicleType: '',
      baseFare: '',
      perKmRate: '',
      perMinuteRate: '',
      minimumFare: '',
      surgeMultiplier: '1',
      isActive: true
    });
    setShowCreateModal(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE}/api/fare/${editingFare._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        toast.error(errorData.message || 'Failed to update fare');
        return;
      }

      toast.success('Fare updated successfully!');
      setShowEditModal(false);
      setEditingFare(null);
      fetchFares();
    } catch (err) {
      toast.error('Failed to update fare');
      console.error('Error updating fare:', err);
    }
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE}/api/fare`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        toast.error(errorData.message || 'Failed to create fare');
        return;
      }

      toast.success('Fare created successfully!');
      setShowCreateModal(false);
      fetchFares();
    } catch (err) {
      toast.error('Failed to create fare');
      console.error('Error creating fare:', err);
    }
  };

  const handleDelete = async (fareId, vehicleType) => {
    if (!window.confirm(`Are you sure you want to delete ${formatVehicleType(vehicleType)} fare configuration?`)) return;

    try {
      const response = await fetch(`${API_BASE}/api/fare/${fareId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const errorData = await response.json();
        toast.error(errorData.message || 'Failed to delete fare');
        return;
      }

      toast.success('Fare deleted successfully!');
      fetchFares();
    } catch (err) {
      toast.error('Failed to delete fare');
      console.error('Error deleting fare:', err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Helper function to format vehicle type for display
  const formatVehicleType = (vehicleType) => {
    const typeMap = {
      'bike_direct': 'Bike Direct',
      'auto': 'Auto',
      'auto_priority': 'Auto Priority',
      'cab_non_ac': 'Cab Non AC',
      'cab_ac': 'Cab AC',
      'cab_ac_sedan': 'Cab AC Sedan',
      'cab_premium': 'Cab Premium',
      'cab_xl': 'Cab XL',
      'auto_pet': 'Auto Pet',
      // Legacy types
      'sedan': 'Sedan',
      'suv': 'SUV',
      'hatchback': 'Hatchback',
      'luxury': 'Luxury'
    };
    return typeMap[vehicleType] || vehicleType;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Fare Management</h1>
          <p className="text-gray-600 mt-1">Manage fare configurations for different vehicle types</p>
        </div>
        <button
          onClick={handleCreate}
          className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add New Fare
        </button>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
          {error}
        </div>
      )}

      {fares.length === 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Fare Configurations</h3>
          <p className="text-gray-600 mb-6">Start by adding a fare configuration.</p>
          <button
            onClick={handleCreate}
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition"
          >
            <Plus className="w-4 h-4" />
            Add New Fare
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">
              Total Fare Configurations: {fares.length}
            </h2>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vehicle Type</TableHead>
                <TableHead>Base Fare</TableHead>
                <TableHead>Per KM Rate</TableHead>
                <TableHead>Per Minute Rate</TableHead>
                <TableHead>Minimum Fare</TableHead>
                <TableHead>Surge Multiplier</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {fares.map((fare) => (
                <TableRow key={fare._id} className="hover:bg-gray-50">
                  <TableCell className="font-medium text-gray-900">
                    {formatVehicleType(fare.vehicleType)}
                  </TableCell>
                  <TableCell className="text-gray-700">
                    ₹{fare.baseFare}
                  </TableCell>
                  <TableCell className="text-gray-700">
                    ₹{fare.perKmRate}/km
                  </TableCell>
                  <TableCell className="text-gray-700">
                    ₹{fare.perMinuteRate}/min
                  </TableCell>
                  <TableCell className="text-gray-700">
                    ₹{fare.minimumFare}
                  </TableCell>
                  <TableCell className="text-gray-700">
                    {fare.surgeMultiplier}x
                  </TableCell>
                  <TableCell>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      fare.isActive 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {fare.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(fare)}
                        className="px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors flex items-center gap-1"
                        title="Edit Fare"
                      >
                        <Edit className="w-3 h-3" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(fare._id, fare.vehicleType)}
                        className="px-2 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700 transition-colors flex items-center gap-1"
                        title="Delete Fare"
                      >
                        <Trash2 className="w-3 h-3" />
                        Delete
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">Edit Fare Configuration</h2>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleUpdate}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Vehicle Type
                    </label>
                    <select
                      name="vehicleType"
                      value={formData.vehicleType}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Vehicle Type</option>
                      {vehicleTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Base Fare (₹)
                    </label>
                    <input
                      type="number"
                      name="baseFare"
                      value={formData.baseFare}
                      onChange={handleInputChange}
                      required
                      min="0"
                      step="0.01"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Per KM Rate (₹)
                    </label>
                    <input
                      type="number"
                      name="perKmRate"
                      value={formData.perKmRate}
                      onChange={handleInputChange}
                      required
                      min="0"
                      step="0.01"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Per Minute Rate (₹)
                    </label>
                    <input
                      type="number"
                      name="perMinuteRate"
                      value={formData.perMinuteRate}
                      onChange={handleInputChange}
                      required
                      min="0"
                      step="0.01"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Minimum Fare (₹)
                    </label>
                    <input
                      type="number"
                      name="minimumFare"
                      value={formData.minimumFare}
                      onChange={handleInputChange}
                      required
                      min="0"
                      step="0.01"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Surge Multiplier
                    </label>
                    <input
                      type="number"
                      name="surgeMultiplier"
                      value={formData.surgeMultiplier}
                      onChange={handleInputChange}
                      required
                      min="1"
                      step="0.1"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="isActive"
                      id="isActive"
                      checked={formData.isActive}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="isActive" className="ml-2 block text-sm text-gray-700">
                      Active
                    </label>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Update
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowEditModal(false);
                      setEditingFare(null);
                    }}
                    className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">Create Fare Configuration</h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleCreateSubmit}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Vehicle Type
                    </label>
                    <select
                      name="vehicleType"
                      value={formData.vehicleType}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Vehicle Type</option>
                      {vehicleTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Base Fare (₹)
                    </label>
                    <input
                      type="number"
                      name="baseFare"
                      value={formData.baseFare}
                      onChange={handleInputChange}
                      required
                      min="0"
                      step="0.01"
                      placeholder="e.g., 60"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Per KM Rate (₹)
                    </label>
                    <input
                      type="number"
                      name="perKmRate"
                      value={formData.perKmRate}
                      onChange={handleInputChange}
                      required
                      min="0"
                      step="0.01"
                      placeholder="e.g., 12"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Per Minute Rate (₹)
                    </label>
                    <input
                      type="number"
                      name="perMinuteRate"
                      value={formData.perMinuteRate}
                      onChange={handleInputChange}
                      required
                      min="0"
                      step="0.01"
                      placeholder="e.g., 2"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Minimum Fare (₹)
                    </label>
                    <input
                      type="number"
                      name="minimumFare"
                      value={formData.minimumFare}
                      onChange={handleInputChange}
                      required
                      min="0"
                      step="0.01"
                      placeholder="e.g., 50"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Surge Multiplier
                    </label>
                    <input
                      type="number"
                      name="surgeMultiplier"
                      value={formData.surgeMultiplier}
                      onChange={handleInputChange}
                      required
                      min="1"
                      step="0.1"
                      placeholder="e.g., 1"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="isActive"
                      id="isActiveCreate"
                      checked={formData.isActive}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="isActiveCreate" className="ml-2 block text-sm text-gray-700">
                      Active
                    </label>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                  >
                    Create
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
