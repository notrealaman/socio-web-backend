const express = require('express');

const router = express.Router();

const { LoginController, RegisterController } = require('../controllers/authControllers');

router.post('/login',LoginController)

router.post('/register', RegisterController)

module.exports = router;