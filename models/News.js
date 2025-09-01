const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  matchId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Match',
    default: null,
    index: true
  },
  tourId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tour',
    default: null,
    index: true
  },
  sportId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Sport',
    default: null,
    index: true
  }
}, {
  timestamps: true
});

// Indexes for better performance
// newsSchema.index({ matchId: 1 });
// newsSchema.index({ tourId: 1 });
// newsSchema.index({ sportId: 1 });
newsSchema.index({ createdAt: -1 });

// Validation: News must belong to either a match or a tour
newsSchema.pre('save', function(next) {
  if (!this.matchId && !this.tourId) {
    return next(new Error('News must be associated with either a match or a tour'));
  }
  next();
});

module.exports = mongoose.model('News', newsSchema);
