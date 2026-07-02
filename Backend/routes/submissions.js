const express = require('express');
const router = express.Router();
const Submission = require('../models/Submission');

// POST /api/submissions - create a new submission (volunteer / partner / empanelment)
router.post('/', async (req, res) => {
  try {
    const submission = new Submission(req.body);
    await submission.save();
    res.status(201).json({ success: true, data: submission });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// GET /api/submissions - list all submissions, newest first (used by the Admin page)
router.get('/', async (req, res) => {
  try {
    const submissions = await Submission.find().sort({ createdAt: -1 });
    res.json({ success: true, data: submissions });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
