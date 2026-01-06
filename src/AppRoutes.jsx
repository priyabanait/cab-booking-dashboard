import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/guards/ProtectedRoute';
import Layout from './components/layout/Layout';

// Auth Pages
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import Registration from './pages/auth/Registration';
import DriverLogin from './pages/auth/DriverLogin';

// Dashboard
import Dashboard from './pages/dashboard/Dashboard';
import DriverDashboard from './pages/drivers/DriverDashboard';

// Booking Pages
import BookCab from './pages/booking/BookCab';
import MyRides from './pages/booking/MyRides';

// Delivery Pages
import DeliveryServices from './pages/delivery/DeliveryServices';
import MyDeliveries from './pages/delivery/MyDeliveries';

// Parcel Pages
import ParcelServices from './pages/parcel/ParcelServices';

// Payment Pages
import Payments from './pages/payments/Payments';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/driver-login" element={<DriverLogin />} />
          <Route path="/driver-dashboard" element={<DriverDashboard />} />
          
          {/* Protected Routes */}
          <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="registration" element={<Registration />} />
            
            {/* Cab Booking */}
            <Route path="book-cab" element={<BookCab />} />
            <Route path="my-rides" element={<MyRides />} />
            
            {/* Delivery */}
            <Route path="delivery-services" element={<DeliveryServices />} />
            <Route path="my-deliveries" element={<MyDeliveries />} />
            
            {/* Parcel */}
            <Route path="parcel-services" element={<ParcelServices />} />
            
            {/* Payments */}
            <Route path="payments" element={<Payments />} />
          </Route>

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
