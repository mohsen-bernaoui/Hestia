const authController = require("../Controllers/controller.auth");
const User = require('../Models/user');
const passport = require("../Config/passport");
const express = require("express");
const autoLogin = require("../Config/autoLogin")
const {authenticate} = require("../Config/passport");
const router = express.Router();


router.post('/login', authController.loginUser);
router.get('/refresh', authController.refreshToken);
router.post('/logout', authController.logout);

router.post('/linkedin/callback', (req, res) => {
    const authorizationCode = req.body.code;
    res.json({ accessToken: 'your_access_token' });
});
router.get('/autoLogin', autoLogin, (req, res) => {
    res.json({ message: 'This is a protected route. User may be auto-logged in.' });
});
router.post('/updatePassword', authController.updatePassword);
router.post('/send-email', authController.emailVerif);
router.post('/Reset_Passwords_Mail/:_id/:token', authController.resetPassword);

module.exports = router;