const express = require('express');
const router = express.Router();
const { loginUser } = require('../Controller/userController');

router.post('/login', loginUser);

module.exports = router;