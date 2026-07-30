const Contact = require('../Model/Contact');

const submitContactForm = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    const newContact = await Contact.create({
      name, email, subject, message
    });

    res.status(201).json({
      success: true,
      message: 'Message sent successfully! Our team will contact you shortly.'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

module.exports = { submitContactForm };