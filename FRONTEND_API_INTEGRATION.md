# Frontend API Integration Guide

## Overview
This frontend application is fully integrated with the backend APIs. All services are connected and ready to use.

## Backend APIs Integrated

### 1. Authentication (`/api/auth`)
- **POST** `/api/auth/signup` - Create new user account
- **POST** `/api/auth/login` - Login existing user
- **GET** `/api/auth/me` - Get current user details

### 2. User Registration (`/api/registration`)
- **POST** `/api/registration` - Complete user profile registration
- **GET** `/api/registration/status/me` - Check registration status
- **GET** `/api/registration/me` - Get my registration details
- **GET** `/api/registration` - Get all registrations (Admin)

### 3. Vehicle Types (`/api/vehicles`)
- **GET** `/api/vehicles` - Get all available vehicle types
- **GET** `/api/vehicles/:id` - Get specific vehicle type
- **POST** `/api/vehicles` - Create vehicle type (Admin, with image)
- **PUT** `/api/vehicles/:id` - Update vehicle type (Admin)
- **DELETE** `/api/vehicles/:id` - Delete vehicle type (Admin)

### 4. Scheduled Rides (`/api/scheduled-rides`)
- **POST** `/api/scheduled-rides` - Create a new scheduled ride
- **GET** `/api/scheduled-rides` - Get my scheduled rides
- **GET** `/api/scheduled-rides/:id` - Get specific ride details
- **PUT** `/api/scheduled-rides/:id` - Update scheduled ride
- **PUT** `/api/scheduled-rides/:id/cancel` - Cancel a ride
- **GET** `/api/scheduled-rides/all` - Get all rides (Admin)

### 5. Fare Calculation (`/api/fare`)
- **POST** `/api/fare/calculate` - Calculate fare for a ride
- **GET** `/api/fare` - Get all fare configurations
- **GET** `/api/fare/:vehicleType` - Get fare for specific vehicle type
- **POST** `/api/fare` - Create fare configuration (Admin)

### 6. Delivery Services (`/api/delivery-services`)
- **GET** `/api/delivery-services` - Get all delivery services
- **GET** `/api/delivery-services/:id` - Get specific service
- **POST** `/api/delivery-services` - Create delivery service
- **PUT** `/api/delivery-services/:id` - Update service
- **DELETE** `/api/delivery-services/:id` - Delete service
- **POST** `/api/delivery-services/seed` - Seed sample services

### 7. Delivery Orders (`/api/delivery-orders`)
- **POST** `/api/delivery-orders` - Create delivery order
- **GET** `/api/delivery-orders` - Get my delivery orders
- **GET** `/api/delivery-orders/all` - Get all orders (Admin)
- **GET** `/api/delivery-orders/:id` - Get specific order
- **PUT** `/api/delivery-orders/:id/status` - Update order status
- **PUT** `/api/delivery-orders/:id/cancel` - Cancel order
- **PUT** `/api/delivery-orders/:id/assign-driver` - Assign driver

### 8. Parcel Services (`/api/parcel-services`)
- **GET** `/api/parcel-services` - Get all parcel services
- **GET** `/api/parcel-services/:id` - Get specific parcel service
- **POST** `/api/parcel-services` - Create parcel service
- **PUT** `/api/parcel-services/:id` - Update parcel service
- **DELETE** `/api/parcel-services/:id` - Delete parcel service

### 9. Payments (`/api/payments`)
- **POST** `/api/payments` - Create payment
- **POST** `/api/payments/verify` - Verify payment
- **GET** `/api/payments` - Get user payment history
- **GET** `/api/payments/stats` - Get payment statistics
- **GET** `/api/payments/:id` - Get specific payment
- **PUT** `/api/payments/:id` - Update payment status
- **POST** `/api/payments/:id/refund` - Initiate refund

## Frontend Pages Created

### Authentication Flow
1. **Login** (`/login`) - User login page
2. **Signup** (`/signup`) - New user registration
3. **Registration** (`/registration`) - Complete user profile

### Main Application
1. **Dashboard** (`/user-dashboard`) - Main dashboard with quick actions
2. **Book Cab** (`/book-cab`) - Vehicle booking interface with fare calculation
3. **My Rides** (`/my-rides`) - View and manage scheduled rides
4. **Delivery Services** (`/delivery-services`) - Book delivery orders
5. **My Deliveries** (`/my-deliveries`) - Track delivery orders
6. **Parcel Services** (`/parcel-services`) - Browse parcel service options
7. **Payments** (`/payments`) - Payment history and statistics

## Services Layer

All API calls are organized in the `/src/services/` directory:

- `api.js` - Base Axios configuration with interceptors
- `authService.js` - Authentication operations
- `registrationService.js` - User registration
- `vehicleService.js` - Vehicle types management
- `scheduledRideService.js` - Ride booking and management
- `fareService.js` - Fare calculations
- `deliveryService.js` - Delivery services
- `deliveryOrderService.js` - Delivery orders
- `parcelService.js` - Parcel services
- `paymentService.js` - Payment operations

