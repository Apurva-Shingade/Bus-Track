const mongoose = require('mongoose');

const busRouteSchema = new mongoose.Schema({
  busNumber: { type: String, required: true },
  operator: { type: String, required: true }, // e.g., 'MSRTC', 'Neeta'
  type: { type: String, required: true }, // e.g., 'AC Sleeper'
  boardingStation: { type: String, required: true },
  destinationStation: { type: String, required: true },
  departureTime: { type: String, required: true },
  arrivalTime: { type: String, required: true },
  duration: { type: String },
  price: { type: Number, required: true },
  seatsAvailable: { type: Number },
  status: { type: String, enum: ['LIVE', 'SCHED', 'Offline'], default: 'SCHED' },
  crowdStatus: { type: String, enum: ['EMPTY', 'MODERATE', 'FULL'], default: 'EMPTY' },
  gpsTier: { type: String, default: 'Hardware' }, // Tier 1, Tier 2, etc.
  eta: { type: String, default: '--' }
}, { timestamps: true });

module.exports = mongoose.model('BusRoute', busRouteSchema);