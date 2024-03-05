const mongoose = require('mongoose');

const {compare} = require("bcrypt");
const Experience = require('./Experience');
const Education = require('./Education');
const Project = require('./Project');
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
        enum: ['admin', 'jobSeeker', 'professional', 'teacher','company'],
    },
    image:{
        type:String,
        required:false,
    },
    status:{
        type:String,
        enum:['online','offline'],
        default:'offline',
    },
    sexe: {
        type: String,
        enum: ['Homme', 'Femme'],
        default: 'Homme',
    },
    image:{
        type:String,
        required:false,
    },
    status:{
        type:String,
        enum:['online','offline'],
        default:'offline',
    },
    sexe: {
        type: String,
        enum: ['Homme', 'Femme'],
        default: 'Homme',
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
    },
    title:{
        type:String,
    },
    CompanyLink: {
        type: String
    },
    Country: {
        type: String
    },
    experience:[Experience.schema],
    education:[Education.schema],
    project:[Project.schema],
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
