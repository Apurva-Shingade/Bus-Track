const express = require("express");
const router = express.Router();

const {
  addPassenger,
  getPassengers,
} = require("../Controller/passengerController");

// Add Passenger
router.post("/add", addPassenger);

// Get All Passengers
router.get("/", getPassengers);

module.exports = router;