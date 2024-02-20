const mongoose = require('mongoose');
const {compare} = require("bcrypt");

const userSchema = new mongoose.Schema({
    firstName : {
        type: String,
        required: true,
    },
    lastName : {
        type: String,
        required: true,
    },
    birthDate : {
        type: Date,
        required: true,
    },
    username: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['admin', 'jobSeeker', 'professional', 'teacher'],
        default: 'jobSeeker',
    },
});

userSchema.methods.isValidPassword = async function (password) {
    try {
        // Compare the provided password with the stored hashed password
        return await compare(password, this.password);
    } catch (error) {
        throw error;
    }
};

const User = mongoose.model('User', userSchema);

module.exports = User;
