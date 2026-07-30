const PrivateBooking = require("../Model/PrivateBooking");

// Get All Private Buses
const getPrivateBuses = async (req, res) => {
  try {
    const buses = await PrivateBooking.find();

    res.status(200).json({
      success: true,
      data: buses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Search Private Buses
const searchPrivateBuses = async (req, res) => {
  try {

    console.log(req.body);

    const { from, to, journeyDate } = req.body;

    const buses = await PrivateBooking.find({
      from: { $regex: from, $options: "i" },
      to: { $regex: to, $options: "i" },
    // journeyDate: journeyDate,
    });
    console.log("Buses Found:", buses);

    res.status(200).json({
      success: true,
      data: buses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Add Private Bus
const addPrivateBus = async (req, res) => {
  try {
    const bus = new PrivateBooking(req.body);

    await bus.save();

    res.status(201).json({
      success: true,
      message: "Private Bus Added Successfully",
      data: bus,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addPrivateBus,
  getPrivateBuses,
  searchPrivateBuses,
};