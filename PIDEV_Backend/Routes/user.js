const express = require('express');
const passport = require('../Config/passport');
const userController = require('../Controllers/controller.user');
const router = express.Router();
const verifyJWT = require('../Middlewares/verifyJWT')




router.post('/register', userController.registerUser);

router.put('/profile/update/:username',userController.updateprofile);
router.get('/profiles/:username',verifyJWT ,userController.getinfouser);
router.post('/upload-image',userController.uploadimage);

module.exports = router;
