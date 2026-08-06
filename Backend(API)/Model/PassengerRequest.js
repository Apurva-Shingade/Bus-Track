const mongoose = require('mongoose');

const passengerRequestSchema = new mongoose.Schema({
  passengerName: { type: String, default: 'Anonymous Commuter' },
  mobile: { type: String, default: '' },
  busNumber: { type: String, required: true },
  busType: { type: String, default: 'MSRTC Ordinary' },
  operator: { type: String, enum: ['Govt', 'Private'], default: 'Govt' },
  route: { type: String, default: 'Live Route' },
  from: { type: String, default: '' },
  to: { type: String, default: '' },
  seat: { type: String, default: '2A' },
  travelMode: { type: String, enum: ['travelling', 'waiting'], default: 'travelling' },
  crowdStatus: { type: String, enum: ['Empty', 'Moderate', 'Full'], default: 'Moderate' },
  locationUpdate: { type: String, default: 'Location update submitted' },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  pointsCredited: { type: Boolean, default: false },
  userId: { type: String },
  lat: { type: Number },
  lng: { type: Number }
}, { timestamps: true });

module.exports = mongoose.model('PassengerRequest', passengerRequestSchema);    