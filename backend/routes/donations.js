const express = require('express');
const router = express.Router();
const Donation = require('../models/Donation');
const Need = require('../models/Need');
const { protect, authorize } = require('../middleware/auth');

// @route   POST /api/donations
// @desc    Create a new donation
// @access  Private (Donor)
router.post('/', protect, authorize('donor', 'admin'), async (req, res) => {
  try {
    const { need, donationType, amount, itemType, quantity, message } = req.body;

    // Check if need exists
    const needExists = await Need.findById(need);
    if (!needExists) {
      return res.status(404).json({ message: 'Need not found' });
    }

    if (needExists.status !== 'approved') {
      return res.status(400).json({ message: 'Can only donate to approved needs' });
    }

    const donation = await Donation.create({
      donor: req.user._id,
      need,
      donationType,
      amount: donationType === 'money' ? amount : undefined,
      itemType: donationType === 'item' ? itemType : undefined,
      quantity: donationType === 'item' ? quantity : undefined,
      message
    });

    const populatedDonation = await Donation.findById(donation._id)
      .populate('donor', 'name email phone')
      .populate('need', 'title type location');

    res.status(201).json(populatedDonation);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/donations
// @desc    Get all donations
// @access  Private (Admin)
router.get('/', protect, authorize('admin'), async (req, res) => {
  try {
    const donations = await Donation.find()
      .populate('donor', 'name email')
      .populate('need', 'title type')
      .sort({ donatedAt: -1 });

    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/donations/my
// @desc    Get current user's donations
// @access  Private
router.get('/my', protect, async (req, res) => {
  try {
    const donations = await Donation.find({ donor: req.user._id })
      .populate('need', 'title type location postedBy')
      .sort({ donatedAt: -1 });

    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/donations/need/:needId
// @desc    Get donations for a specific need
// @access  Private
router.get('/need/:needId', protect, async (req, res) => {
  try {
    const donations = await Donation.find({ need: req.params.needId })
      .populate('donor', 'name email')
      .sort({ donatedAt: -1 });

    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/donations/:id
// @desc    Update donation status
// @access  Private (Admin or Donor who made it)
router.put('/:id', protect, async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    // Check authorization
    if (donation.donor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this donation' });
    }

    const { status } = req.body;
    if (status) {
      donation.status = status;
    }

    const updatedDonation = await donation.save();
    const populatedDonation = await Donation.findById(updatedDonation._id)
      .populate('donor', 'name email')
      .populate('need', 'title type');

    res.json(populatedDonation);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/donations/:id
// @desc    Delete donation
// @access  Private (Donor who made it or admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    // Check authorization
    if (donation.donor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this donation' });
    }

    await donation.deleteOne();
    res.json({ message: 'Donation removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
