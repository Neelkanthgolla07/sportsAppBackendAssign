const express = require('express');
const router = express.Router();
const { getMatchDetails } = require('../controllers/matchController');

// GET /sport/:sportName/tour/:tourName/match/:matchId - Get match details
router.get('/:sportName/tour/:tourName/match/:matchId', getMatchDetails);

module.exports = router;
