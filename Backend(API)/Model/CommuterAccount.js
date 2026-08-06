const mongoose = require('mongoose');

const commuterAccountSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  mobileNumber: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  dob: { type: String, default: '' },
  homeAddress: { type: String, default: '' },
  city: { type: String, default: '' },
  pincode: { type: String, default: '' },
  profileImage: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('CommuterAccount', commuterAccountSchema);