const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema({
    school: {
        type: String,
        required: true,
    },
    degree: {
        type: String,
        required: true,
    },
    startDate: {
        type: Date,
        required: true,
    },
    endDate: {
        type: Date,
    },
});
const Education = mongoose.model('Experience', educationSchema);

module.exports = Education;