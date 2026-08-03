const PassengerRequest = require('../Model/PassengerRequest');
const BusRoute = require('../Model/BusRoute');

// @desc Submit passenger booking or GPS broadcast request
// @route POST /api/passenger-request/add
const addPassengerRequest = async (req, res) => {
  try {
    const newRequest = await PassengerRequest.create(req.body);

    const io = req.app.get('socketio');
    if (io) {
      io.emit('new_pending_approval', newRequest);
    }

    res.status(201).json({
      success: true,
      message: 'Request submitted successfully! Pending operator approval.',
      data: newRequest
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

    // 2. Try to update the BusRoute (Won't crash if bus isn't in DB yet)
    try {
      if (request.busNumber) {
        await BusRoute.findOneAndUpdate(
          { busNumber: request.busNumber },
          { crowdStatus: request.crowdStatus, status: 'Active' }
        );
      }
    } catch (busErr) {
      console.log("Warning: Could not update BusRoute crowd status", busErr.message);
    }

    // 3. Emit real-time changes to frontend
    const io = req.app.get('socketio');
    if (io) {
      io.emit('approval_status_changed', { id: request._id, status: 'Approved' });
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