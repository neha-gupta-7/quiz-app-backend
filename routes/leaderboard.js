const express = require('express');
const router = express.Router();
const Leaderboard = require('../models/Leaderboard');

// POST /api/leaderboard - Save score
router.post('/', async (req, res) => {
  try {
    const { name, category, score, levelsCompleted } = req.body;

    const entry = new Leaderboard({
      name: name || 'Guest',
      category,
      score,
      levelsCompleted
    });

    await entry.save();

    res.status(201).json({ 
      message: '✅ Score saved successfully!', 
      entry 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

// GET /api/leaderboard?category=Science - Get top scores
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;

    const filter = category ? { category } : {};

    const topScores = await Leaderboard.find(filter)
      .sort({ score: -1 })
      .limit(20);

    res.json(topScores);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

module.exports = router;