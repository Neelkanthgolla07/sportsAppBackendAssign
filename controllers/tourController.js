const Tour = require('../models/Tour');
const Match = require('../models/Match');

/**
 * Get all matches for a specific tour name
 * Optimized with efficient database queries and indexing
 */
const getMatchesByTourName = async (req, res) => {
  try {
    const { tourName } = req.params;
    
    if (!tourName) {
      return res.status(400).json({
        success: false,
        message: 'Tour name is required'
      });
    }

    // Find tour by name first (using index)
    const tour = await Tour.findOne({ name: tourName }).lean();
    
    if (!tour) {
      return res.status(404).json({
        success: false,
        message: 'Tour not found'
      });
    }

    // Find matches for the tour (using index on tourId)
    const matches = await Match.find({ tourId: tour._id })
      .select('team1 team2 startTime format venue status result')
      .sort({ startTime: 1 })
      .lean();

    res.status(200).json({
      success: true,
      data: {
        tour: {
          id: tour._id,
          name: tour.name,
          description: tour.description
        },
        matches: matches.map(match => ({
          id: match._id,
          team1: match.team1,
          team2: match.team2,
          startTime: match.startTime,
          format: match.format,
          venue: match.venue,
          status: match.status,
          result: match.result
        }))
      },
      count: matches.length
    });

  } catch (error) {
    console.error('Error fetching matches by tour name:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

module.exports = {
  getMatchesByTourName
};
