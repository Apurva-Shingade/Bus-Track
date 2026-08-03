const BusRoute = require('../Model/BusRoute');
const axios = require('axios');

// @desc Search buses by Boarding & Destination Stations
// @route GET /api/routes?boarding=X&destination=Y
const getRoutes = async (req, res) => {
  try {
    const { boarding, destination } = req.query;

    // If no search parameters, return all routes
    if (!boarding || !destination) {
      const allBuses = await BusRoute.find();
      return res.status(200).json({ success: true, data: allBuses });
    }

    // Find buses that have both stops in their route
    const matchingBuses = await BusRoute.find({
      'stops.stopName': { $all: [new RegExp(boarding, 'i'), new RegExp(destination, 'i')] }
    });

    res.status(200).json({ success: true, data: matchingBuses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Admin adds a new bus route
// @route POST /api/routes
const createRoute = async (req, res) => {
  try {
    const newRoute = await BusRoute.create(req.body);
    res.status(201).json({ success: true, data: newRoute });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get Fleet Metrics & All Buses for Admin Dashboard
// @route GET /api/routes/fleet-status
const getFleetStatus = async (req, res) => {
  try {
    let buses = await BusRoute.find();

    // Fallback mock data if the database is empty so your dashboard doesn't look blank
    if (buses.length === 0) {
      buses = await BusRoute.insertMany([
        {
          busNumber: 'MH-12-AB-4521',
          routeId: 'KHM-BUL-01',
          routeName: 'Khamgaon \u2192 Buldhana',
          operator: 'Govt',
          type: 'Ordinary',
          capacity: 52,
          gpsTier: 'Tier 1 (Staff)',
          crowdStatus: 'Moderate',
          etaMinutes: '6 min',
          status: 'Active'
        },
        {
          busNumber: 'MH-12-CD-7788',
          routeId: 'AKL-WAS-02',
          routeName: 'Akola \u2192 Washim',
          operator: 'Private',
          type: 'Sleeper AC',
          capacity: 36,
          gpsTier: 'Tier 2 (Crowd)',
          crowdStatus: 'Full',
          etaMinutes: '12 min',
          status: 'Active'
        }
      ]);
    }

    res.status(200).json({ success: true, count: buses.length, data: buses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Update Live GPS location & dynamic ETA calculation
// @route POST /api/routes/update-location
const updateLiveLocation = async (req, res) => {
  try {
    const { busNumber, lat, lng, targetStopLat, targetStopLng } = req.body;

    let etaMinutes = '6 min';

    // Dynamic OSRM API Travel Time Calculation (Optional real-world integration)
    if (targetStopLat && targetStopLng) {
      try {
        const osrmRes = await axios.get(
          `https://router.project-osrm.org/route/v1/driving/${lng},${lat};${targetStopLng},${targetStopLat}?overview=false`
        );
        if (osrmRes.data.routes && osrmRes.data.routes[0]) {
          const seconds = osrmRes.data.routes[0].duration;
          etaMinutes = `${Math.ceil(seconds / 60)} min`;
        }
      } catch (err) {
        console.log('OSRM Routing API failed, using fallback ETA.');
      }
    }

    const updatedBus = await BusRoute.findOneAndUpdate(
      { busNumber },
      { 
        currentLocation: { lat, lng },
        etaMinutes,
        status: 'Active'
      },
      { new: true, upsert: true }
    );

    // Broadcast live location stream via Socket.IO to the React frontend
    const io = req.app.get('socketio');
    if (io) {
      io.emit('bus_location_updated', updatedBus);
    }

    res.status(200).json({ success: true, data: updatedBus });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getRoutes,
  createRoute,
  getFleetStatus,
  updateLiveLocation
};