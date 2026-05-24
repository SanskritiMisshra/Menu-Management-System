const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/login', authController.login);
router.post('/register-admin', authController.registerAdmin); // Internal usage

module.exports = router;
