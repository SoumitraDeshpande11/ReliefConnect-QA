const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  donor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  need: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Need',
    required: true
  },
  donationType: {
    type: String,
    enum: ['money', 'item'],
    required: true
  },
  amount: {
    type: Number,
    min: 0
  },
  itemType: {
    type: String,
    trim: true
  },
  quantity: {
    type: String,
    trim: true
  },
  message: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['pledged', 'delivered', 'cancelled'],
    default: 'pledged'
  },
  donatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Donation', donationSchema);
