const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const passport = require('../Config/passport');
const User = require('../Models/user');
const userController = require('../Controllers/controller.user')
const router = express.Router();
const autoLogin = require('../Config/autoLogin');



router.post('/register', userController.registerUser);
router.post('/login', userController.loginUser);
router.put('/profile/update/:id',userController.updateprofile);
router.get('/profiles/:username',userController.getinfouser);

module.exports = router;
