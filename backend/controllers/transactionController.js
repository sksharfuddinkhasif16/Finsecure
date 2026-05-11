const { body, validationResult } = require('express-validator');
const Transaction = require('../models/Transaction');
const User = require('../models/User');
const { detectFraud, adjustCreditScore } = require('./fraudEngine');

// @desc    Add new transaction
// @route   POST /api/transactions
// @access  Private
const addTransaction = [
  body('amount')
    .notEmpty().withMessage('Amount is required')
    .isFloat({ min: 1 }).withMessage('Amount must be a positive number'),
  body('description')
    .trim().notEmpty().withMessage('Description is required')
    .isLength({ min: 3 }).withMessage('Description must be at least 3 characters'),
  body('location')
    .trim().notEmpty().withMessage('Location is required'),
  body('device')
    .isIn(['Desktop', 'Mobile', 'Tablet', 'Unknown']).withMessage('Invalid device type'),

  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      const { amount, description, location, device, transactionTime } = req.body;
      const user = await User.findById(req.user._id);

      if (!user) return res.status(404).json({ success: false, message: 'User not found' });

      // Get recent transactions for rapid-fire check
      const recentTransactions = await Transaction.find({
        user: req.user._id,
        transactionTime: { $gte: new Date(Date.now() - 60 * 1000) },
      });

      // Build transaction object for fraud check
      const txData = {
        amount: parseFloat(amount),
        location,
        device,
        transactionTime: transactionTime ? new Date(transactionTime) : new Date(),
      };

      // Run fraud detection
      const { fraudScore, fraudStatus, fraudReasons } = await detectFraud(txData, user, recentTransactions);

      // Save transaction
      const transaction = await Transaction.create({
        user: req.user._id,
        amount: txData.amount,
        description,
        location,
        device,
        transactionTime: txData.transactionTime,
        fraudScore,
        fraudStatus,
        fraudReasons,
      });

      // Adjust credit score
      const newCreditScore = adjustCreditScore(user.creditScore, fraudStatus);
      await User.findByIdAndUpdate(req.user._id, { creditScore: newCreditScore });

      res.status(201).json({
        success: true,
        message: 'Transaction recorded successfully',
        transaction,
        fraudResult: { fraudScore, fraudStatus, fraudReasons },
        creditScore: newCreditScore,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: 'Server error' });
    }
  },
];

// @desc    Get all transactions for user
// @route   GET /api/transactions
// @access  Private
const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id })
      .sort({ transactionTime: -1 });

    res.json({ success: true, count: transactions.length, transactions });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Get transaction stats / summary
// @route   GET /api/transactions/stats
// @access  Private
const getStats = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id });
    const total = transactions.length;
    const fraudCount = transactions.filter((t) => t.fraudStatus === 'Fraud').length;
    const suspiciousCount = transactions.filter((t) => t.fraudStatus === 'Suspicious').length;
    const safeCount = transactions.filter((t) => t.fraudStatus === 'Safe').length;
    const totalAmount = transactions.reduce((acc, t) => acc + t.amount, 0);

    res.json({
      success: true,
      stats: { total, fraudCount, suspiciousCount, safeCount, totalAmount },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = { addTransaction, getTransactions, getStats };
