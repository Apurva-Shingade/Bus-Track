const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'CommuterAccount', required: true },
  bookingId: { type: String, required: true, unique: true },
  busNumber: { type: String, required: true },
  route: { type: String, required: true },
  operator: { type: String, enum: ['Govt', 'Private'], default: 'Govt' },
  seatNumber: { type: String, required: true },
  travelDate: { type: String, required: true },
  departureTime: { type: String, required: true },
  amountPaid: { type: Number, required: true },
  status: { type: String, enum: ['Confirmed', 'Completed', 'Cancelled'], default: 'Confirmed' }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);