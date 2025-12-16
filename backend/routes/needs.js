const express = require('express');
const router = express.Router();
const Need = require('../models/Need');
const { protect, authorize } = require('../middleware/auth');

// @route   POST /api/needs
// @desc    Create a new need
// @access  Private (NGO only)
router.post('/', protect, authorize('ngo', 'admin'), async (req, res) => {
  try {
    const { title, description, type, quantity, urgency, location } = req.body;

    const need = await Need.create({
      title,
      description,
      type,
      quantity,
      urgency,
      location,
      postedBy: req.user._id,
      status: req.user.role === 'admin' ? 'approved' : 'pending'
    });

    const populatedNeed = await Need.findById(need._id).populate('postedBy', 'name email organizationName');
    res.status(201).json(populatedNeed);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/needs
// @desc    Get all needs (filtered by status for non-admins)
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    let query = {};
    
    // Non-admin users only see approved needs
    if (req.user.role !== 'admin') {
      query.status = 'approved';
    }

    // Filter by type if provided
    if (req.query.type) {
      query.type = req.query.type;
    }

    // Filter by status if provided
    if (req.query.status) {
      query.status = req.query.status;
    }

    const needs = await Need.find(query)
      .populate('postedBy', 'name email organizationName')
      .populate('approvedBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(needs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/needs/:id
// @desc    Get single need
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const need = await Need.findById(req.params.id)
      .populate('postedBy', 'name email organizationName phone')
      .populate('approvedBy', 'name email');

    if (!need) {
      return res.status(404).json({ message: 'Need not found' });
    }

    res.json(need);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/needs/:id
// @desc    Update need
// @access  Private (NGO who posted it or admin)
router.put('/:id', protect, async (req, res) => {
  try {
    const need = await Need.findById(req.params.id);

    if (!need) {
      return res.status(404).json({ message: 'Need not found' });
    }

    // Check authorization
    if (need.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this need' });
    }

    const { title, description, type, quantity, urgency, location, status } = req.body;

    need.title = title || need.title;
    need.description = description || need.description;
    need.type = type || need.type;
    need.quantity = quantity || need.quantity;
    need.urgency = urgency || need.urgency;
    need.location = location || need.location;
    
    // Only admin can update status
    if (req.user.role === 'admin' && status) {
      need.status = status;
      if (status === 'approved') {
        need.approvedBy = req.user._id;
      }
    }

    need.updatedAt = Date.now();

    const updatedNeed = await need.save();
    const populatedNeed = await Need.findById(updatedNeed._id)
      .populate('postedBy', 'name email organizationName')
      .populate('approvedBy', 'name email');

    res.json(populatedNeed);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/needs/:id
// @desc    Delete need
// @access  Private (NGO who posted it or admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const need = await Need.findById(req.params.id);

    if (!need) {
      return res.status(404).json({ message: 'Need not found' });
    }

    // Check authorization
    if (need.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this need' });
    }

    await need.deleteOne();
    res.json({ message: 'Need removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/needs/my/posts
// @desc    Get needs posted by current NGO
// @access  Private (NGO)
router.get('/my/posts', protect, authorize('ngo', 'admin'), async (req, res) => {
  try {
    const needs = await Need.find({ postedBy: req.user._id })
      .populate('approvedBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(needs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
