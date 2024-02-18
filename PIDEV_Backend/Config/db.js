const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const connectionString = 'mongodb://localhost:27017/PIDEV';

        await mongoose.connect(connectionString, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log('Connected to the database');
    } catch (error) {
        console.error('Error connecting to the database:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
