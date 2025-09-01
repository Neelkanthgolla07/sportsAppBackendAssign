const News = require('../models/News');
const Match = require('../models/Match');
const Tour = require('../models/Tour');
const Sport = require('../models/Sport');
const mongoose = require('mongoose');

/**
 * Create news for a match or tour
 */
const createNews = async (req, res) => {
  try {
    const { title, description, matchId, tourId } = req.body;

    // Validation
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title and description are required'
      });
    }

    if (!matchId && !tourId) {
      return res.status(400).json({
        success: false,
        message: 'Either matchId or tourId must be provided'
      });
    }

    let news = {
      title,
      description,
      matchId: matchId || null,
      tourId: tourId || null,
      sportId: null
    };

    // If news is for a match, get tour and sport info
    if (matchId) {
      const match = await Match.findById(matchId).populate('tourId');
      if (!match) {
        return res.status(404).json({
          success: false,
          message: 'Match not found'
        });
      }
      
      const tour = await Tour.findById(match.tourId).populate('sportId');
      if (!tour) {
        return res.status(404).json({
          success: false,
          message: 'Tour not found for this match'
        });
      }

      news.tourId = tour._id;
      news.sportId = tour.sportId._id;
    }
    // If news is for a tour, get sport info
    else if (tourId) {
      const tour = await Tour.findById(tourId).populate('sportId');
      if (!tour) {
        return res.status(404).json({
          success: false,
          message: 'Tour not found'
        });
      }
      news.sportId = tour.sportId._id;
    }

    const createdNews = await News.create(news);
    const populatedNews = await News.findById(createdNews._id)
      .populate('matchId', 'team1 team2 startTime')
      .populate('tourId', 'name')
      .populate('sportId', 'name');

    res.status(201).json({
      success: true,
      message: 'News created successfully',
      data: populatedNews
    });

  } catch (error) {
    console.error('Error creating news:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

/**
 * Get news by match ID
 */
const getNewsByMatch = async (req, res) => {
  try {
    const { matchId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(matchId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid match ID'
      });
    }

    const news = await News.find({ matchId })
      .populate('matchId', 'team1 team2 startTime format')
      .populate('tourId', 'name')
      .populate('sportId', 'name')
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      data: news,
      count: news.length
    });

  } catch (error) {
    console.error('Error fetching news by match:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

/**
 * Get news by tour ID
 */
const getNewsByTour = async (req, res) => {
  try {
    const { tourId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(tourId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid tour ID'
      });
    }

    const news = await News.find({ tourId })
      .populate('matchId', 'team1 team2 startTime format')
      .populate('tourId', 'name')
      .populate('sportId', 'name')
      .sort({ createdAt: -1 })
      .lean();
    if (news.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No news found for this tour'
      });
    }
    res.status(200).json({
      success: true,
      data: news,
      count: news.length
    });

  } catch (error) {
    console.error('Error fetching news by tour:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

/**
 * Get news by sport ID
 */
const getNewsBySport = async (req, res) => {
  try {
    const { sportId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(sportId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid sport ID'
      });
    }

    const news = await News.find({ sportId })
      .populate('matchId', 'team1 team2 startTime format')
      .populate('tourId', 'name')
      .populate('sportId', 'name')
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      data: news,
      count: news.length
    });

  } catch (error) {
    console.error('Error fetching news by sport:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

module.exports = {
  createNews,
  getNewsByMatch,
  getNewsByTour,
  getNewsBySport
};
