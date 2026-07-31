const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGO_URI = 'mongodb://127.0.0.1:27017/BusTrackDB';

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully to BusTrackDB'))
  .catch((err) => console.log('❌ MongoDB Connection Failed:', err));

// Mount Routes
app.use('/api/routes', require('./Route/busRoutes'));
app.use('/api/admin', require('./Route/adminRoutes'));
app.use('/api/user', require('./Route/userRoutes'));
app.use('/api/staff', require('./Route/staffRoutes'));
app.use('/api/staff-registration', require('./Route/staffRegRoutes'));
app.use('/api/user-registration', require('./Route/userRegRoutes'));
app.use('/api/contact', require('./Route/contactRoutes'));

// Upstream & Stashed Routes Combined
app.use('/api/private-booking', require('./Route/privateBookingRoute'));
app.use('/api/passenger', require('./Route/passengerRoute'));
app.use('/api/user-dashboard', require('./Route/userDashboardRoutes'));
app.use('/api/user/profile', require('./Route/userProfileRoutes'));
app.use('/api/wallet', require('./Route/walletRoutes'));
app.use('/api/bookings', require('./Route/bookingRoutes'));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));