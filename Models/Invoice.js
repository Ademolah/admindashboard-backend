const mongoose = require('mongoose');
const invoiceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: String,
  total: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
}, { strict: false });
module.exports = mongoose.model('Invoice', invoiceSchema);