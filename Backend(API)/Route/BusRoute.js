const mongoose = require('mongoose');

const stopSchema = new mongoose.Schema({
  stopName: { type: String, required: true },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  scheduledArrivalTime: { type: String },
  order: { type: Number, required: true }
});

const busRouteSchema = new mongoose.Schema({
  busNumber: { type: String, required: true, unique: true },
  routeId: { type: String, required: true },
  routeName: { type: String, required: true }, // e.g., "Khamgaon -> Buldhana"
  operator: { type: String, enum: ['Govt', 'Private'], required: true },
  type: { type: String, default: 'Ordinary' },
  capacity: { type: Number, default: 52 },
  currentLocation: {
    lat: { type: Number, default: 20.5312 },
    lng: { type: Number, default: 76.5623 }
  },
  gpsTier: { 
    type: String, 
    enum: ['Tier 1 (Staff)', 'Tier 2 (Crowd)', 'Hardware'], 
    default: 'Tier 1 (Staff)' 
  },
  crowdStatus: { 
    type: String, 
    enum: ['Empty', 'Moderate', 'Full'], 
    default: 'Moderate' 
  },
  etaMinutes: { type: String, default: '6 min' },
  status: { type: String, enum: ['Active', 'Offline'], default: 'Active' },
  stops: [stopSchema]
}, { timestamps: true });

module.exports = mongoose.model('BusRoute', busRouteSchema);