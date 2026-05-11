const express = require('express');
const router = express.Router();
const { addTransaction, getTransactions, getStats } = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect); // All transaction routes are protected

router.post('/', addTransaction);
router.get('/', getTransactions);
router.get('/stats', getStats);

module.exports = router;
