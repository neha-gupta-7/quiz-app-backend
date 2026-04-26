const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true,
    enum: ['Science', 'GK', 'English', 'Encyclopedia']
  },
  level: {
    type: Number,
    required: true
  },
  difficulty: {
    type: String,
    required: true,
    enum: ['easy', 'medium', 'hard']
  },
  question: {
    type: String,
    required: true
  },
  options: {
    type: [String],
    required: true
  },
  correct: {
    type: String,
    required: true
  },
  explanation: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Question', questionSchema);