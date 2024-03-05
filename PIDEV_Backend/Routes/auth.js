const authController = require("../Controllers/controller.auth");
const User = require('../Models/user');
const passport = require("../Config/passport");
const express = require("express");
const router = express.Router();

router.post('/login', authController.loginUser);
router.get('/protected-route' ,authController.protectedRoute);

router.post('/linkedin/callback', (req, res) => {
    const authorizationCode = req.body.code;
    res.json({ accessToken: 'your_access_token' });
});
router.post('/updatePassword', authController.updatePassword);
router.post('/send-email', authController.emailVerif);
router.post('/Reset_Passwords_Mail/:_id/:token', authController.resetPassword);
router.post('/addRecoveryMail', authController.addRecoveryMail);
router.post('/SecurityQuestion', authController.SecurityQuestion);
router.post('/verifySecurityQuestion', authController.verifySecurityQuestion);

module.exports = router;