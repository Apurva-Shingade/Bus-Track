const PassengerRequest = require('../Model/PassengerRequest');
const BusRoute = require('../Model/BusRoute');
const axios = require('axios');

// @desc Submit passenger booking or GPS broadcast request
// @route POST /api/passenger-request/add
const addPassengerRequest = async (req, res) => {
  try {
    const newRequest = await PassengerRequest.create(req.body);

    // [DEMO FEATURE] Auto-create the BusRoute instantly so the passenger sees their bus on the map
    let bLat, bLng, dLat, dLng;
    let createdRoute = null;
    const baseLat = 19.9975;
    const baseLng = 73.7898;
    const fallbackCities = {
      "mumbai": { "lat": 19.054999, "lng": 72.8692035 },
      "pune": { "lat": 18.5213738, "lng": 73.8545071 },
      "nagpur": { "lat": 21.1498134, "lng": 79.0820556 },
      "nashik": { "lat": 20.0112475, "lng": 73.7902364 },
      "chhatrapati sambhajinagar": { "lat": 19.877263, "lng": 75.3390241 },
      "solapur": { "lat": 17.8499067, "lng": 75.2763203 },
      "amravati": { "lat": 21.1545412, "lng": 77.6442962 },
      "nanded": { "lat": 19.0942729, "lng": 77.4832628 },
      "kolhapur": { "lat": 16.7028412, "lng": 74.2405329 },
      "akola": { "lat": 20.7618122, "lng": 77.1921157 },
      "jalgaon": { "lat": 20.8428827, "lng": 75.5261246 },
      "latur": { "lat": 18.3553347, "lng": 76.7548997 },
      "dhule": { "lat": 21.1305215, "lng": 74.4900614 },
      "ahmednagar": { "lat": 19.092952, "lng": 74.7493451 },
      "parbhani": { "lat": 19.2901981, "lng": 76.6026443 },
      "jalna": { "lat": 19.918833, "lng": 75.8708599 },
      "bhusawal": { "lat": 20.9946183, "lng": 75.8396297 },
      "navi mumbai": { "lat": 19.0308262, "lng": 73.0198537 },
      "panvel": { "lat": 18.9895249, "lng": 73.1221935 },
      "thane": { "lat": 19.3653598, "lng": 73.3685437 },
      "kalyan": { "lat": 19.2396742, "lng": 73.1366482 },
      "bhiwandi": { "lat": 19.3025562, "lng": 73.0588072 },
      "ulhasnagar": { "lat": 19.2236329, "lng": 73.1671515 },
      "vasai": { "lat": 19.3428238, "lng": 72.805441 },
      "virar": { "lat": 19.4497996, "lng": 72.8120613 },
      "mira-bhayandar": { "lat": 19.2970316, "lng": 72.858686 },
      "malegaon": { "lat": 20.5576062, "lng": 74.5246514 },
      "buldhana": { "lat": 20.562845, "lng": 76.4086986 },
      "khamgaon": { "lat": 20.6502239, "lng": 76.5591868 },
      "shegaon": { "lat": 20.8007513, "lng": 76.6905257 },
      "washim": { "lat": 20.2874178, "lng": 77.2369655 },
      "wardha": { "lat": 20.8256231, "lng": 78.6131455 },
      "yavatmal": { "lat": 20.0638677, "lng": 78.3565663 },
      "hingoli": { "lat": 19.5431163, "lng": 77.1739432 },
      "osmanabad": { "lat": 18.2822454, "lng": 76.0588166 },
      "beed": { "lat": 18.9918442, "lng": 75.909784 },
      "nandurbar": { "lat": 21.5141622, "lng": 74.5405513 },
      "palghar": { "lat": 19.757249, "lng": 73.0931199 },
      "raigad": { "lat": 18.4928092, "lng": 73.138071 },
      "ratnagiri": { "lat": 17.2826079, "lng": 73.4569787 },
      "sindhudurg": { "lat": 16.1357193, "lng": 73.6522086 },
      "satara": { "lat": 17.6361289, "lng": 74.2982781 },
      "sangli": { "lat": 17.1726928, "lng": 74.5867654 },
      "gondia": { "lat": 21.455228, "lng": 80.1962729 },
      "gadchiroli": { "lat": 19.7590704, "lng": 80.1622807 },
      "abb circle": { "lat": 19.9934, "lng": 73.7634 },
      "cllg road": { "lat": 20.0076, "lng": 73.7601 },
      "college road": { "lat": 20.0076, "lng": 73.7601 },
      "nashik road": { "lat": 19.9482, "lng": 73.8378 },
      "nashik road railway station": { "lat": 19.9482, "lng": 73.8378 },
      "cbs": { "lat": 19.9975, "lng": 73.7898 },
      "cbs nashik": { "lat": 19.9975, "lng": 73.7898 },
      "dwarka": { "lat": 19.9914, "lng": 73.8018 }
    };
    
    if (newRequest.from && newRequest.to) {
      try {
        const getCoords = async (city) => {
          const lower = city.toLowerCase().trim();
          const cleanCity = lower.split('(')[0].trim();
          if (fallbackCities[cleanCity]) {
            return fallbackCities[cleanCity];
          }
          // Restrict search to Maharashtra using bounding box (bbox=minLon,minLat,maxLon,maxLat)
          const apiRes = await axios.get(`https://photon.komoot.io/api/?q=${encodeURIComponent(cleanCity + ', Maharashtra')}&bbox=72.6,15.6,80.9,22.0&limit=1`, {
            timeout: 5000
          });
          if (apiRes.data && apiRes.data.features && apiRes.data.features.length > 0) {
            return { 
              lat: parseFloat(apiRes.data.features[0].geometry.coordinates[1]), 
              lng: parseFloat(apiRes.data.features[0].geometry.coordinates[0]) 
            };
          }
          return null;
        };

        const bCoords = await getCoords(newRequest.from);
        const dCoords = await getCoords(newRequest.to);

        bLat = bCoords ? bCoords.lat : baseLat + (Math.random() * 0.05 - 0.025);
        bLng = bCoords ? bCoords.lng : baseLng + (Math.random() * 0.05 - 0.025);
        dLat = dCoords ? dCoords.lat : baseLat + (Math.random() * 0.05 - 0.025);
        dLng = dCoords ? dCoords.lng : baseLng + (Math.random() * 0.05 - 0.025);
      } catch (err) {
        bLat = baseLat + (Math.random() * 0.05 - 0.025);
        bLng = baseLng + (Math.random() * 0.05 - 0.025);
        dLat = baseLat + (Math.random() * 0.05 - 0.025);
        dLng = baseLng + (Math.random() * 0.05 - 0.025);
      }

      createdRoute = await BusRoute.findOneAndUpdate(
        { busNumber: newRequest.busNumber },
        {
          routeId: `RT-DEMO-${Math.floor(Math.random() * 1000)}`,
          routeName: `${newRequest.from} -> ${newRequest.to}`,
          operator: newRequest.operator || 'Govt',
          type: newRequest.busType || 'Ordinary',
          capacity: 52,
          gpsTier: 'Crowdsourced (User)',
          status: 'Active',
          crowdStatus: newRequest.crowdStatus || 'Moderate',
          currentLocation: { lat: newRequest.lat || bLat, lng: newRequest.lng || bLng },
          stops: [
            { stopName: newRequest.from, location: { lat: bLat, lng: bLng }, scheduledArrivalTime: '10:00 AM', order: 1 },
            { stopName: newRequest.to, location: { lat: dLat, lng: dLng }, scheduledArrivalTime: '11:00 AM', order: 2 }
          ]
        },
        { upsert: true, new: true }
      );
    }
    const io = req.app.get('socketio');
    const responsePayload = { ...newRequest.toObject() };
    if (createdRoute) {
      responsePayload.route = createdRoute;
    }

    if (io) {
      io.emit('new_pending_approval', responsePayload);
      if (createdRoute) {
        io.emit('bus_location_updated', createdRoute);
      }
    }

    res.status(201).json({
      success: true,
      message: 'Request submitted successfully!',
      data: responsePayload
    });
  } catch (error) {
    console.error("Add Request Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Get all pending approvals for Admin Dashboard
// @route GET /api/passenger-request/pending
const getPendingApprovals = async (req, res) => {
  try {
    const pending = await PassengerRequest.find({ status: 'Pending' }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: pending.length, data: pending });
  } catch (error) {
    console.error("Fetch Pending Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Approve a pending request
// @route PUT /api/passenger-request/approve/:id
const approveRequest = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Update the request status
    const request = await PassengerRequest.findByIdAndUpdate(
      id,
      { status: 'Approved' },
      { new: true }
    );

    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    // 2. Try to update the BusRoute
    let updatedBus = null;
    try {
      if (request.busNumber) {
        updatedBus = await BusRoute.findOne({ busNumber: request.busNumber });
        
        if (!updatedBus) {
           updatedBus = new BusRoute({
             busNumber: request.busNumber,
             routeId: `RT-${Math.floor(Math.random() * 1000)}`,
             routeName: `${request.from || 'Unknown'} -> ${request.to || 'Unknown'}`,
             operator: request.operator || 'Govt',
             type: request.busType || 'Ordinary',
             capacity: 52
           });
        }

        updatedBus.status = 'Active';
        updatedBus.crowdStatus = request.crowdStatus || 'Moderate';
        updatedBus.gpsTier = 'Crowdsourced (User)'; // Indicates a user is broadcasting
        if (request.lat && request.lng) {
          updatedBus.currentLocation = { lat: request.lat, lng: request.lng };
        }

        // If route has no stops and we have from/to, generate intermediate stops with Gemma AI
        if (updatedBus.stops.length === 0 && request.from && request.to) {
          try {
            const axios = require('axios');
            const aiPrompt = `Generate exactly 2 logical intermediate bus stops between ${request.from} and ${request.to} in Maharashtra. Return ONLY a valid JSON array of objects, with NO markdown formatting, NO backticks. Each object must have exactly these keys: "stopName" (string), "lat" (number), "lng" (number), "scheduledArrivalTime" (string like "12:00 PM").`;
            
            const aiRes = await axios.post('http://127.0.0.1:11434/api/generate', {
              model: 'gemma4:e2b',
              prompt: aiPrompt,
              stream: false
            }, { timeout: 10000 });

            let fullStops = [
              { stopName: request.from, location: { lat: request.lat || 19.9975, lng: request.lng || 73.7898 }, scheduledArrivalTime: '10:00 AM', order: 1 }
            ];

            if (aiRes.data && aiRes.data.response) {
               let jsonStr = aiRes.data.response;
               const match = jsonStr.match(/\[.*\]/s);
               if (match) {
                 jsonStr = match[0];
               }
               const generatedStops = JSON.parse(jsonStr);
               
               generatedStops.forEach((gs, idx) => {
                 fullStops.push({
                   stopName: gs.stopName,
                   location: { lat: gs.lat || 20, lng: gs.lng || 74 },
                   scheduledArrivalTime: gs.scheduledArrivalTime || '11:00 AM',
                   order: idx + 2
                 });
               });
            }

            fullStops.push({
              stopName: request.to, location: { lat: 18.5204, lng: 73.8567 }, scheduledArrivalTime: '01:00 PM', order: fullStops.length + 1
            });
            updatedBus.stops = fullStops;
          } catch (aiErr) {
            console.log('AI Stop generation failed, using fallback stops', aiErr.message);
            // Fallback
            updatedBus.stops = [
              { stopName: request.from, location: { lat: request.lat || 19.9975, lng: request.lng || 73.7898 }, scheduledArrivalTime: '10:00 AM', order: 1 },
              { stopName: request.to, location: { lat: 18.5204, lng: 73.8567 }, scheduledArrivalTime: '01:00 PM', order: 2 }
            ];
          }
        }
        await updatedBus.save();
      }
    } catch (busErr) {
      console.log("Warning: Could not update BusRoute crowd status", busErr.message);
    }

    // Award 20 points to user if userId is provided
    if (request.userId) {
      try {
        const Wallet = require('../Model/Wallet');
        let wallet = await Wallet.findOne({ userId: request.userId });
        if (!wallet) {
          wallet = await Wallet.create({ userId: request.userId, balance: 0, transactions: [] });
        }
        wallet.balance += 20;
        wallet.transactions.push({
          title: 'Crowdsourcing GPS Rebate',
          description: `Live Tracking (${request.busNumber || 'Bus'})`,
          points: 20,
          type: 'credit',
          date: new Date()
        });
        await wallet.save();
      } catch (walletErr) {
        console.log("Warning: Could not update user wallet", walletErr.message);
      }
    }

    // 3. Emit real-time changes to frontend
    const io = req.app.get('socketio');
    if (io) {
      io.emit('approval_status_changed', { id: request._id, status: 'Approved' });
      if (updatedBus) {
        io.emit('bus_location_updated', updatedBus);
      }
    }

    res.status(200).json({ success: true, message: 'Request approved successfully!', data: request });
  } catch (error) {
    console.error("Approval Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Reject a pending request
// @route PUT /api/passenger-request/reject/:id
const rejectRequest = async (req, res) => {
  try {
    const request = await PassengerRequest.findByIdAndUpdate(
      req.params.id,
      { status: 'Rejected' },
      { new: true }
    );

    const io = req.app.get('socketio');
    if (io) {
      io.emit('approval_status_changed', { id: req.params.id, status: 'Rejected' });
    }

    res.status(200).json({ success: true, message: 'Request rejected.', data: request });
  } catch (error) {
    console.error("Rejection Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  addPassengerRequest,
  getPendingApprovals,
  approveRequest,
  rejectRequest
};