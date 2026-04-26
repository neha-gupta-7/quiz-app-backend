const express = require('express');
const router = express.Router();
const Question = require('../models/Question');

// GET /api/questions?level=1
// Get all questions for a specific level
router.get('/', async (req, res) => {
  try {
    const { level } = req.query;

    if (!level) {
      return res.status(400).json({ message: 'Level is required' });
    }

    const questions = await Question.find({ level: parseInt(level) });

    if (!questions || questions.length === 0) {
      return res.status(404).json({ message: 'No questions found for this level' });
    }

    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

// GET /api/questions/total
// Get total number of levels
router.get('/total', async (req, res) => {
  try {
    const maxLevel = await Question.findOne().sort({ level: -1 }).select('level');
    res.json({ totalLevels: maxLevel ? maxLevel.level : 0 });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

module.exports = router;