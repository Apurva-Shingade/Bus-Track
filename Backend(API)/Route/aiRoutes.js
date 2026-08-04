const express = require('express');
const router = express.Router();
const { predictDelay, getSmartInsight, chat } = require('../Controller/aiController');

// AI endpoints (Gemma Local Model)
router.post('/predict-delay', predictDelay);
router.post('/smart-insight', getSmartInsight);
router.post('/chat', chat);

module.exports = router;
