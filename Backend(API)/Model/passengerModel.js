const mongoose = require("mongoose");

const passengerSchema = new mongoose.Schema(
  {
    passengerName: {
      type: String,
      required: true,
    },

    mobile: {
      type: String,
      required: true,
    },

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

    seat: {
      type: String,
      required: true,
    },

    travelMode: {
      type: String,
      enum: ["travelling", "waiting"],
      default: "travelling",
    },

    price: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Passenger", passengerSchema);