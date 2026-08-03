const mongoose = require('mongoose');

const userTicketSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  busNumber: { type: String, required: true },
  routeName: { type: String, required: true },
  boarding: { type: String, required: true },
  destination: { type: String, required: true },
  date: { type: Date, required: true },
  seats: { type: Number, default: 1 },
  totalAmount: { type: Number, required: true },
  status: { type: String, enum: ['Upcoming', 'Completed', 'Cancelled'], default: 'Upcoming' }
}, { timestamps: true });

module.exports = mongoose.model('UserTicket', userTicketSchema);