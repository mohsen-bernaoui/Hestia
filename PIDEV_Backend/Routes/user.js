const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const passport = require('../Config/passport');
const User = require('../Models/user');

const router = express.Router();
const autoLogin = require('../Config/autoLogin');
router.post('/register', async (req, res) => {
    try {
        const {firstName, lastName, birthDate,  username, email, password, role } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            firstName,
            lastName,
            birthDate,
            username,
            email,
            password: hashedPassword,
           // role,
        });
        await newUser.save();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

router.post('/login', async (req, res, next) => {
    passport.authenticate('local', { session: false }, async (err, user, info) => {
        try {
            if (err || !user) {
                return res.status(401).json({ error: info ? info.message : 'Login failed' });
            }

            const isPasswordValid = await user.isValidPassword(req.body.password);

            if (!isPasswordValid) {
                return res.status(401).json({ error: 'Invalid email or password' });
            }

            req.login(user, { session: false }, (error) => {
                if (error) {
                    return res.status(500).json({ error: 'Internal Server Error' });
                }

                const token = jwt.sign({ sub: user._id, role: user.role }, 'Baha27777410', {
                    expiresIn: '5h',
                });

                return res.json({ token });
            });
        } catch (error) {
            return res.status(500).json({ error: 'Internal Server Error' });
        }
    })(req, res, next);
});
router.get('/profile', passport.authenticate('jwt', { session: false }), (req, res) => {
    res.json({ user: req.user });
});

const authenticateAdmin = (req, res, next) => {
    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({ error: 'Access denied. Token is missing.' });
    }

    try {
        const decoded = jwt.verify(token.replace('Bearer ', ''), 'Baha27777410');
        req.user = decoded;

        if (req.user.role !== 'admin') {
            return res.status(403).json({ error: 'Access denied. Admin role required.' });
        }

        next();
    } catch (error) {
        return res.status(401).json({ error: 'Invalid token.' });
    }
};


router.get('/protected-route', autoLogin, (req, res) => {

    res.json({ message: 'This is a protected route. User may be auto-logged in.' });
});

module.exports = router;
