const express = require('express');
const passport = require('../Config/passport');
const userController = require('../Controllers/controller.user')
const authController = require('../Controllers/controller.auth')
const router = express.Router();



router.post('/register', userController.registerUser);
router.get('/profile', passport.authenticate('jwt', { session: false }), userController.getProfile);


router.put('/profile/update/:username',userController.updateprofile);
router.get('/profiles/:username',userController.getinfouser);

module.exports = router;
