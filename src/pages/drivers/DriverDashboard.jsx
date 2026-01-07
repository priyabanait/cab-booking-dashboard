import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Car, 
  MapPin, 
  Clock, 
  DollarSign, 
  TrendingUp,
  Calendar,
  Activity,
  LogOut,
  User,
  Settings
} from 'lucide-react';
import toast from 'react-hot-toast';

const API_BASE = import.meta.env.VITE_API_BASE || 'https://cabbooking-backend.vercel.app';

export default function DriverDashboard() {
  const navigate = useNavigate();
  const [driverData, setDriverData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalRides: 0,
    todayRides: 0,
    totalEarnings: 0,
    todayEarnings: 0,
    averageRating: 0
  });

  useEffect(() => {
    // Check if driver is logged in
    const token = localStorage.getItem('driverToken');
    const storedDriverData = localStorage.getItem('driverData');

    if (!token || !storedDriverData) {
      navigate('/driver-login');
      return;
    }

    setDriverData(JSON.parse(storedDriverData));
    fetchDriverProfile(token);
  }, [navigate]);

  const fetchDriverProfile = async (token) => {
    try {
      const response = await fetch(`${API_BASE}/api/driver-signup/me`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch profile');
      }

      const data = await response.json();
      setDriverData(data.data);
      
      // TODO: Fetch real stats from backend
      setStats({
        totalRides: 0,
        todayRides: 0,
        totalEarnings: 0,
        todayEarnings: 0,
        averageRating: 0
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('driverToken');
    localStorage.removeItem('driverData');
    toast.success('Logged out successfully');
    navigate('/driver-login');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <Car className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Driver Dashboard</h1>
                <p className="text-sm text-gray-600">Welcome back, {driverData?.fullName}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Today's Rides */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-green-600">Today</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-1">{stats.todayRides}</h3>
            <p className="text-sm text-gray-600">Rides Today</p>
          </div>

          {/* Total Rides */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">All Time</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-1">{stats.totalRides}</h3>
            <p className="text-sm text-gray-600">Total Rides</p>
          </div>

          {/* Today's Earnings */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-sm font-medium text-green-600">Today</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-1">₹{stats.todayEarnings}</h3>
            <p className="text-sm text-gray-600">Earnings Today</p>
          </div>

          {/* Total Earnings */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-yellow-600" />
              </div>
              <span className="text-sm font-medium text-gray-500">All Time</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-1">₹{stats.totalEarnings}</h3>
            <p className="text-sm text-gray-600">Total Earnings</p>
          </div>
        </div>

        {/* Driver Profile Card */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <User className="w-5 h-5" />
            Profile Information
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Full Name</p>
              <p className="text-lg font-medium text-gray-900">{driverData?.fullName}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Mobile Number</p>
              <p className="text-lg font-medium text-gray-900">{driverData?.mobile}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Registration Status</p>
              <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                driverData?.isRegistered 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {driverData?.isRegistered ? 'Registered' : 'Pending Registration'}
              </span>
            </div>
            {driverData?.registrationId && (
              <div>
                <p className="text-sm text-gray-500 mb-1">Registration ID</p>
                <p className="text-lg font-medium text-gray-900">{driverData?.registrationId}</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="flex flex-col items-center justify-center p-6 border-2 border-gray-200 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition">
              <Clock className="w-8 h-8 text-blue-600 mb-2" />
              <span className="text-sm font-medium text-gray-900">Go Online</span>
            </button>
            <button className="flex flex-col items-center justify-center p-6 border-2 border-gray-200 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition">
              <MapPin className="w-8 h-8 text-blue-600 mb-2" />
              <span className="text-sm font-medium text-gray-900">View Rides</span>
            </button>
            <button className="flex flex-col items-center justify-center p-6 border-2 border-gray-200 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition">
              <DollarSign className="w-8 h-8 text-blue-600 mb-2" />
              <span className="text-sm font-medium text-gray-900">Earnings</span>
            </button>
            <button className="flex flex-col items-center justify-center p-6 border-2 border-gray-200 rounded-lg hover:border-blue-600 hover:bg-blue-50 transition">
              <User className="w-8 h-8 text-blue-600 mb-2" />
              <span className="text-sm font-medium text-gray-900">Profile</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
