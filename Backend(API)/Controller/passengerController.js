const Passenger = require("../Model/passengerModel");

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
};