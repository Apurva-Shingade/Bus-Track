const express = require("express");
const router = express.Router();

const {
  addPassenger,
  getPassengers,
  selectSeat,
} = require("../Controller/passengerController");

router.post("/add", addPassenger);
router.get("/", getPassengers);

// Seat Selection API
router.post("/select-seat", selectSeat);

module.exports = router;