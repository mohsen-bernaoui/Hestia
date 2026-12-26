const mongoose = require('mongoose');
const Job = require('./job')
const Intership = require('./internship')
const {compare} = require("bcrypt");
const Experience = require('./Experience');
const Education = require('./Education');
const Project = require('./Project');
const bcrypt = require("bcrypt");
const Application = require("./Application");

const userSchema = new mongoose.Schema({
    firstName : {
        type: String,
        required: false,
    },
    lastName : {
        type: String,
        required: false,
    },
    birthDate : {
        type: Date,
        required: false,
    },
    username: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: false,
        unique: true,
        sparse: true,
        lowercase: true,
    },
    githubId: {
        type: String,
        unique: true,
        sparse: true,
    },
    securityAnswers: [{
        type: String,
        required: false,
    }],
    password: {
        type: String,
        required: false,
    },
    role: {
        type: String,
        enum: ['admin', 'jobSeeker', 'professional', 'teacher'],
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
    },
   
    coverimage:{
        type:String,
        required:false,
    },
    status:{
        type:String,
        enum:['online','offline'],
        default:'offline',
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
        required: false,
    },
    ProfileStatus:{
        type:String,
        enum:['active','deactivated','pending','banned'],
        default:'active',
    },
    deactivationExpiresAt: {
        type: Date,
        default: null,
    },
    durationType: {
        type: String,
        enum: ['minutes', 'hours', 'days'],
        default: null,
    },
    recoveryEmail: {
        type: String,
        unique: true,
        sparse: true,
        lowercase: true,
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
    accountVisibility: {
        type: String,
        enum: ['public', 'private'],
        default: 'public',
    },
    active: {
        type: Boolean,
        default: true,
    },
    deactivationEndTime: {
        type: Date,
        default: null,
    },
    resume: {
        type: String,
    },
    applications: [Application.schema],
    experience:[Experience.schema],
    education:[Education.schema],
    project:[Project.schema],
    job:[Job.schema],
    intership:[Intership.schema],
    skills: [String],
});

userSchema.methods.isValidPassword = async function (password) {
    try {
        return await compare(password, this.password);
    } catch (error) {
        throw error;
    }
};
/**
 * Why this account may not be used right now, or null when it may.
 * A timed deactivation ends by itself, even if the server restarted in the meantime.
 */
userSchema.methods.blockedReason = function (now = new Date()) {
    if (this.ProfileStatus === 'banned') return 'Your profile has been banned';
    const running = (until) => !until || until > now;
    if (this.active === false && running(this.deactivationEndTime)) return 'Your profile is deactivated';
    if (this.ProfileStatus === 'deactivated' && running(this.deactivationExpiresAt)) return 'Your profile is deactivated';
    return null;
};

/** What one signed-in person may see of another. Owners and administrators see everything but secrets. */
userSchema.methods.viewFor = function (viewer) {
    const json = this.toJSON();
    if (viewer && (viewer.role === 'admin' || viewer.id === String(this._id))) return json;
    const hidden = ['applications', 'recoveryEmail', 'githubId'];
    if (this.accountVisibility === 'private') {
        hidden.push('email', 'phoneNumber', 'birthDate', 'location', 'experience', 'education', 'project', 'skills', 'resume');
    }
    for (const field of hidden) delete json[field];
    return json;
};

/** Ends the deactivations whose time is up. */
userSchema.statics.reactivateExpired = async function (now = new Date()) {
    await this.updateMany({ active: false, deactivationEndTime: { $lte: now } }, { active: true, deactivationEndTime: null });
    await this.updateMany({ ProfileStatus: 'deactivated', deactivationExpiresAt: { $lte: now } },
        { ProfileStatus: 'active', deactivationExpiresAt: null });
};

// Secrets never leave the server, whichever route returns a user.
userSchema.set('toJSON', {
    transform: (doc, json) => {
        delete json.password;
        delete json.securityAnswers;
        return json;
    },
});

const User = mongoose.model('User', userSchema);

module.exports = User;
