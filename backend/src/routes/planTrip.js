const express = require('express');
const { planTrip } = require('../controllers/planTripController');

const router = express.Router();

router.post('/', planTrip);

module.exports = router;
