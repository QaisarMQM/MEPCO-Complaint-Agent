const express = require('express');
const router = express.Router();
const Complaint = require('../models/Complaint');

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  
  try {
    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.userId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Get statistics
router.get('/stats', authMiddleware, async (req, res) => {
  try {
    const total = await Complaint.countDocuments({ userId: req.userId });
    const pending = await Complaint.countDocuments({ userId: req.userId, status: { $in: ['submitted', 'acknowledged'] } });
    const resolved = await Complaint.countDocuments({ userId: req.userId, status: 'resolved' });
    const inProgress = await Complaint.countDocuments({ userId: req.userId, status: 'in-progress' });

    res.json({
      total,
      pending,
      resolved,
      inProgress,
      closed: await Complaint.countDocuments({ userId: req.userId, status: 'closed' })
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get recent complaints
router.get('/recent', authMiddleware, async (req, res) => {
  try {
    const complaints = await Complaint.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(10);
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
