const express = require('express');
const router = express.Router();
const chartController = require('../controllers/chartController');

router.post('/calculate', chartController.calculateChart);

module.exports = router;
