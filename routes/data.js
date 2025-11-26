const express = require('express');
const router = express.Router();
const {userDataController, profileUpdate,postController} = require('../controllers/dataControllers');

router.get('/user/:username', userDataController);

router.post('/user/posts', postController);

router.post('/user/profileupdate', profileUpdate );

module.exports = router;