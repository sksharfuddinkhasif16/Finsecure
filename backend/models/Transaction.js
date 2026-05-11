const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  amount: {
    type: Number,
    required: [true, 'Amount is required'],
    min: [1, 'Amount must be at least 1'],
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true,
  },
  device: {
    type: String,
    required: [true, 'Device is required'],
    enum: ['Desktop', 'Mobile', 'Tablet', 'Unknown'],
  },
  transactionTime: {
    type: Date,
    default: Date.now,
  },
  // Fraud Detection Results
  fraudScore: {
    type: Number,
    default: 0,
  },
  fraudStatus: {
    type: String,
    enum: ['Safe', 'Suspicious', 'Fraud'],
    default: 'Safe',
  },
  fraudReasons: {
    type: [String],
    default: [],
  },
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);
