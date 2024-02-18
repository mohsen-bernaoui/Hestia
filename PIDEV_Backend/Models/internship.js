const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema({
    internshipTitle : {
        type: String,
        required: true,
    },
    internshipCompany : {
        type: String,
        required: true,
    },
    internshipDescription : {
        type: String,
        required: true,
    },
    internshipLocation: {
        type: String,
        required: true,
    },
    internshipDuration: {
        type: Number,
        required: true,
    },
});

const Internship = mongoose.model('Internship', internshipSchema);
module.exports = Internship;