const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    enum: ['volunteer', 'ngo', 'admin', 'donor'],
    required: true
  },
  // For volunteers
  skills: [{
    type: String,
    trim: true
  }],
  availability: {
    type: String,
    enum: ['available', 'unavailable', 'busy'],
    default: 'available'
  },
  // For all users
  phone: {
    type: String,
    trim: true
  },
  location: {
    type: {
      address: String,
      lat: Number,
      lng: Number
    },
    _id: false,
    required: false
  },
  // For NGOs
  organizationName: {
    type: String,
    trim: true
  },
  verified: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
