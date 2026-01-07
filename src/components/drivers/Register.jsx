import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import {
    Table,
    TableHeader,
    TableBody,
    TableRow,
    TableHead,
    TableCell
} from '../ui/Table';
import { Edit, Trash2, X } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE || 'https://cabbooking-backend.vercel.app';

const Register = () => {
    const { user } = useAuth();
    const [users, setUsers] = useState([]);
    const [loadingUsers, setLoadingUsers] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        gender: '',
        mobile: '',
        referralCode: ''
    });

        // Keep the users fetch optional (admin view)
        useEffect(() => {
            fetchUsers();
        }, [user]);

        const fetchUsers = async () => {
            setLoadingUsers(true);
            try {
                const res = await fetch(`${API_BASE}/api/registration`, {
                  method: 'GET',
                });

                if (!res.ok) {
                    setUsers([]);
                    setLoadingUsers(false);
                    return;
                }

                const data = await res.json();
                if (data && data.success && Array.isArray(data.data)) setUsers(data.data);
                else if (Array.isArray(data)) setUsers(data);
            } catch (err) {
                // silent
            } finally {
                setLoadingUsers(false);
            }
        };

    const handleEdit = (registration) => {
        setEditingUser(registration);
        setFormData({
            fullName: registration.fullName || registration.fullname || '',
            email: registration.email || '',
            gender: registration.gender || '',
            mobile: registration.mobile || '',
            referralCode: registration.referralCode || registration.referralcode || ''
        });
        setShowEditModal(true);
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`${API_BASE}/api/registration/${editingUser._id || editingUser.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            if (!res.ok) {
                const errorData = await res.json();
                toast.error(errorData.message || 'Failed to update registration');
                return;
            }

            toast.success('Registration updated successfully!');
            setShowEditModal(false);
            setEditingUser(null);
            fetchUsers();
        } catch (err) {
            toast.error('Failed to update registration');
            console.error('Error updating registration:', err);
        }
    };

    const handleDelete = async (registrationId, userName) => {
        if (!window.confirm(`Are you sure you want to delete ${userName}'s registration?`)) return;

        try {
            const res = await fetch(`${API_BASE}/api/registration/${registrationId}`, {
                method: 'DELETE',
            });

            if (!res.ok) {
                const errorData = await res.json();
                toast.error(errorData.message || 'Failed to delete registration');
                return;
            }

            toast.success('Registration deleted successfully!');
            fetchUsers();
        } catch (err) {
            toast.error('Failed to delete registration');
            console.error('Error deleting registration:', err);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // No form handlers — this view shows only the table of users

    return (
        <div className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Registrations</h2>

            <div className="bg-white p-4 rounded shadow">
                {loadingUsers ? (
                    <div>Loading users...</div>
                ) : users.length === 0 ? (
                    <div className="text-sm text-gray-500">No users to display or you may not have permission to view users.</div>
                ) : (
                    <Table className="w-full text-left text-sm">
                        <TableHeader>
                            <TableRow>
                                <TableHead>Full Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Gender</TableHead>
                                <TableHead>Mobile</TableHead>
                                <TableHead>Referral Code</TableHead>
                                <TableHead>Created At</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.map(u => (
                                <TableRow key={u._id || u.id} className="border-b hover:bg-gray-50">
                                    <TableCell>{u.fullName || u.fullname || '-'}</TableCell>
                                    <TableCell>{u.email || '-'}</TableCell>
                                    <TableCell className="capitalize">{u.gender || '-'}</TableCell>
                                    <TableCell>{u.mobile || '-'}</TableCell>
                                    <TableCell>{u.referralCode || u.referralcode || '-'}</TableCell>
                                    <TableCell>{u.createdAt ? new Date(u.createdAt).toLocaleString() : '-'}</TableCell>
                                    <TableCell>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleEdit(u)}
                                                className="px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors flex items-center gap-1"
                                                title="Edit Registration"
                                            >
                                                <Edit className="w-3 h-3" />
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(u._id || u.id, u.fullName || u.fullname)}
                                                className="px-2 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700 transition-colors flex items-center gap-1"
                                                title="Delete Registration"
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
                )}
            </div>

            {/* Edit Modal */}
            {showEditModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-gray-900">Edit Registration</h2>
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
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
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

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Gender
                                    </label>
                                    <select
                                        name="gender"
                                        value={formData.gender}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Referral Code
                                    </label>
                                    <input
                                        type="text"
                                        name="referralCode"
                                        value={formData.referralCode}
                                        onChange={handleInputChange}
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
};

export default Register;
