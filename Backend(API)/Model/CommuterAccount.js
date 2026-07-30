// Backend(API)/Model/CommuterAccount.js
const mongoose = require('mongoose');

const commuterAccountSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  mobileNumber: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('CommuterAccount', commuterAccountSchema);