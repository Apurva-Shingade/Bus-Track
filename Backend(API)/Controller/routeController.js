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
      let bLat = 19.9975, bLng = 73.7898; // Fallback (Nashik)
      let dLat = 18.5204, dLng = 73.8567; // Fallback (Pune)
      
      try {
        const prompt = `Provide the approximate GPS coordinates (latitude and longitude) for the bus stands in these two cities in Maharashtra, India. If there are spelling mistakes, automatically correct them to the nearest valid city name (e.g. "punee" -> "Pune", "trymabk" -> "Trimbakeshwar"). 
1) ${boarding} 
2) ${destination}. 
Return ONLY a strictly valid JSON object exactly like this, nothing else:
{"boarding": {"lat": 19.99, "lng": 73.78}, "destination": {"lat": 18.52, "lng": 73.85}}`;

        const aiRes = await axios.post('http://127.0.0.1:11434/api/generate', {
          model: 'gemma4:e2b',
          prompt: prompt,
          stream: false
        }, { timeout: 10000 });

        if (aiRes.data && aiRes.data.response) {
          // Extract JSON from potential markdown blocks
          const jsonStr = aiRes.data.response.match(/\{[\s\S]*\}/)?.[0] || aiRes.data.response;
          const parsed = JSON.parse(jsonStr);
          if (parsed.boarding && parsed.boarding.lat) {
            bLat = parseFloat(parsed.boarding.lat);
            bLng = parseFloat(parsed.boarding.lng);
          }
          if (parsed.destination && parsed.destination.lat) {
            dLat = parseFloat(parsed.destination.lat);
            dLng = parseFloat(parsed.destination.lng);
          }
        }
      } catch (err) {
        console.log("Gemma AI location generation failed or timed out. Using default fallback coordinates.", err.message);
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
    const { busNumber, lat, lng, targetStopLat, targetStopLng, status } = req.body;

    let etaMinutes = '6 min';

    // 1. Gemma AI Prediction (Try first)
    if (targetStopLat && targetStopLng) {
      try {
        const aiPrompt = `A bus is at ${lat},${lng} and needs to go to ${targetStopLat},${targetStopLng}. Based on typical Indian road conditions, give me ONLY the estimated time in minutes as a number (e.g. 15).`;
        const aiRes = await axios.post('http://127.0.0.1:11434/api/generate', {
          model: 'gemma4:e2b',
          prompt: aiPrompt,
          stream: false
        }, { timeout: 2000 });
        
        if (aiRes.data && aiRes.data.response) {
          const matched = aiRes.data.response.match(/\d+/);
          if (matched) {
            etaMinutes = `${matched[0]} min`;
          }
        }
      } catch (aiErr) {
        // 2. Fallback to OSRM API if Gemma is offline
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
      io.emit('bus_location_updated', {
        busNumber: updatedBus.busNumber,
        currentLocation: updatedBus.currentLocation,
        etaMinutes: updatedBus.etaMinutes
      });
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