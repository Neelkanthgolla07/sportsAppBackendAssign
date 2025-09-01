const Sport = require('../models/Sport');
const Tour = require('../models/Tour');
const Match = require('../models/Match');
const mongoose = require('mongoose');

/**
 * Get match details for a specific sport, tour, and match
 * Optimized with efficient aggregation pipeline
 */
const getMatchDetails = async (req, res) => {
  try {
    const { sportName, tourName, matchId } = req.params;
    
    if (!sportName || !tourName || !matchId) {
      return res.status(400).json({
        success: false,
        message: 'Sport name, tour name, and match ID are required'
      });
    }

    // Use aggregation pipeline for efficient data fetching
    const result = await Match.aggregate([
      {
        $match: { _id: new mongoose.Types.ObjectId(matchId) }
      },
      {
        $lookup: {
          from: 'tours',
          localField: 'tourId',
          foreignField: '_id',
          as: 'tour'
        }
      },
      {
        $unwind: '$tour'
      },
      {
        $lookup: {
          from: 'sports',
          localField: 'tour.sportId',
          foreignField: '_id',
          as: 'sport'
        }
      },
      {
        $unwind: '$sport'
      },
      {
        $match: {
          'sport.name': sportName,
          'tour.name': tourName
        }
      },
      {
        $project: {
          id: '$_id',
          team1: 1,
          team2: 1,
          startTime: 1,
          format: 1,
          venue: 1,
          status: 1,
          result: 1,
          'tour.name': 1,
          'tour.description': 1,
          'sport.name': 1,
          'sport.description': 1,
          createdAt: 1,
          updatedAt: 1
        }
      }
    ]);

    if (!result || result.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Match not found for the specified sport and tour'
      });
    }

    const match = result[0];

    res.status(200).json({
      success: true,
      data: {
        match: {
          id: match.id,
          team1: match.team1,
          team2: match.team2,
          startTime: match.startTime,
          format: match.format,
          venue: match.venue,
          status: match.status,
          result: match.result,
          createdAt: match.createdAt,
          updatedAt: match.updatedAt
        },
        tour: {
          name: match.tour.name,
          description: match.tour.description
        },
        sport: {
          name: match.sport.name,
          description: match.sport.description
        }
      }
    });

  } catch (error) {
    console.error('Error fetching match details:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

module.exports = {
  getMatchDetails
};
