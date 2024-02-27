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
        enum: ['admin', 'jobSeeker', 'professional', 'teacher','company'],
        default:"company",
    },
    location:{
        type:String,
    },
    phoneNumber:{
        type:String,
    },
    gender:{
        type:String,
        enum: ['female', 'male','other'],
        required: true,
    }
});

userSchema.methods.isValidPassword = async function (password) {
    try {
        return await compare(password, this.password);
    } catch (error) {
        throw error;
    }
};

const User = mongoose.model('User', userSchema);

module.exports = User;
