const express = require('express');
const router = express.Router();
const { 
  createNews, 
  getNewsByMatch, 
  getNewsByTour, 
  getNewsBySport 
} = require('../controllers/newsController');

// POST /news - Create news for a match or tour
router.post('/', createNews);

// GET /news/match/:matchId - Fetch news by match ID
router.get('/match/:matchId', getNewsByMatch);

// GET /news/tour/:tourId - Fetch news by tour ID
router.get('/tour/:tourId', getNewsByTour);

// GET /news/sport/:sportId - Fetch news by sport ID
router.get('/sport/:sportId', getNewsBySport);

module.exports = router;
