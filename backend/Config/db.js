const mongoose = require('mongoose');

const connectDB = (url = process.env.MONGO_URL || 'mongodb://localhost:27017/hestia') => mongoose.connect(url);

module.exports = connectDB;
