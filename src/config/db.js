 
const mongoose = require('mongoose');

const connectDB = async (uri) => {
  try {
    await mongoose.connect(uri, {
      // mongoose 7 uses unified options by default
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
//mongodb+srv://ramansharma888999_db:Raman@123@cluster0.mqndcv2.mongodb.net/