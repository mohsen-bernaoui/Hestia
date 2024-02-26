const mongoose = require('mongoose');
const {compare} = require("bcrypt");
const bcrypt = require("bcrypt");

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
    location:{
        type:String,
    },
    phoneNumber:{
        type:String,
    }
});

userSchema.methods.isValidPassword = async function (password) {
    try {
        return await compare(password, this.password);
    } catch (error) {
        throw error;
    }
};
userSchema.methods.comparePassword = async function(candidatePassword) {
  try {
    // Use bcrypt's compare function to compare passwords
    const isMatch = await bcrypt.compare(candidatePassword, this.password);
    return isMatch;
  } catch (error) {
    console.error('Error comparing passwords:', error);
    throw new Error('Internal Server Error');
  }
};

const User = mongoose.model('User', userSchema);

module.exports = User;
