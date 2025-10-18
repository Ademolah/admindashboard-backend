const mongoose = require('mongoose');
const transactionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  transactionAmount: { type: Number, default: 0 },
  transactionType: { type: String },
  createdAt: { type: Date, default: Date.now }
}, { strict: false });
module.exports = mongoose.model('Transaction', transactionSchema);