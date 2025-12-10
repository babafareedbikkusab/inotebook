const mongoose = require('mongoose');
const mongoUri= 'mongodb://localhost:27017/i-notebook';

const connectToMongo = async () => {
  try {
    await mongoose.connect(mongoUri);  // No need for useNewUrlParser or useUnifiedTopology
    console.log('Connected to Mongo successfully !!');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
};

connectToMongo();

module.exports = connectToMongo