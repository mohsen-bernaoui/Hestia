const express = require('express');
const router = express.Router();
const User = require('../Models/user');
const dashboardController = require('../Controllers/controller.dashboard')



router.get('/users', dashboardController.affichageUsers);
router.post('/adduser', dashboardController.ajoutUser);
router.get('/user/:id', dashboardController.getuserById);

module.exports = router;


