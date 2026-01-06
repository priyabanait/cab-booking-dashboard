import { Link } from 'react-router-dom';
import { Car, Package, Truck, CreditCard, Calendar, MapPin } from 'lucide-react';

export default function UserDashboard() {
  const quickActions = [
    {
      title: 'Book a Cab',
      description: 'Schedule a ride now',
      icon: Car,
      link: '/book-cab',
      color: 'bg-blue-500'
    },
    {
      title: 'My Rides',
      description: 'View scheduled rides',
      icon: Calendar,
      link: '/my-rides',
      color: 'bg-green-500'
    },
    {
      title: 'Delivery Services',
      description: 'Book package delivery',
      icon: Truck,
      link: '/delivery-services',
      color: 'bg-purple-500'
    },
    {
      title: 'My Deliveries',
      description: 'Track your orders',
      icon: Package,
      link: '/my-deliveries',
      color: 'bg-orange-500'
    },
    {
      title: 'Parcel Services',
      description: 'View parcel options',
      icon: MapPin,
      link: '/parcel-services',
      color: 'bg-pink-500'
    },
    {
      title: 'Payments',
      description: 'Payment history',
      icon: CreditCard,
      link: '/payments',
      color: 'bg-indigo-500'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Quick access to all services</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.title}
              to={action.link}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition group"
            >
              <div className="flex items-start gap-4">
                <div className={`${action.color} p-3 rounded-lg group-hover:scale-110 transition`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {action.title}
                  </h3>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Stats</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <Car className="w-8 h-8 text-blue-600" />
              <h3 className="text-sm font-medium text-gray-600">Total Rides</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">0</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <Package className="w-8 h-8 text-green-600" />
              <h3 className="text-sm font-medium text-gray-600">Deliveries</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">0</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <CreditCard className="w-8 h-8 text-purple-600" />
              <h3 className="text-sm font-medium text-gray-600">Total Spent</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">₹0</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="w-8 h-8 text-orange-600" />
              <h3 className="text-sm font-medium text-gray-600">Pending</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}
