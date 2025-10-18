const mongoose = require('mongoose');



const invoicelogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  type: { type: String, enum: ['invoice', 'receipt'], required: true },
  createdAt: { type: Date, default: Date.now }
}, { strict: false, collection: 'invoicelogs' });  // Explicit collection name



module.exports = mongoose.model('Invoicelog', invoicelogSchema);