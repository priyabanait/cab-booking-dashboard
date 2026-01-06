import React, { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/Table';
import { authService } from '../../services/authService';

function SignupCredentials() {
  const [activeTab, setActiveTab] = useState('customer'); // 'customer' or 'driver'
  const [users, setUsers] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    isRegistered: false
  });

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    if (activeTab === 'customer') {
      await fetchUsers();
    } else {
      await fetchDrivers();
    }
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await authService.getAllUsers();
      setUsers(response.data || []);
    } catch (err) {
      setError(err.message || 'Failed to fetch users');
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDrivers = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('Fetching drivers...');
      console.log('Auth token:', localStorage.getItem('token') ? 'Present' : 'Missing');
      const response = await authService.getAllDrivers();
      console.log('Drivers response:', response);
      console.log('Drivers data:', response.data);
      console.log('Drivers array:', Array.isArray(response.data));
      setDrivers(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      const errorMsg = err.message || err.error || 'Failed to fetch drivers';
      setError(errorMsg);
      console.error('Error fetching drivers:', err);
      console.error('Error details:', JSON.stringify(err, null, 2));
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({
      fullName: user.fullName,
      mobile: user.mobile,
      isRegistered: user.isRegistered
    });
    setShowEditModal(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      if (activeTab === 'customer') {
        await authService.updateUser(editingUser._id, formData);
      } else {
        await authService.updateDriver(editingUser._id, formData);
      }
      setShowEditModal(false);
      setEditingUser(null);
      fetchData();
      alert(`${activeTab === 'customer' ? 'User' : 'Driver'} updated successfully!`);
    } catch (err) {
      alert(err.message || `Failed to update ${activeTab === 'customer' ? 'user' : 'driver'}`);
      console.error('Error updating:', err);
    }
  };

  const handleDelete = async (userId, userName) => {
    if (window.confirm(`Are you sure you want to delete ${userName}?`)) {
      try {
        if (activeTab === 'customer') {
          await authService.deleteUser(userId);
        } else {
          await authService.deleteDriver(userId);
        }
        fetchData();
        alert(`${activeTab === 'customer' ? 'User' : 'Driver'} deleted successfully!`);
      } catch (err) {
        alert(err.message || `Failed to delete ${activeTab === 'customer' ? 'user' : 'driver'}`);
        console.error('Error deleting:', err);
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Signup Credentials</h1>
        <p className="text-gray-600 mt-1">View all registered users and drivers</p>
      </div>

      {/* Tab Buttons */}
      <div className="mb-6 flex gap-4">
        <button
          onClick={() => setActiveTab('customer')}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            activeTab === 'customer'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Customer Credentials
        </button>
        <button
          onClick={() => setActiveTab('driver')}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            activeTab === 'driver'
              ? 'bg-green-600 text-white shadow-lg'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Driver Credentials
        </button>
      </div>

      {loading && (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800">
              Total {activeTab === 'customer' ? 'Users' : 'Drivers'}: {activeTab === 'customer' ? users.length : drivers.length}
            </h2>
          </div>
          
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Full Name</TableHead>
                <TableHead>Mobile</TableHead>
                
                {/* <TableHead>Registration Status</TableHead> */}
                {/* <TableHead>Registration ID</TableHead> */}
                <TableHead>Created At</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(activeTab === 'customer' ? users : drivers).length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-gray-500 py-8">
                    No {activeTab === 'customer' ? 'users' : 'drivers'} found
                  </TableCell>
                </TableRow>
              ) : (
                (activeTab === 'customer' ? users : drivers).map((user) => (
                  <TableRow key={user._id} className="hover:bg-gray-50">
                    <TableCell className="font-medium text-gray-900">
                      {user.fullName}
                    </TableCell>
                    <TableCell className="text-gray-700">
                      {user.mobile}
                    </TableCell>
                   
                   
                    <TableCell className="text-gray-600 text-sm">
                      {formatDate(user.createdAt)}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(user)}
                          className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(user._id, user.fullName)}
                          className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Edit {activeTab === 'customer' ? 'User' : 'Driver'}
            </h2>
            <form onSubmit={handleUpdate}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mobile
                  </label>
                  <input
                    type="text"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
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
                    setEditingUser(null);
                  }}
                  className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default SignupCredentials;