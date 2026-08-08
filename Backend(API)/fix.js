const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/BusTrackDB').then(async () => {
  const db = mongoose.connection.db;
  const res = await db.collection('busroutes').deleteMany({ busNumber: { $regex: /^MH-15-DEMO/ } });
  console.log('Deleted:', res.deletedCount);
  process.exit(0);
});
