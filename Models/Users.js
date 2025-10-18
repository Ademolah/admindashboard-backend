const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, index: true },
  isFrozen: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
}, { strict: false }); // allow other fields
module.exports = mongoose.model('User', userSchema);