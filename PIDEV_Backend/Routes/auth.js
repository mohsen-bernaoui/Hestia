const authController = require("../Controllers/controller.auth");
const User = require('../Models/user');
const passport = require("../Config/passport");
const express = require("express");
const autoLogin = require("../Config/autoLogin")
const router = express.Router();
const loginLimiter = require("../Middlewares/loginLimiter")


router.post('/login',loginLimiter , authController.loginUser);
router.get('/refresh', authController.refresh);
router.post('/logout',authController.logout);
router.get('/protected-route' ,authController.protectedRoute);

router.post('/linkedin/callback', (req, res) => {
    res.json({ accessToken: 'your_access_token' });
});
router.get('/autoLogin', autoLogin, (req, res) => {
    res.json({ message: 'This is a protected route. User may be auto-logged in.' });
});

module.exports = router;