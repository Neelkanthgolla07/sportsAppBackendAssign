const express = require('express');
const router = express.Router();
const { getMatchesByTourName } = require('../controllers/tourController');

// GET /tour/matches/:tourName - Get all matches for a specific tour
router.get('/matches/:tourName', getMatchesByTourName);

module.exports = router;
