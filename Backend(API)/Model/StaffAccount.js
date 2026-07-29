// Path: D:\Bus-Track\Backend(API)\Model\StaffAccount.js
const mongoose = require('mongoose');

const staffAccountSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  employeeId: { type: String, required: true, unique: true },
  mobileNumber: { type: String, required: true },
  workEmail: { type: String, required: true, unique: true },
  department: { type: String, required: true },
  designation: { type: String, required: true },
  password: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['Pending', 'Approved', 'Rejected'], 
    default: 'Pending' 
  }
}, { timestamps: true });

module.exports = mongoose.model('StaffAccount', staffAccountSchema);