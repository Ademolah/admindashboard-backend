const express = require('express');
const router = express.Router();
const adminProtect = require('../middleware/adminAuth');
const Log = require('../Models/Logs');
const User = require('../Models/Users');
const Invoicelog = require('../Models/InvoiceLogs');
const Receipt = require('../Models/Receipts');
const Transaction = require('../Models/Transactions');
// GET /api/admin/me
router.get('/me', adminProtect, async (req, res) => {
  res.json({ admin: req.admin });
});
// GET /api/admin/stats
router.get('/stats', adminProtect, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalInvoices = await Invoicelog.countDocuments({ type: "invoice" });
    const totalReceipts = await Invoicelog.countDocuments({ type: "receipt" });
    const totalTransactions = await Transaction.countDocuments();
    const totalTransactionVolumeResult = await Transaction.aggregate([
      { $group: { _id: null, sum: { $sum: "$transactionAmount" } } }
    ]);
    const totalTransactionVolume = (totalTransactionVolumeResult[0] && totalTransactionVolumeResult[0].sum) || 0;
    res.json({
      success: true,
      stats: {
        totalUsers,
        totalInvoices,
        totalReceipts,
        totalTransactions,
        totalTransactionVolume
      }
    });
  } catch (err) {
    console.error('stats error', err);
    res.status(500).json({ message: 'Server error' });
  }
});
// POST /api/admin/freeze/:userId  body: { freeze: true/false, reason }
router.post('/freeze/:email', adminProtect, async (req, res) => {
  try {
    const { email } = req.params; // grab email from URL
    const { freeze = true, reason = '' } = req.body;
    
    // find user by email instead of ID
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(404).json({ message: 'User not found' });
    // update freeze status
    user.isFrozen = !!freeze;
    await user.save();
    // create log
    await Log.create({
      message: `Admin ${req.admin.email} ${freeze ? 'froze' : 'unfroze'} user ${user.email}`,
      level: 'warn',
      meta: { adminId: req.admin._id.toString(), userId: user._id.toString(), reason }
    });
    res.json({ success: true, message: `User ${freeze ? 'frozen' : 'unfrozen'}`, user });
  } catch (err) {
    console.error('freeze error', err);
    res.status(500).json({ message: 'Server error' });
  }
});


// GET /api/admin/logs?page=1&limit=20
router.get('/logs', adminProtect, async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page || '1'));
    const limit = Math.min(100, parseInt(req.query.limit || '50'));
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      Log.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      Log.countDocuments()
    ]);
    res.json({ success: true, logs: items, page, total, pages: Math.ceil(total / limit) });
  } catch (err) {
    console.error('logs error', err);
    res.status(500).json({ message: 'Server error' });
  }
});


// // POST /api/admin/logs  (for testing)
// router.post('/logs-test', adminProtect, async (req, res) => {
//   try {
//     const { message, level = 'info', meta = {} } = req.body;
//     const doc = await Log.create({ message, level, meta });
//     res.json({ success: true, log: doc });
//   } catch (err) {
//     console.error('create log error', err);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

router.get('/logs-test', adminProtect, async (req, res) => {
  try {
    const testLog = await Log.create({
      message: `Test Log — triggered by admin ${req.admin.email}`,
      level: 'info',
      meta: { adminId: req.admin._id.toString(), test: true }
    });
    res.json({
      success: true,
      message: 'Test log created successfully',
      log: testLog
    });
  } catch (err) {
    console.error('test logs error', err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/logs/cleanup-test', adminProtect, async (req, res) => {
  try {
    const result = await Log.deleteMany({ "meta.test": true });
    res.json({
      success: true,
      message: `Deleted ${result.deletedCount} test logs`
    });
  } catch (err) {
    console.error('cleanup logs error', err);
    res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router;