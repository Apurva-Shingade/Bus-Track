const Passenger = require("../Model/passengerModel");

// Seat Selection API
const selectSeat = async (req, res) => {
  console.log("Select Seat Controller Hit");
  console.log(req.body);

  try {
    const { seat, busNumber } = req.body;

    res.status(200).json({
      success: true,
      message: "Seat Selected Successfully",
      seat,
      busNumber,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Add Passenger
const addPassenger = async (req, res) => {
  try {
    const passenger = new Passenger(req.body);

    await passenger.save();

    res.status(201).json({
      success: true,
      message: "Passenger Details Saved Successfully",
      data: passenger,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Passengers
const getPassengers = async (req, res) => {
  try {
    const passengers = await Passenger.find();

    res.status(200).json({
      success: true,
      data: passengers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addPassenger,
  getPassengers,
  selectSeat,
};