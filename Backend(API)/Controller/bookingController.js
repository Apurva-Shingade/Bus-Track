const Booking = require('../Model/Booking');

// @desc Get user bookings
// @route GET /api/bookings/:userId
const getUserBookings = async (req, res) => {
  try {
    const { userId } = req.params;
    let bookings = await Booking.find({ userId }).sort({ createdAt: -1 });

    // Seed mock bookings if empty for demonstration
    if (bookings.length === 0) {
      bookings = await Booking.insertMany([
        {
          userId,
          bookingId: 'BT-2026-8941',
          busNumber: 'MH-12-AB-4521',
          route: 'Shivajinagar \u2192 Swargate',
          operator: 'Govt',
          seatNumber: 'S-14',
          travelDate: '31/07/2026',
          departureTime: '08:30 AM',
          amountPaid: 35,
          status: 'Confirmed'
        },
        {
          userId,
          bookingId: 'BT-2026-7730',
          busNumber: 'MH-12-CD-7788',
          route: 'Pune Central \u2192 Katraj',
          operator: 'Private',
          seatNumber: 'S-22',
          travelDate: '25/07/2026',
          departureTime: '05:15 PM',
          amountPaid: 50,
          status: 'Completed'
        }
      ]);
    }

    res.status(200).json({ success: true, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

module.exports = { getUserBookings };