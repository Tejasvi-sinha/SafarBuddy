const express = require('express');
const { recommend } = require('../controllers/recommendationsController');

const router = express.Router();

router.get('/', recommend);

module.exports = router;
