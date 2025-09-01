const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  tourId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tour',
    required: true,
    index: true
  },
  team1: {
    type: String,
    required: true,
    trim: true
  },
  team2: {
    type: String,
    required: true,
    trim: true
  },
  startTime: {
    type: Date,
    required: true,
    index: true
  },
  format: {
    type: String,
    required: true,
    enum: ['T20', 'ODI', 'Test', 'T10', 'League'],
    trim: true
  },
  venue: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['scheduled', 'live', 'completed', 'cancelled'],
    default: 'scheduled'
  },
  result: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Compound index for better performance
// matchSchema.index({ tourId: 1, startTime: 1 });

module.exports = mongoose.model('Match', matchSchema);
