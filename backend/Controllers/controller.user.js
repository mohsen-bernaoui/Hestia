const bcrypt = require('bcrypt');
const User = require('../Models/user');
const Notification = require('../Models/Notification');
const { PUBLIC_URL } = require('../Config/uploads');

const ROLES = ['jobSeeker', 'professional', 'teacher'];
const PROFILE_FIELDS = ['firstName', 'lastName', 'birthDate', 'username', 'email', 'location', 'phoneNumber', 'title', 'accountVisibility', 'skills'];

const registerUser = async (req, res, next) => {
    const { firstName, lastName, birthDate, username, password, gender, phoneNumber, role, CompanyLink, Country } = req.body;
    const email = String(req.body.email ?? '').trim().toLowerCase();
    if (!firstName || !username || !/^[^@\s]+@[^@\s]+$/.test(email)) {
        return res.status(400).json({ error: 'First name, username and a valid email are required.' });
    }
    if (typeof password !== 'string' || password.length < 8) {
        return res.status(400).json({ error: 'Use a password of at least 8 characters.' });
    }
    if (role && !ROLES.includes(role)) return res.status(400).json({ error: 'Invalid role' });
    try {
        if (await User.exists({ $or: [{ email }, { username }] })) {
            return res.status(409).json({ error: 'That email or username is already taken.' });
        }
        const user = await User.create({
            firstName, lastName, birthDate, username, email, gender, phoneNumber, CompanyLink, Country,
            role: role || 'jobSeeker',
            password: await bcrypt.hash(password, 10),
            accountVisibility: 'public',
        });
        const admin = await User.findOne({ role: 'admin' });
        if (admin) {
            await Notification.create({
                recipientId: admin._id,
                type: 'New Compte',
                message: `User ${user.firstName} ${user.lastName ?? ''} has created an account`,
            });
        }
        return res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        return next(error);
    }
};

const updateprofile = async (req, res, next) => {
    try {
        const user = await User.findOne({ username: req.params.username });
        if (!user) return res.status(404).json({ error: 'User not found' });
        for (const field of PROFILE_FIELDS) {
            if (req.body[field] !== undefined) user[field] = req.body[field];
        }
        await user.save();
        return res.json({ message: 'Profile updated successfully', userToUpdate: user });
    } catch (error) {
        return error.code === 11000
            ? res.status(409).json({ error: 'That email or username is already taken.' })
            : next(error);
    }
};

const getinfouser = async (req, res, next) => {
    try {
        const user = await User.findOne({ username: req.params.username });
        if (!user) return res.status(404).json({ message: 'User profile not found' });
        return res.json(user.viewFor(req.auth));
    } catch (error) {
        return next(error);
    }
};

/** Pictures must be uploaded here or come over https, so a profile cannot carry a script URL. */
const imageSetter = (field, bodyKey) => async (req, res, next) => {
    const url = req.body[bodyKey];
    if (typeof url !== 'string' || !(url.startsWith('https://') || url.startsWith(`${PUBLIC_URL}/files/`))) {
        return res.status(400).json({ error: 'Upload the picture first.' });
    }
    try {
        await User.findOneAndUpdate({ username: req.body.username }, { [field]: url });
        return res.json({ message: 'Image URL saved successfully.' });
    } catch (error) {
        return next(error);
    }
};
const uploadimage = imageSetter('image', 'imageUrl');
const uploadcoverimage = imageSetter('coverimage', 'coverimageUrl');

const deactivatedaccount = async (req, res, next) => {
    const { username, duration, password } = req.body;
    const forever = duration === 'deactivate the account forever';
    const hours = Number.parseInt(duration, 10);
    if (!forever && !(hours > 0)) return res.status(400).json({ error: 'Invalid deactivation duration' });
    try {
        const user = await User.findOne({ username });
        if (!user) return res.status(404).json({ error: 'User not found' });
        if (!(await bcrypt.compare(String(password ?? ''), user.password))) {
            return res.status(401).json({ error: 'Invalid password' });
        }
        user.active = false;
        user.deactivationEndTime = forever ? null : new Date(Date.now() + hours * 60 * 60 * 1000);
        await user.save();
        const message = forever ? 'Account disabled indefinitely' : `Account disabled for ${hours} hours`;
        return res.json({ message, user });
    } catch (error) {
        return next(error);
    }
};

const getimagbyapp = async (req, res, next) => {
    try {
        const user = await User.findOne({ username: req.body.username });
        if (!user) return res.status(404).json({ message: 'User not found' });
        return res.json(user.image);
    } catch (error) {
        return next(error);
    }
};

const getUserById = async (req, res, next) => {
    const { userId, username } = req.query;
    if (!userId && !username) return res.status(400).json({ error: 'Neither userId nor username provided' });
    try {
        const user = userId ? await User.findById(userId) : await User.findOne({ username });
        if (!user) return res.status(404).json({ error: 'User not found' });
        const { firstName, ...other } = user.viewFor(req.auth);
        return res.json(other);
    } catch (error) {
        return next(error);
    }
};

const getUsersByUserId = async (req, res, next) => {
    try {
        const users = await User.find({ _id: { $ne: req.params.userId }, role: { $ne: 'admin' } });
        if (!users.length) return res.status(404).json({ error: 'No users found' });
        return res.json(users.map((user) => user.viewFor(req.auth)));
    } catch (error) {
        return next(error);
    }
};

const getAllUsers = async (req, res, next) => {
    try {
        return res.json((await User.find()).map((user) => user.viewFor(req.auth)));
    } catch (error) {
        return next(error);
    }
};

const getOneUserById = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.userId);
        if (!user) return res.status(404).json({ error: 'User not found' });
        return res.json(user.viewFor(req.auth));
    } catch (error) {
        return next(error);
    }
};

module.exports = {
    registerUser,
    updateprofile,
    getinfouser,
    uploadimage,
    uploadcoverimage,
    deactivatedaccount,
    getimagbyapp,
    getUserById,
    getUsersByUserId,
    getAllUsers,
    getOneUserById      
};