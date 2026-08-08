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
    
    if (newRequest.from && newRequest.to) {
      try {
        const getCoords = async (city) => {
          const apiRes = await axios.get(`https://photon.komoot.io/api/?q=${encodeURIComponent(city)}&limit=1`, {
            timeout: 3000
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