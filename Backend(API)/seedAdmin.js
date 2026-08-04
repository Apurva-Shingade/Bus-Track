const mongoose = require('mongoose');
const Admin = require('./Model/Admin');

const MONGO_URI = 'mongodb://127.0.0.1:27017/BusTrackDB';

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    const email = 'admin@bustrack.demo';
    const password = 'password123';

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email });
    if (!existingAdmin) {
      const admin = new Admin({
        email,
        password,
        role: 'System Admin'
      });
      await admin.save();
      console.log(`Admin data seeded: email=${email}, password=${password}`);
    } else {
      console.log(`Admin already exists: email=${email}, password=${password}`);
    }
    
    process.exit(0);
  })
  .catch((err) => {
    console.error('Error:', err);
    process.exit(1);
  });