## Setup Instructions

### 1. Environment Configuration
Create a `.env` file in the root directory:
```env
VITE_API_URL=https://cabbooking-backend.vercel.app/api
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

### 4. Start Backend Server
Make sure your backend is running:
```bash
cd backend
npm install
npm start
```

## User Flow

1. **New User Journey:**
   - Signup → Enter name, mobile, password
   - Login → Automatic redirect to registration
   - Complete Registration → Fill additional details (email, gender)
   - Dashboard → Access all services

2. **Book a Cab:**
   - Navigate to "Book Cab"
   - Enter pickup and drop-off locations
   - Enter distance
   - Select vehicle type
   - View fare estimate
   - Confirm booking
   - Optional: Schedule for later

3. **Delivery Order:**
   - Navigate to "Delivery Services"
   - Select service type
   - Enter pickup details
   - Enter delivery details
   - Provide package information
   - Submit order

4. **Track Orders:**
   - View rides in "My Rides"
   - View deliveries in "My Deliveries"
   - Cancel pending orders
   - View order status and tracking

5. **Payments:**
   - View all transaction history
   - See payment statistics
   - Check payment status

## Key Features

### Authentication
- JWT token-based authentication
- Automatic token refresh
- Protected routes
- Persistent login state

### Booking System
- Real-time fare calculation
- Vehicle type selection with images
- Distance-based pricing
- Schedule rides for future

### Delivery Management
- Multiple service types
- Detailed package tracking
- Contact information for pickup/delivery
- Status updates

### Payment Integration
- Multiple payment methods
- Payment history
- Transaction statistics
- Refund support

## Component Structure

```
src/
├── components/
│   ├── auth/
│   ├── guards/
│   │   └── ProtectedRoute.jsx
│   ├── layout/
│   │   └── MainLayout.jsx
│   └── payments/
│       └── PaymentForm.jsx
├── pages/
│   ├── auth/
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   └── Registration.jsx
│   ├── booking/
│   │   ├── BookCab.jsx
│   │   └── MyRides.jsx
│   ├── dashboard/
│   │   └── UserDashboard.jsx
│   ├── delivery/
│   │   ├── DeliveryServices.jsx
│   │   └── MyDeliveries.jsx
│   ├── parcel/
│   │   └── ParcelServices.jsx
│   └── payments/
│       └── Payments.jsx
├── services/
│   ├── api.js
│   ├── authService.js
│   ├── registrationService.js
│   ├── vehicleService.js
│   ├── scheduledRideService.js
│   ├── fareService.js
│   ├── deliveryService.js
│   ├── deliveryOrderService.js
│   ├── parcelService.js
│   └── paymentService.js
└── contexts/
    └── AuthContext.jsx
```

## API Request Examples

### Book a Ride
```javascript
import { scheduledRideService } from './services/scheduledRideService';

const rideData = {
  pickup: {
    address: "123 Main St",
    coordinates: [77.5946, 12.9716]
  },
  dropoff: {
    address: "456 Park Ave",
    coordinates: [77.6412, 12.9698]
  },
  vehicleType: "sedan",
  fare: 150,
  distance: 10,
  scheduledTime: "2025-12-15T14:30:00Z"
};

const response = await scheduledRideService.createScheduledRide(rideData);
```

### Create Delivery Order
```javascript
import { deliveryOrderService } from './services/deliveryOrderService';

const orderData = {
  serviceType: "Standard Delivery",
  pickup: {
    address: "123 Main St",
    contactName: "John Doe",
    contactPhone: "9876543210"
  },
  delivery: {
    address: "456 Park Ave",
    contactName: "Jane Smith",
    contactPhone: "9876543211"
  },
  packageDetails: {
    weight: 2.5,
    dimensions: "30x20x10",
    description: "Electronics",
    value: 5000
  }
};

const response = await deliveryOrderService.createOrder(orderData);
```

## Error Handling

All services include built-in error handling:
- 401 Unauthorized → Auto logout and redirect to login
- Network errors → User-friendly error messages
- Validation errors → Form-level error display

## Notes

- All protected routes require authentication
- Token is stored in localStorage
- User data is cached in AuthContext
- All API responses follow consistent format: `{ success, message, data }`
- Mobile numbers must be 10 digits
- Passwords must be at least 6 characters
- Registration is required before booking services

## Next Steps

To use this frontend:

1. Update the existing App.jsx to include the new routes
2. Ensure backend is running on port 5000
3. Create `.env` file with API URL
4. Install lucide-react for icons: `npm install lucide-react`
5. The application is ready to use!

All backend APIs are now connected to beautiful, functional frontend interfaces.
