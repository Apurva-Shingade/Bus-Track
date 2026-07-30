const mongoose = require("mongoose");

const privateBookingSchema = new mongoose.Schema(
  {
    busName: {
      type: String,
      required: true,
    },

    busNumber: {
      type: String,
      required: true,
    },

    from: {
      type: String,
      required: true,
    },

    to: {
      type: String,
      required: true,
    },

    departureTime: {
      type: String,
      required: true,
    },

    arrivalTime: {
      type: String,
      required: true,
    },

    duration: {
      type: String,
      required: true,
    },

    journeyDate: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    availableSeats: {
      type: Number,
      default: 40,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("PrivateBooking", privateBookingSchema);