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

module.exports = mongoose.model('BusRoute', busRouteSchema);