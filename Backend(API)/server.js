const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const server = http.createServer(app);

// Initialize Socket.IO with CORS
const io = new Server(server, {
  cors: {
    origin: '*', 
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});

// Attach 'io' to the Express app instance so it can be used inside controllers
app.set('socketio', io);

// Middleware
app.use(cors());
app.use(express.json());
const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Socket.IO real-time connection listeners
io.on('connection', (socket) => {
  console.log(`⚡ Client Connected: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`🔥 Client Disconnected: ${socket.id}`);
  });
});

// MongoDB Connection
const MONGO_URI = 'mongodb://127.0.0.1:27017/BusTrackDB';

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully to BusTrackDB'))
  .catch((err) => console.log('❌ MongoDB Connection Failed:', err));

// Mount Routes (Mapped EXACTLY to your Route folder screenshot)
app.use('/api/admin', require('./Route/adminRoutes'));
app.use('/api/bookings', require('./Route/bookingRoutes'));
app.use('/api/routes', require('./Route/busRoutes')); 
app.use('/api/contact', require('./Route/contactRoutes'));

// Both Passenger Routes
app.use('/api/passenger-request', require('./Route/passengerRequestRoutes')); // New Socket.IO broadcast requests
app.use('/api/passenger', require('./Route/passengerRoute')); // Your existing passenger logic

app.use('/api/private-booking', require('./Route/privateBookingRoute'));
app.use('/api/staff-registration', require('./Route/staffRegRoutes'));
app.use('/api/staff', require('./Route/staffRoutes'));
app.use('/api/user-dashboard', require('./Route/userDashboardRoutes'));
app.use('/api/user/profile', require('./Route/userProfileRoutes'));
app.use('/api/user-registration', require('./Route/userRegRoutes'));
app.use('/api/user', require('./Route/userRoutes'));
app.use('/api/wallet', require('./Route/walletRoutes'));
app.use('/api/admin', require('./Route/adminRoutes'));
app.use('/api/admin-auth', require('./Route/adminAuthRoutes')); 
app.use('/api/user', require('./Route/userRoutes'));
app.use('/api/user-tickets', require('./Route/userTicketRoutes'));
app.use('/api/ai', require('./Route/aiRoutes')); // Local Gemma AI Routes

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server with Socket.IO running on port ${PORT}`));