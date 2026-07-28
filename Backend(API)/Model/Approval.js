const mongoose = require('mongoose');

const approvalSchema = new mongoose.Schema({
  title: { type: String, required: true }, // e.g., 'Bus 142 - Location Update'
  description: { type: String, required: true }, // e.g., 'Submitted by passenger'
  timeAgo: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('Approval', approvalSchema);