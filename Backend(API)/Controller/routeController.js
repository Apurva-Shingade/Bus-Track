const BusRoute = require('../Model/BusRoute');

// @desc    Get all routes or search routes by boarding/destination
// @route   GET /api/routes
// @access  Public
const getRoutes = async (req, res) => {
  try {
    const { boarding, destination } = req.query;
    let query = {};

    // Apply case-insensitive search if queries exist
    if (boarding && destination) {
      query.boardingStation = { $regex: boarding, $options: 'i' };
      query.destinationStation = { $regex: destination, $options: 'i' };
    }

    const routes = await BusRoute.find(query);
    
    res.status(200).json({
      success: true,
      count: routes.length,
      data: routes
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Create a new bus route
// @route   POST /api/routes
// @access  Private/Admin
const createRoute = async (req, res) => {
  try {
    const { 
      busNumber, operator, type, boardingStation, 
      destinationStation, departureTime, arrivalTime, 
      duration, price, seatsAvailable 
    } = req.body;

    const newRoute = await BusRoute.create({
      busNumber,
      operator,
      type,
      boardingStation,
      destinationStation,
      departureTime,
      arrivalTime,
      duration,
      price,
      seatsAvailable
    });

    res.status(201).json({
      success: true,
      data: newRoute,
      message: 'Route created successfully'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

module.exports = { getRoutes, createRoute };