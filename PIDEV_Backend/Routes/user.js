const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const passport = require('../Config/passport');
const User = require('../Models/user');
const userController = require('../Controllers/controller.user')
const authController = require('../Controllers/controller.auth')
const router = express.Router();
const autoLogin = require('../Config/autoLogin');
const extractUserFromToken = require("../Config/extractUserFromToken");



router.post('/register', userController.registerUser);
router.get('/profile', passport.authenticate('jwt', { session: false }), userController.getProfile);


router.put('/profile/update/:id',userController.updateprofile);
router.get('/profiles/:username',userController.getinfouser);

module.exports = router;
