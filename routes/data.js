const express = require('express');
const router = express.Router();
const {userDataController} = require('../controllers/dataControllers');

router.get('/user/:username', userDataController);

module.exports = router;