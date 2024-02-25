const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const passport = require('../Config/passport');
const User = require('../Models/user');

const registerUser = async (req, res) => {
    try {
        const { firstName, lastName, birthDate, username, email, password, role } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            firstName,
            lastName,
            birthDate,
            username,
            email,
            password: hashedPassword,
            //role,
        });

        await newUser.save();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

const getProfile = (req, res) => {
    res.json({ user: req.user });
};



module.exports = {
    registerUser,
    getProfile,
};