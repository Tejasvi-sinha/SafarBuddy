const express = require('express');
const { listStates, getState } = require('../controllers/statesController');

const router = express.Router();

router.get('/', listStates);
router.get('/:stateName', getState);

module.exports = router;
