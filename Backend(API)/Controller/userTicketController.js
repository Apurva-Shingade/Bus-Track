const UserTicket = require('../Model/UserTicket');

// @desc Get all tickets for a user
// @route GET /api/user-tickets/user/:userId
const getMyTickets = async (req, res) => {
  try {
    const { userId } = req.params;
    let tickets = await UserTicket.find({ userId }).sort({ date: -1 });

    // Seed mock data if empty for UI testing
    if (tickets.length === 0) {
      tickets = await UserTicket.insertMany([
        {
          userId,
          busNumber: 'MH-12-AB-1234',
          routeName: 'Pune to Mumbai',
          boarding: 'Swargate',
          destination: 'Dadar',
          date: new Date(Date.now() + 86400000), // Tomorrow
          seats: 2,
          totalAmount: 450,
          status: 'Upcoming'
        },
        {
          userId,
          busNumber: 'MH-14-CD-5678',
          routeName: 'Nashik to Pune',
          boarding: 'Nashik CBS',
          destination: 'Shivajinagar',
          date: new Date(Date.now() - 86400000 * 5), // 5 days ago
          seats: 1,
          totalAmount: 300,
          status: 'Completed'
        }
      ]);
    }

    res.status(200).json({ success: true, data: tickets });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc Add a ticket for a user
// @route POST /api/user-tickets/add
const addTicket = async (req, res) => {
  try {
    const ticket = new UserTicket(req.body);
    await ticket.save();
    res.status(201).json({ success: true, data: ticket, message: "Ticket successfully added" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getMyTickets, addTicket };