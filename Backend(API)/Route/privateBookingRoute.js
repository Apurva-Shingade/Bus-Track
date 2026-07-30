const express = require("express");
const router = express.Router();

const {
  addPrivateBus,
  getPrivateBuses,
  searchPrivateBuses,
} = require("../Controller/privateBookingController");

// Add Private Bus
router.post("/add", addPrivateBus);

// Get All Private Buses
router.get("/", getPrivateBuses);

// Search Private Buses
router.post("/search", searchPrivateBuses);

module.exports = router;