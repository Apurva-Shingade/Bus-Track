const mongoose = require('mongoose');
const BusRoute = require('./Model/BusRoute'); // Adjust path if needed

mongoose.connect('mongodb://127.0.0.1:27017/BusTrackDB').then(async () => {
  const db = mongoose.connection.db;

  const citilincRoutes = [
    {
      busNumber: 'MH-15-CT-1001',
      routeId: 'CITI-01',
      routeName: 'ABB Circle -> Nashik Road',
      operator: 'Govt',
      type: 'Ordinary',
      capacity: 52,
      gpsTier: 'Hardware',
      status: 'Active',
      stops: [
        { stopName: 'ABB Circle', location: { lat: 19.9714, lng: 73.7431 }, scheduledArrivalTime: '10:00 AM', order: 1 },
        { stopName: 'City Center Mall', location: { lat: 19.9818, lng: 73.7663 }, scheduledArrivalTime: '10:15 AM', order: 2 },
        { stopName: 'Dwarka', location: { lat: 19.9877, lng: 73.7997 }, scheduledArrivalTime: '10:30 AM', order: 3 },
        { stopName: 'Nashik Road', location: { lat: 19.9480, lng: 73.8420 }, scheduledArrivalTime: '10:50 AM', order: 4 }
      ]
    },
    {
      busNumber: 'MH-15-CT-2022',
      routeId: 'CITI-02',
      routeName: 'Nimani -> Nashik Road',
      operator: 'Govt',
      type: 'Ordinary',
      capacity: 52,
      gpsTier: 'Hardware',
      status: 'Active',
      stops: [
        { stopName: 'Nimani', location: { lat: 20.0075, lng: 73.7915 }, scheduledArrivalTime: '11:00 AM', order: 1 },
        { stopName: 'Shalimar', location: { lat: 19.9942, lng: 73.7853 }, scheduledArrivalTime: '11:10 AM', order: 2 },
        { stopName: 'Dwarka', location: { lat: 19.9877, lng: 73.7997 }, scheduledArrivalTime: '11:20 AM', order: 3 },
        { stopName: 'Nashik Road', location: { lat: 19.9480, lng: 73.8420 }, scheduledArrivalTime: '11:45 AM', order: 4 }
      ]
    }
  ];

  for (const route of citilincRoutes) {
    // Upsert to avoid duplicates if run multiple times
    await BusRoute.findOneAndUpdate(
      { routeName: route.routeName },
      { $set: route },
      { upsert: true, new: true }
    );
  }
  
  console.log('Seeded Citilinc Routes!');
  process.exit(0);
}).catch(console.error);
