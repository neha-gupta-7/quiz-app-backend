const mongoose = require('mongoose');

const leaderboardSchema = new mongoose.Schema({
  name: {
    type: String,
    default: 'Guest'
  },
  category: {
    type: String,
    required: true,
    enum: ['Science', 'GK', 'English', 'Encyclopedia']
  },
  score: {
    type: Number,
    required: true,
    default: 0
  },
  levelsCompleted: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Leaderboard', leaderboardSchema);