const mongoose = require('mongoose');

const stopSchema = new mongoose.Schema({
  stopName: String,
  location: { lat: Number, lng: Number },
  scheduledArrivalTime: String,
  order: Number
}, { _id: false });

const busRouteSchema = new mongoose.Schema({
  busNumber: { type: String, required: true },
  routeName: { type: String },
  operator: { type: String, required: true },
  type: { type: String, required: true },
  capacity: { type: Number },
  boardingStation: { type: String },
  destinationStation: { type: String },
  departureTime: { type: String },
  arrivalTime: { type: String },
  duration: { type: String },
  price: { type: Number },
  seatsAvailable: { type: Number },
  status: { type: String, default: 'SCHED' },
  crowdStatus: { type: String, default: 'EMPTY' },
  gpsTier: { type: String, default: 'Hardware' },
  etaMinutes: { type: String, default: '--' },
  stops: [stopSchema],
  currentLocation: { lat: Number, lng: Number }
}, { timestamps: true });

// Auto-delete user-created (Crowdsourced) buses 1 hour (3600s) after their last update
busRouteSchema.index(
  { updatedAt: 1 }, 
  { expireAfterSeconds: 3600, partialFilterExpression: { gpsTier: 'Crowdsourced (User)' } }
);

module.exports = mongoose.model('BusRoute', busRouteSchema);