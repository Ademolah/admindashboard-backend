const mongoose = require('mongoose');
const receiptSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
}, { strict: false });
module.exports = mongoose.model('Receipt', receiptSchema);