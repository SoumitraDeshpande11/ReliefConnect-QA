const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');
const { protect, authorize } = require('../middleware/auth');

// @route   POST /api/alerts
// @desc    Create a new alert
// @access  Private (Admin only)
router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const { title, message, severity, location } = req.body;

    const alert = await Alert.create({
      title,
      message,
      severity,
      location,
      createdBy: req.user._id
    });

    const populatedAlert = await Alert.findById(alert._id).populate('createdBy', 'name email');
    res.status(201).json(populatedAlert);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/alerts
// @desc    Get all active alerts
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const alerts = await Alert.find({ active: true })
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/alerts/all
// @desc    Get all alerts (including inactive)
// @access  Private (Admin only)
router.get('/all', protect, authorize('admin'), async (req, res) => {
  try {
    const alerts = await Alert.find()
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/alerts/:id
// @desc    Update alert
// @access  Private (Admin only)
router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const alert = await Alert.findById(req.params.id);

    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    const { title, message, severity, location, active } = req.body;

    alert.title = title || alert.title;
    alert.message = message || alert.message;
    alert.severity = severity || alert.severity;
    alert.location = location || alert.location;
    
    if (typeof active !== 'undefined') {
      alert.active = active;
    }

    const updatedAlert = await alert.save();
    const populatedAlert = await Alert.findById(updatedAlert._id).populate('createdBy', 'name email');

    res.json(populatedAlert);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/alerts/:id
// @desc    Delete alert
// @access  Private (Admin only)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const alert = await Alert.findById(req.params.id);

    if (!alert) {
      return res.status(404).json({ message: 'Alert not found' });
    }

    await alert.deleteOne();
    res.json({ message: 'Alert removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
