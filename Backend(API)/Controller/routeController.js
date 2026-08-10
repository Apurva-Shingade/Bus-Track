const BusRoute = require('../Model/BusRoute');
const axios = require('axios');

// @desc Search buses by Boarding & Destination Stations
// @route GET /api/routes?boarding=X&destination=Y
const getRoutes = async (req, res) => {
  try {
    const { boarding, destination, operator } = req.query;

    // Seed mock data if DB is empty to ensure we have Private and Govt buses for demonstration
    const count = await BusRoute.countDocuments();
    if (count === 0) {
      await BusRoute.insertMany([
        {
          busNumber: 'MH-12-AB-4521',
          routeId: 'KHM-SHE-01',
          routeName: 'Khamgaon → Shegaon',
          operator: 'Govt',
          type: 'Ordinary',
          capacity: 52,
          stops: [
            { stopName: 'Khamgaon', location: { lat: 20.7002, lng: 76.5623 }, scheduledArrivalTime: '10:00 AM', order: 1 },
            { stopName: 'Shegaon', location: { lat: 20.7951, lng: 76.6926 }, scheduledArrivalTime: '10:45 AM', order: 2 }
          ]
        },
        {
          busNumber: 'MH-12-CD-7788',
          routeId: 'KHM-SHE-02',
          routeName: 'Khamgaon → Shegaon',
          operator: 'Private',
          type: 'Sleeper AC',
          capacity: 36,
          stops: [
            { stopName: 'Khamgaon', location: { lat: 20.7002, lng: 76.5623 }, scheduledArrivalTime: '10:15 AM', order: 1 },
            { stopName: 'Shegaon', location: { lat: 20.7951, lng: 76.6926 }, scheduledArrivalTime: '10:50 AM', order: 2 }
          ]
        }
      ]);
    }

    // If no search parameters, return all routes
    if (!boarding || !destination) {
      const allBuses = await BusRoute.find();
      return res.status(200).json({ success: true, data: allBuses });
    }

    // Build query for matching buses
    const query = {
      $or: [
        { 'stops.stopName': { $all: [new RegExp(boarding, 'i'), new RegExp(destination, 'i')] } },
        { 
          $and: [
            { routeName: new RegExp(boarding, 'i') },
            { routeName: new RegExp(destination, 'i') }
          ]
        }
      ]
    };
    if (operator && operator !== 'All') {
      query.operator = operator;
    }

    let matchingBuses = await BusRoute.find(query);

    // [DEMO FEATURE] If no buses match the search, dynamically create one so the user can test the UI!
    if (matchingBuses.length === 0 && boarding && destination) {
      try {
        const getCoords = async (city) => {
          const res = await axios.get(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)}`, {
            headers: { 'User-Agent': 'BusTrackApp/1.0' },
            timeout: 5000
          });
          if (res.data && res.data.length > 0) {
            return { lat: parseFloat(res.data[0].lat), lng: parseFloat(res.data[0].lon) };
          }
          return null;
        };

        const bCoords = await getCoords(boarding);
        // Wait 1 second to avoid Nominatim rate limits (1 req/sec)
        await new Promise(resolve => setTimeout(resolve, 1000));
        const dCoords = await getCoords(destination);

        let bLat, bLng, dLat, dLng;
        const baseLat = 19.9975; // Nashik Center Lat
        const baseLng = 73.7898; // Nashik Center Lng

        if (!bCoords || !dCoords) {
          // Fallback to local Nashik coordinates with slight randomization 
          // so it creates a realistic local route (5-10km) rather than an inter-city highway route.
          bLat = bCoords ? bCoords.lat : baseLat + (Math.random() * 0.05 - 0.025);
          bLng = bCoords ? bCoords.lng : baseLng + (Math.random() * 0.05 - 0.025);
          dLat = dCoords ? dCoords.lat : baseLat + (Math.random() * 0.05 - 0.025);
          dLng = dCoords ? dCoords.lng : baseLng + (Math.random() * 0.05 - 0.025);
          console.log(`Using generic local Nashik coordinates for demo route: ${boarding} -> ${destination}`);
        } else {
          bLat = bCoords.lat;
          bLng = bCoords.lng;
          dLat = dCoords.lat;
          dLng = dCoords.lng;
        }

        const mockBus = await BusRoute.create({
          busNumber: `MH-15-DEMO-${Math.floor(Math.random() * 1000)}`,
          routeId: `RT-DEMO-${Math.floor(Math.random() * 1000)}`,
          routeName: `${boarding} -> ${destination}`,
          operator: operator !== 'All' ? (operator || 'Govt') : 'Govt',
          type: 'Ordinary',
          capacity: 52,
          gpsTier: 'Crowdsourced (User)',
          stops: [
            { stopName: boarding, location: { lat: bLat, lng: bLng }, scheduledArrivalTime: '10:00 AM', order: 1 },
            { stopName: destination, location: { lat: dLat, lng: dLng }, scheduledArrivalTime: '11:00 AM', order: 2 }
          ],
          status: 'Active'
        });
        matchingBuses = [mockBus];
      } catch (err) {
        console.error("Geocoding or route creation failed:", err.message);
        return res.status(500).json({ success: false, message: 'Failed to create mock route.' });
      }
    }

    // Format the response for the frontend
    const formattedBuses = matchingBuses.map(bus => {
      const busObj = bus.toObject();
      const bStop = busObj.stops.find(s => s.stopName.toLowerCase() === boarding.toLowerCase());
      const dStop = busObj.stops.find(s => s.stopName.toLowerCase() === destination.toLowerCase());

      // Mock calculation for price and duration if not available
      const price = busObj.operator === 'Govt' ? 45 : 120;
      const duration = '45 mins'; 

      return {
        ...busObj,
        boardingStation: bStop ? bStop.stopName : boarding,
        destinationStation: dStop ? dStop.stopName : destination,
        departureTime: bStop ? bStop.scheduledArrivalTime : 'N/A',
        arrivalTime: dStop ? dStop.scheduledArrivalTime : 'N/A',
        duration,
        price,
        seatsAvailable: busObj.capacity - Math.floor(Math.random() * 10)
      };
    });

    res.status(200).json({ success: true, data: formattedBuses });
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

// @desc    Update bus live location and broadcast
// @route   POST /api/routes/update-location
const updateLiveLocation = async (req, res) => {
  try {
    const { busNumber, lat, lng, status } = req.body;
    let { targetStopLat, targetStopLng } = req.body;

    // Fetch the bus to find the destination if coords are missing
    let bus = null;
    if (!targetStopLat || !targetStopLng) {
      bus = await BusRoute.findOne({ busNumber });
      if (bus && bus.stops && bus.stops.length > 0) {
        const destination = bus.stops[bus.stops.length - 1];
        if (destination && destination.location) {
          targetStopLat = destination.location.lat;
          targetStopLng = destination.location.lng;
        }
      }
    }

    let etaMinutes = bus ? bus.etaMinutes : '6 min';

    if (targetStopLat && targetStopLng && lat && lng) {
      try {
        const osrmRes = await axios.get(
          `https://router.project-osrm.org/route/v1/driving/${lng},${lat};${targetStopLng},${targetStopLat}?overview=false`
        );
        if (osrmRes.data.routes && osrmRes.data.routes[0]) {
          const seconds = osrmRes.data.routes[0].duration;
          const distance = osrmRes.data.routes[0].distance;
          const distanceKm = (distance / 1000).toFixed(1);
          
          // Mock traffic factor to match real-world Indian city bus speeds (which are ~15-20 km/h)
          // OSRM base speeds are too fast (~60 km/h), so we multiply by ~2.5x - 3.2x to match Google Maps ETA
          let trafficFactor = 2.5;
          let trafficText = "Clear";
          const rand = Math.random();
          if (rand > 0.7) { trafficFactor = 3.2; trafficText = "Heavy"; }
          else if (rand > 0.4) { trafficFactor = 2.8; trafficText = "Moderate"; }
          
          const totalMinutes = Math.ceil((seconds * trafficFactor) / 60);
          etaMinutes = `${totalMinutes} min|${distanceKm} km|${trafficText}`;
        }
      } catch (err) {
        console.log('OSRM Routing API failed, using fallback ETA.');
      }
    }

    const updateFields = {
      etaMinutes,
      status: status || 'Active'
    };
    
    if (lat && lng) {
      updateFields.currentLocation = { lat, lng };
    }

    const updatedBus = await BusRoute.findOneAndUpdate(
      { busNumber },
      updateFields,
      { new: true, upsert: true }
    );

    const io = req.app.get('socketio');
    if (io) {
      io.emit('bus_location_updated', updatedBus);
    }

    res.status(200).json({ success: true, data: updatedBus });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a bus route completely (End Journey)
// @route   DELETE /api/routes/:busNumber
const deleteRoute = async (req, res) => {
  try {
    const { busNumber } = req.params;
    
    // Delete from BusRoute collection
    await BusRoute.findOneAndDelete({ busNumber });
    
    // Optionally delete from PassengerRequest collection as well
    const PassengerRequest = require('../Model/PassengerRequest');
    await PassengerRequest.deleteMany({ busNumber });

    // Notify clients that the bus is offline/deleted
    const io = req.app.get('socketio');
    if (io) {
      io.emit('bus_offline', { busNumber });
    }

    res.status(200).json({ success: true, message: 'Route data completely removed.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getRoutes,
  createRoute,
  getFleetStatus,
  updateLiveLocation,
  deleteRoute
};